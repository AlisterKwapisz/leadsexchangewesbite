import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.76.1";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { title, elements } = await req.json();
    
    if (!title || !elements) {
      throw new Error("Title and elements are required");
    }

    // Get auth header
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      throw new Error("No authorization header");
    }

    // Initialize Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Get user from auth header
    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    
    if (authError || !user) {
      throw new Error("Invalid authentication");
    }

    console.log("Generating article for user:", user.id, "title:", title);

    // Create generation record
    const { data: generation, error: insertError } = await supabase
      .from('article_generations')
      .insert({
        user_id: user.id,
        title: title,
        elements: elements,
        intent: null,
        html: null,
      })
      .select()
      .single();

    if (insertError) {
      console.error("Error creating generation:", insertError);
      throw insertError;
    }

    console.log("Created generation record:", generation.id);

    // Build user prompt
    const userPrompt = `Objective
Please write a 500 word article on this topic '${title}'

The only elements you should include are:

Standard tables: ${elements.standard_tables || false}
Comparison tables: ${elements.comparison_tables || false}
Stat boxes: ${elements.stat_boxes || false}
Callout boxes: ${elements.callout_boxes || false}
Tooltips: ${elements.tooltips || false}
Accordion tabs: ${elements.accordion_tabs || false}
Competitor analysis: ${elements.competitor_analysis || false}
Summary card: ${elements.summary_card || false}

Remember each article must end with an Enhanced Summary (Tab)`;

    const systemPrompt = `Formatting
General
Produce the output in HTML format.
Anything that is really important must be wrapped in the span class darkpink. This can include phrases or words. Around 5-7% of ordinary paragraph text should be emphasised this way.
For anything moderately important, use <strong> or <i>. This can include phrases or words. Around 10-12% of ordinary paragraph text should be emphasised this way.
Ensure that each paragraph is wrapped in <p>...</p>
Avoid having more than two paragraphs appearing back to back within any given section.
Before the start of any H2, include this HTML which creates some spacing: <div style="height: 30px;"></div>
Do not add this padding if a section ends with a video (videos already provide spacing).
Ensure sections are varied in terms of styling.
Avoid using hyphens altogether. Replace them with other forms of punctuation (commas, colons, or semi-colons).

Headers
Always include H2's, H3's and occasionally H4's.
Ensure a logical structure, for example H2, H3, H3 H3, H2, H3, H4, H4, H3, H4, H4. Do not jump from H2 to H4's.
Do not start the article with a header.
All H2 headers must be wrapped in the span class darkblue.
All H3 headers must be wrapped in the span class blue (unless it comes into conflict with numbered headers, in which case let that take priority).

Numbered Headers
This rule only applies when incorporating Header 3's, and the H3's are structured as numbered steps. Use the .bl-step block as a template for each step.

Bullet and Number Lists
Use bullet points and numbered lists wherever relevant.
Bullet or numbered lists must begin with a span class="darkeraqua" when the list item begins with bold text.

Tables
Use standard tables with carousel functionality for mobile. Follow the provided HTML structure for 3 and 4 column tables.

Comparison Tables
Use comparison tables for binary format presentations like pros and cons. Follow the provided HTML structure.

ToolTips
Use tooltips for complex terminology. Include between 3 to 7 tooltips per article. Follow the provided HTML structure.

Stat Boxes
Use stat boxes to highlight numerical data or key points. Aim for one or two per article.

Call Out Boxes
Use four types: Purple Checklist, Info (Lightbulb), Warning (Triangle), and Green Search. Never place two callouts back-to-back.

Enhanced Summary (Tab)
Each article must end with a unique summary title and include relevant internal links, cited external sources, and fixed CTAs.

Accordion Tabs
Use when content requires collapsible sections. Include 2 to 4 accordion items maximum.

Competitor Comparison
Use the provided HTML structure for competitor analysis cards.

TONALITY GUIDELINES
Use UK spelling consistently. Avoid Americanisms, corporate clichés, and overused adjectives. Write naturally with varied sentence and paragraph lengths. Use adjectives frequently but avoid clichés. Do not use dash characters. Avoid predictable rhetorical structures, generic introductions, simulated revelation, and LinkedIn-influencer voice. Keep writing imperfect and human.

Banned words and expressions: conclusion, overall, embark, delve, realm, elevate, labyrinth, unveil, metamorphosis, meticulous, revolutionise, tapestry, seamlessly, bustle, meticulously crafted, aims to shed light, dripping with sarcasm, renewed sense of purpose, commitment to excellence, paving the way for the future, highlights the significance, study shed light on, provides valuable insights, plays a crucial role, at the end of the day, let's dive in, today's fast-paced world.

External Links
Include 1 to 4 external links per article in the Sources section of the footer summary. Use superscript numbers for in-text citations. Never link to competitors.`;

    // Call Lovable AI to generate the article
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY not configured');
    }

    console.log("Calling Lovable AI...");

    const aiResponse = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          {
            role: 'system',
            content: `Formatting
General
Produce the output in HTML format.
Anything that is really important must be wrapped in the span class darkpink. This can include phrases or words. Around 5-7% of ordinary paragraph text should be emphasised this way.
For anything moderately important, use <strong> or <i>. This can include phrases or words. Around 10-12% of ordinary paragraph text should be emphasised this way.
Ensure that each paragraph is wrapped in <p>...</p>
Avoid having more than two paragraphs appearing back to back within any given section.
Before the start of any H2, include this HTML which creates some spacing: <div style="height: 30px;"></div>
Do not add this padding if a section ends with a video (videos already provide spacing).
Ensure sections are varied in terms of styling, e.g.
Section 1: Paragraph Text
Section 2: Small sentence + Bullet Points + Call Out Extension
Section 3: Paragraph Text + Stat Boxes
Section 4: Small Sentence + Table
Section 5: Small Text + Accordions
Section 6: Small Sentence + Numbered List
Section 7: Paragraph Text + Call Out Extension
Section 8: Summary
Avoid using hyphens altogether. Replace them with other forms of punctuation (commas, colons, or semi-colons).
Headers
Always include H2’s, H3’s and occasionally H4’s.
Ensure a logical structure, for example H2, H3, H3 H3, H2, H3, H4, H4, H3, H4, H4. Do not jump from H2 to H4’s.
Do not start the article with a header.
Use 5px if the previous section ends with a video or an image.
All H2 headers must be wrapped in the span class darkblue.
All H3 headers must be wrapped in the span class blue (unless it comes into conflict with numbered headers, in which case let that take priority (see below).

Numbered Headers
This rule only applies when incorporating Header 3’s, and the H3’s are structured as numbered steps. Use the .bl-step block below as a template. Duplicate it for each step. Change step1 to step2, step3, etc. Update the number inside <span>, the class names (bl-step1, bl-step1-text), the <h3> title, and the <p> content for each step up to step 5.
<div class="bl-step">
  <span class="bl-step__icon bl-step1" aria-hidden="true">01.</span>
  <div class="bl-step__content">
    <h3 class="bl-step__text bl-step1-text">Normal reactions versus true scars</h3>
    <p>Content for step 1 goes here.</p>
  </div>
</div>




Bullet and Number Lists
Use bullet points, and numbered lists wherever relevant.



Bullet or numbered lists must begin with a span class="darkeraqua" when the list item begins with bold text. For example:


<ul>
  <li><span class="darkeraqua">Title of bullet point:</span> Rest of the bullet point text goes here</li>
</ul>




Tables
Use tables only up to 3 or 4 columns. We have some existing CSS and JS that stylises tables so that on mobile devices, they act as carousel slides. You are only adapting the HTML. Here is an example of a 3 and 4 column table. 

<!-- 3 Column Table -->
    <div class="standard-table-container">
        <table class="standard-table-table">
            <thead>
                <tr>
                    <th>Technology</th>
                    <th>Speed</th>
                    <th>Typical Sessions</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>IPL</td>
                    <td>Moderate</td>
                    <td>Eight to twelve</td>
                </tr>
                <tr>
                    <td>Laser three in one</td>
                    <td>Fast</td>
                    <td>Six to eight, area and hormones dependent</td>
                </tr>
            </tbody>
        </table>
        
        <!-- Carousel for mobile -->
        <div class="standard-table-carousel">
            <div class="standard-table-carousel-wrapper">
                <div class="standard-table-carousel-container" id="carousel-3col">
                    <div class="standard-table-carousel-card">
                        <div class="standard-table-card-item">
                            <span class="standard-table-card-label">Technology</span>
                            <span class="standard-table-card-value"><strong>IPL</strong></span>
                        </div>
                        <div class="standard-table-card-item">
                            <span class="standard-table-card-label">Speed</span>
                            <span class="standard-table-card-value">Moderate</span>
                        </div>
                        <div class="standard-table-card-item">
                            <span class="standard-table-card-label">Typical Sessions</span>
                            <span class="standard-table-card-value">Eight to twelve</span>
                        </div>
                    </div>
                    <div class="standard-table-carousel-card">
                        <div class="standard-table-card-item">
                            <span class="standard-table-card-label">Technology</span>
                            <span class="standard-table-card-value"><strong>Laser three in one</strong></span>
                        </div>
                        <div class="standard-table-card-item">
                            <span class="standard-table-card-label">Speed</span>
                            <span class="standard-table-card-value">Fast</span>
                        </div>
                        <div class="standard-table-card-item">
                            <span class="standard-table-card-label">Typical Sessions</span>
                            <span class="standard-table-card-value">Six to eight, area and hormones dependent</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="standard-table-carousel-controls">
                <button class="standard-table-carousel-btn" onclick="moveCarousel('carousel-3col', -1)">‹</button>
                <div class="standard-table-carousel-indicators">
                    <div class="standard-table-carousel-dot active" onclick="goToSlide('carousel-3col', 0)"></div>
                    <div class="standard-table-carousel-dot" onclick="goToSlide('carousel-3col', 1)"></div>
                </div>
                <button class="standard-table-carousel-btn" onclick="moveCarousel('carousel-3col', 1)">›</button>
            </div>
        </div>
    </div>

    <!-- 4 Column Table -->
    <div class="standard-table-container">
        <table class="standard-table-table">
            <thead>
                <tr>
                    <th>Treatment</th>
                    <th>Duration</th>
                    <th>Cost Range</th>
                    <th>Effectiveness</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Alexandrite Laser</td>
                    <td>15-30 minutes</td>
                    <td>$200-$400</td>
                    <td>High</td>
                </tr>
                <tr>
                    <td>Diode Laser</td>
                    <td>20-45 minutes</td>
                    <td>$150-$350</td>
                    <td>Very High</td>
                </tr>
                <tr>
                    <td>Nd:YAG Laser</td>
                    <td>25-40 minutes</td>
                    <td>$250-$450</td>
                    <td>High</td>
                </tr>
            </tbody>
        </table>
        
        <!-- Carousel for mobile -->
        <div class="standard-table-carousel">
            <div class="standard-table-carousel-wrapper">
                <div class="standard-table-carousel-container" id="carousel-4col">
                    <div class="standard-table-carousel-card">
                        <div class="standard-table-card-item">
                            <span class="standard-table-card-label">Treatment</span>
                            <span class="standard-table-card-value"><strong>Alexandrite Laser</strong></span>
                        </div>
                        <div class="standard-table-card-item">
                            <span class="standard-table-card-label">Duration</span>
                            <span class="standard-table-card-value">15-30 minutes</span>
                        </div>
                        <div class="standard-table-card-item">
                            <span class="standard-table-card-label">Cost Range</span>
                            <span class="standard-table-card-value">$200-$400</span>
                        </div>
                        <div class="standard-table-card-item">
                            <span class="standard-table-card-label">Effectiveness</span>
                            <span class="standard-table-card-value">High</span>
                        </div>
                    </div>
                    <div class="standard-table-carousel-card">
                        <div class="standard-table-card-item">
                            <span class="standard-table-card-label">Treatment</span>
                            <span class="standard-table-card-value"><strong>Diode Laser</strong></span>
                        </div>
                        <div class="standard-table-card-item">
                            <span class="standard-table-card-label">Duration</span>
                            <span class="standard-table-card-value">20-45 minutes</span>
                        </div>
                        <div class="standard-table-card-item">
                            <span class="standard-table-card-label">Cost Range</span>
                            <span class="standard-table-card-value">$150-$350</span>
                        </div>
                        <div class="standard-table-card-item">
                            <span class="standard-table-card-label">Effectiveness</span>
                            <span class="standard-table-card-value">Very High</span>
                        </div>
                    </div>
                    <div class="standard-table-carousel-card">
                        <div class="standard-table-card-item">
                            <span class="standard-table-card-label">Treatment</span>
                            <span class="standard-table-card-value"><strong>Nd:YAG Laser</strong></span>
                        </div>
                        <div class="standard-table-card-item">
                            <span class="standard-table-card-label">Duration</span>
                            <span class="standard-table-card-value">25-40 minutes</span>
                        </div>
                        <div class="standard-table-card-item">
                            <span class="standard-table-card-label">Cost Range</span>
                            <span class="standard-table-card-value">$250-$450</span>
                        </div>
                        <div class="standard-table-card-item">
                            <span class="standard-table-card-label">Effectiveness</span>
                            <span class="standard-table-card-value">High</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="standard-table-carousel-controls">
                <button class="standard-table-carousel-btn" onclick="moveCarousel('carousel-4col', -1)">‹</button>
                <div class="standard-table-carousel-indicators">
                    <div class="standard-table-carousel-dot active" onclick="goToSlide('carousel-4col', 0)"></div>
                    <div class="standard-table-carousel-dot" onclick="goToSlide('carousel-4col', 1)"></div>
                    <div class="standard-table-carousel-dot" onclick="goToSlide('carousel-4col', 2)"></div>
                </div>
                <button class="standard-table-carousel-btn" onclick="moveCarousel('carousel-4col', 1)">›</button>
            </div>
        </div>
    </div>

For any table you include, after it, include this HTML which creates some spacing between it and the subsequent content.
<div style="height: 30px;"></div>
This is the same spacer we use before the start of any H2. If a table ends where a H2 is about to start, only use one instance of this. 

Comparison Table
Use comparison tables where it is aesthetically advantageous to present more so in a binary format, so pros and cons are a good example. The example below shows more pros and cons, but you can adapt to have a table that is more contextual if necessary. 
Use .comparison-wrapper > .comparison-container > .table-scroll-container > table.comparison-table.
<thead class="table-header"> = categories you’re comparing.


<tbody> = <tr class="feature-row"> for each feature/criterion.


First cell: <td class="feature-name"> = feature.


Other cells: <td class="feature-cell"> with:


<div class="check-mark">✓</div> = supported


<div class="cross-mark">✕</div> = not supported


<span class="empty-cell">—</span> = not applicable


<span class="sentence-cell">Sentence</span> = longer explanation


<span class="text-cell">Text</span> = short label
 Keep wrapper/classes; only change headers, features, and cell values.


Example (3 columns, project management styles):
<div class="comparison-wrapper">
  <div class="comparison-container">
    <div class="table-scroll-container">
      <table class="comparison-table">
        <thead class="table-header">
          <tr>
            <th>Criteria</th>
            <th>Agile</th>
            <th>Waterfall</th>
            <th>Kanban</th>
          </tr>
        </thead>
        <tbody>
          <tr class="feature-row">
            <td class="feature-name">Flexibility</td>
            <td class="feature-cell"><div class="check-mark">✓</div></td>
            <td class="feature-cell"><div class="cross-mark">✕</div></td>
            <td class="feature-cell"><div class="check-mark">✓</div></td>
          </tr>
          <tr class="feature-row">
            <td class="feature-name">Documentation</td>
            <td class="feature-cell"><span class="text-cell">Light</span></td>
            <td class="feature-cell"><span class="text-cell">Heavy</span></td>
            <td class="feature-cell"><span class="text-cell">Moderate</span></td>
          </tr>
          <tr class="feature-row">
            <td class="feature-name">Stakeholder Involvement</td>
            <td class="feature-cell"><div class="check-mark">✓</div></td>
            <td class="feature-cell"><div class="cross-mark">✕</div></td>
            <td class="feature-cell"><div class="check-mark">✓</div></td>
          </tr>
          <tr class="feature-row">
            <td class="feature-name">Best for</td>
            <td class="feature-cell"><span class="sentence-cell">Dynamic, evolving projects</span></td>
            <td class="feature-cell"><span class="sentence-cell">Clear, fixed requirements</span></td>
            <td class="feature-cell"><span class="sentence-cell">Teams managing ongoing tasks</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</div>


ToolTips

This is useful whenever we have complex terminology or phrases that are ambiguous to users. Here is an example of how it is implemented within ordinary content. On average any given page should have between 3 to 7 tooltips. 

<p>
  This training includes the
  <span class="blog-tt" tabindex="0">
    Core of Knowledge
    <span class="tooltip-content">
      Core knowledge refers to the foundational material a programme expects learners to retain, building step by step for long-term understanding.
      <br>
      <a href="#">View More Details</a>
    </span>
  </span>
  module. It ensures you meet recognised safety and compliance standards.
</p>


The View More Details CTA is optional, and the anchor text can change depending on the page you might link to.





Stat Boxes
Use stat boxes to highlight numerical data or key points, aim for one (or two) in an article, but don’t force it if the article isn’t suitable.

Here is an example you would use for three stat boxes.
<div class="stats-container">
  <div class="stat-box">
    <div class="stat-number">150K+</div>
    <div class="stat-label">Files</div>
    <div class="stat-description">Exchanged Weekly</div>
  </div>
  
  <div class="stat-box">
    <div class="stat-number">10.0K+</div>
    <div class="stat-label">Active</div>
    <div class="stat-description">Users</div>
  </div>
  
  <div class="stat-box">
    <div class="stat-number">1000+</div>
    <div class="stat-label">Tier-1</div>
    <div class="stat-description">Suppliers Connected</div>
  </div>
</div>
Here is an example of a stat box with two facts. 

<div class="stats-container-2-stats-wrapper">
        <div class="stats-container-2-stats-box">
            <div class="stats-container-2-stats-number">150K+</div>
            <div class="stats-container-2-stats-label">Files</div>
            <div class="stats-container-2-stats-description">Exchanged Weekly</div>
        </div>
        
        <div class="stats-container-2-stats-box">
            <div class="stats-container-2-stats-number">10.0K+</div>
            <div class="stats-container-2-stats-label">Active</div>
            <div class="stats-container-2-stats-description">Users</div>
        </div>
    </div>

 
Call Out Boxes
We provide global CSS styles for four callout box types:
Purple Checklist
 Best for: Steps, tasks, best-practice lists.
 When: Setup instructions or required actions.
Info (Lightbulb)
 Best for: Ideas, insights, smart tips.
 When: Highlight quick wins or industry lessons.
Warning (Triangle)
 Best for: Compliance reminders, critical red flags.
 When: Incorrect handling risks legal, financial, or reputational harm.
Green Search
 Best for: Exploration, discovery, further research.
 When: Point to tools, calculators, or deeper resources.

HTML Structure for Callouts
Here is the relevant HTML to call upon the callouts depending on your selection:
<div class="cob-container">
  <div class="cob-widget cob-warning">
    <div class="cob-content-wrapper">
      <div class="cob-icon-wrapper">
        <div class="cob-icon-circle">
          <svg class="cob-icon" viewBox="0 0 24 24">
            <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/>
          </svg>
        </div>
      </div>
      <div class="cob-text-content">
        <div class="cob-title">Lorem Ipsum</div>
        <div class="cob-description">
          <p>Example description with <span class="cob-highlight">highlighted text</span>.</p>
        </div>
      </div>
    </div>
  </div>
</div>


Checklist Example
<div class="cob-container">
  <div class="cob-widget cob-purple">
    <div class="cob-content-wrapper">
      <div class="cob-icon-wrapper">
        <div class="cob-icon-circle">
          <svg class="cob-icon" viewBox="0 0 24 24">
            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14l-5-5 1.41-1.41L14 14.17l7.59-7.59L23 8l-9 9z"/>
          </svg>
        </div>
      </div>
      <div class="cob-text-content">
        <div class="cob-title">Best practice checklist</div>
        <div class="cob-description">
          <ul class="check-list">
            <li>Patch test and medical history.</li>
            <li>Calibrate to ink, depth, skin type.</li>
            <li>Use cooling and spacing between sessions.</li>
            <li>Keep skin clean, dry, out of sun.</li>
            <li>No picking or scrubbing while healing.</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</div>



Usage Rules
Never place two callouts back-to-back; leave spacing.


Always add some content before a callout (not directly after H2/H3).


Mix paragraphs with bullet points for readability.



Technical Notes
The core widget structure stays the same across all callouts:
widget → content-wrapper → icon-circle + text-content
What changes per variation:
Modifier class on the widget (.warning, .purple, .info, .green) controls the theme.


Top border strip (::before) uses a different gradient for each theme.


Icon circle styling varies (gradient, box-shadow, sometimes pulse animation).


Text colour overrides apply to .title and .highlight, matching the theme colour.


SVG icon inside .icon-circle changes per type (exclamation, checklist, lightbulb, magnifying glass).


Structurally the widget is identical, but each variation changes theme, colour, animation, and icon to create distinct flavours of the same reusable component.

Enhanced Summary  (Tab)
Summary Title Options
Each article must end with a unique summary title. Choose one from the following list:
Examples of Acceptable Titles
“A clear takeaway”


“Our closing advice”


“The key point to remember”


“Bringing it all together”


“The short answer”


“What to keep in mind”


“The last word”


“The takeaway”


“Our final note”


“A few closing thoughts”


“The essentials at a glance”


“What matters most”


“Final guidance”


“The key message”


“Wrapping things up”


“Closing insight”


“Here’s what counts”


“To sum it up”


Writing the Summary
The summary should wrap up the article in one paragraph, or two if the second is very short (one to two sentences). Use this space to emphasise the most important point and bring closure for the reader.
Internal Links, Sources, and CTAs
You must include:
Relevant internal links to other pages.


Cited external sources.


Fixed CTAs (these do not change from page to page).


HTML Template
The established CSS has already been applied globally. Use this structure:
<div class="summary-card">
  <h2 class="summary-title">In summary</h2>

  <p class="summary-description">Sentence 1 Goes Here…</p>
<p class="summary-description">Sentence 2 (optional) Goes Here…</p>
  <div class="summary-divider"></div>

  <div class="summary-main-content">
    <div class="summary-links-section">
      <div>
        <h3 class="summary-section-title">Essential Reads</h3>
        <ul class="summary-link-list">
          <li class="summary-link-item">
            <svg class="summary-link-icon" viewBox="0 0 24 24" fill="none" stroke-width="2">
              <path d="M9 5l7 7-7 7"/>
            </svg>
             - #" class="summary-link">Article 1</a>
          </li>
          <li class="summary-link-item">
            <svg class="summary-link-icon" viewBox="0 0 24 24" fill="none" stroke-width="2">
              <path d="M9 5l7 7-7 7"/>
            </svg>
             - #" class="summary-link">Article 2</a>
          </li>
          <li class="summary-link-item">
            <svg class="summary-link-icon" viewBox="0 0 24 24" fill="none" stroke-width="2">
              <path d="M9 5l7 7-7 7"/>
            </svg>
             - #" class="summary-link">Article 3</a>
          </li>
        </ul>
      </div>

      <div>
        <h3 class="summary-section-title">Sources</h3>
        <ul class="summary-link-list">
          <li class="summary-link-item">
            <svg class="summary-link-icon" viewBox="0 0 24 24" fill="none" stroke-width="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15,3 21,3 21,9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
             - #" class="summary-link - Wikipedia Reference</a>
          </li>
          <li class="summary-link-item">
            <svg class="summary-link-icon" viewBox="0 0 24 24" fill="none" stroke-width="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15,3 21,3 21,9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
             - #" class="summary-link - Clinical Studies</a>
          </li>
          <li class="summary-link-item">
            <svg class="summary-link-icon" viewBox="0 0 24 24" fill="none" stroke-width="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15,3 21,3 21,9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
             - #" class="summary-link - FDA Guidelines</a>
          </li>
        </ul>
      </div>
    </div>

    <div class="summary-cta-section">
       - https://google.com" class="summary-cta-button">
        CTA 1
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </a>
       - https://google.com" class="summary-cta-button secondary">
        CTA 2
      </a>
    </div>
  </div>
</div>


Accordion Tabs
Purpose of Accordions
Accordion tabs should be used when content requires collapsible sections, particularly for FAQs or when presenting optional detail. You may also insert images or videos inside accordion panels where necessary.

Use Accordions when a minimum of 2 questions or topics can be introduced seamlessly into the content, up to a maximum of 4. 

Only use Accordions when it is conducive to a great user experience.


Example HTML Structure
<div class="accordion-p-container">
  <div class="accordion-p-accordion">

    <div class="accordion-p-item" data-index="0">
      <button class="accordion-p-header">
        <div class="accordion-p-header-content">
          <div class="accordion-p-arrow-icon accordion-p-icon">
            <div class="accordion-p-chevron-right"></div>
          </div>
          <h3 class="accordion-p-question">Question goes here</h3>
        </div>
        <div class="accordion-p-toggle-icon">
          <div class="accordion-p-plus-icon"></div>
        </div>
      </button>
      <div class="accordion-p-content">
        <div class="accordion-p-content-inner">
          <div class="accordion-p-divider">
            <p class="accordion-p-answer">Sentence 1 of answer <strong>goes here</strong></p>
<p class="accordion-p-answer">Sentence 2 of answer <strong>goes here</strong> (optional). Continue to use bullet points, numbered lists and other forms of styling if required.</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Additional accordion items continue here -->

  </div>
</div>


Competitor Comparison
1. Container
Wrap everything in:
<div class="competitor-analysis-container">
  <!-- competitor cards go here -->
</div>

2. Template Structure (Use Once)
Use the Nu TriLaze Plus code as your template. The structure has:
.competitor-analysis-machine-card → the wrapper for each machine.


.competitor-analysis-card-summary → collapsed state (image, name, score, summary).


.competitor-analysis-details-panel → expandable section with pros, cons, and costs.


Inside details:


.competitor-analysis-pros-section → Key Advantages.


.competitor-analysis-cons-section → Limitations.


.competitor-analysis-cost-summary → Investment Analysis.


The toggleDetails(this) JS handles expand/collapse.
3. Adding More Machines
For each new competitor:
Duplicate the template card.


Update:


Image URL (machine photo)


Name & Manufacturer


Score badge and progress bar width: %


Summary text (short intro line)


Wavelength tags (add/remove <span> as needed)


Pros list (✓ points)


Cons list (× points)


Cost text (investment/finance info)


4. Efficiency Tip
Instead of repeating code here, use the Nu TriLaze Plus block as a model. Then insert the textual data I listed for Primelase HR, Soprano Titanium, Gentle Pro, Elysion Pro, Elite+, and Quidion 3W.

Example Code

<div class="competitor-analysis-machine-card">
  <div class="competitor-analysis-card-summary" onclick="toggleDetails(this)">
    <img src="https://lasers.com/wp-content/uploads/nu-trilaze-plus-comparison.jpg" alt="Nu TriLaze Plus" class="competitor-analysis-machine-image">
    <div class="competitor-analysis-card-content">
      <div class="competitor-analysis-machine-header">
        <div class="competitor-analysis-machine-info">
          <h3>Nu TriLaze Plus</h3>
          <div class="competitor-analysis-manufacturer">British Institute of Lasers</div>
        </div>
        <div class="competitor-analysis-score-container">
          <div class="competitor-analysis-score-badge">9.6</div>
          <div class="competitor-analysis-score-bar-container">
            <div class="competitor-analysis-score-bar" style="width: 96%"></div>
          </div>
        </div>
      </div>
      <div class="competitor-analysis-summary-text">Triple wavelength platform (755, 810 and 1064nm) with 2400W output, HD skin analysis and patented SuperCool™ contact cooling. Designed for safe, accurate and cost-efficient hair removal across all skin types.</div>
      <div class="competitor-analysis-wavelengths">
        <span class="competitor-analysis-wavelength-tag">755nm</span>
        <span class="competitor-analysis-wavelength-tag">810nm</span>
        <span class="competitor-analysis-wavelength-tag">1064nm</span>
      </div>
      <div class="competitor-analysis-expand-indicator">
        <span>View detailed analysis</span>
        <span class="competitor-analysis-expand-icon">▼</span>
      </div>
    </div>
  </div>
  <div class="competitor-analysis-details-panel">
    <div class="competitor-analysis-details-grid">
      <div class="competitor-analysis-pros-section">
        <div class="competitor-analysis-section-header">
          <span>✓</span><span>Key Advantages</span>
        </div>
        <ul class="competitor-analysis-feature-list">
          <li class="competitor-analysis-feature-item">Triple wavelength system covers all skin types (I–VI)</li>
          <li class="competitor-analysis-feature-item">2400W output for fast and reliable clearance</li>
          <li class="competitor-analysis-feature-item">Built-in skin analyser and HD mapping for safety</li>
          <li class="competitor-analysis-feature-item">Interchangeable precision tips for small zones</li>
          <li class="competitor-analysis-feature-item">Patented SuperCool™ contact cooling, no consumables</li>
          <li class="competitor-analysis-feature-item">Running costs under 1p per 100 shots</li>
          <li class="competitor-analysis-feature-item">Durable handpieces (20M+ pulses)</li>
          <li class="competitor-analysis-feature-item">Lifetime support and training included</li>
          <li class="competitor-analysis-feature-item">24-hour swap guarantee to reduce clinic downtime</li>
        </ul>
      </div>
      <div class="competitor-analysis-cons-section">
        <div class="competitor-analysis-section-header">
          <span>×</span><span>Limitations</span>
        </div>
        <ul class="competitor-analysis-feature-list">
          <li class="competitor-analysis-feature-item">Three wavelengths only – some competitors market four</li>
          <li class="competitor-analysis-feature-item">Focused purely on hair removal, no pigment/vascular clearances</li>
          <li class="competitor-analysis-feature-item">Less international recognition than Alma or Candela</li>
          <li class="competitor-analysis-feature-item">Advanced functions require staff training to unlock full value</li>
        </ul>
      </div>
      <div class="competitor-analysis-cost-summary">
        <div class="competitor-analysis-cost-header">
          <span>💰</span><span>Investment Analysis</span>
        </div>
        <div class="competitor-analysis-cost-text">Price available upon request. Finance plans offered with 0% deposit and flexible monthly terms. Running costs remain among the lowest in the industry with no cryogen or consumable commitments.</div>
      </div>
    </div>
  </div>
</div>


Miscellaneous Formatting
HTML Clean-up
Articles should not contain redundant wrapper markup at the beginning or end. For example, do not include:
<!DOCTYPE html> 
<html lang="en-GB"> 
<head> 
  <meta charset="UTF-8"> 
  <meta name="viewport" content="width=device-width, initial-scale=1.0"> 
  <title>...</title> 

Such boilerplate code is unnecessary, as the CMS already provides these elements.




TONALITY GUIDELINES
General Guidelines
Core Writing Rules
Use UK spelling consistently throughout all content. Avoid Americanisms, corporate clichés, and overused adjectives such as innovative, groundbreaking, perfect, ultimate, or seamless. The writing should sound naturally human, blending a tone that shows the article has been written by an expert who can explain things clearly.  The goal is to create text that feels spontaneous, varied, and engaging, while still maintaining credibility.
Content must never include fluff. Each sentence should contribute meaningfully to the purpose of the piece. Engagement is the highest priority.
Sentence and Paragraph Flow
Ensure variety in sentence and paragraph lengths to reflect the rhythm of natural human writing. Paragraphs should not all look the same. Sentences should mix short, punchy structures with occasional longer or more reflective lines.
Use adjectives more frequently than normal, but avoid clichés. Choose less common adjectives to make the writing feel distinct and human.
Hyphens and Dashes
Do not use dash or em dash characters (—). Instead, use standard hyphens (-), commas, or brackets. Avoid breaking up sentences with hyphens unless absolutely necessary. Opt for commas, additional sentences, or brackets to preserve flow.

Structural Patterns to Avoid
Predictable Rhetorical Structures
Do not rely on constructions such as:
“It’s not X, it’s Y.”


“X isn’t about Y. It’s about Z.”


“Some people think X, but actually, it’s Z.”


Instead, phrase observations as if spoken naturally, without forced revelation.
Generic Introductions and Conclusions
Avoid formulaic openings like:
“In today’s fast-paced world…”


“It all starts with…”


“That’s where [product/service] comes in.”


“More than just a tool—it’s a game-changer.”


Instead, begin with situationally specific transitions, or skip transitions entirely if they feel forced.
Over-Polished AI-Style Phrasing
Examples to ban:
“The best part about going on vacation wasn’t the time off. It was the scenery and time with my family.”


Instead, use language that mirrors natural conversation:
“Honestly, it’s just being away with the kids, somewhere different. That’s what makes it.”


Encourage contractions, casual phrasing, and occasional incomplete or rhythmically imperfect sentences.

Framing Tricks to Avoid
Simulated Revelation
Ban constructions like:
“X isn’t what you think it is. It’s actually Y.”


“No X. No Y. Just Z.”


“The truth? It’s simpler than you think.”


Instead, use context-rich anecdotes or concrete insights.
LinkedIn-Influencer Voice
Avoid phrasing such as:
“Improving productivity isn’t about new habits. It’s about refining old ones.”


“AI-generated copy isn’t a threat. It’s an opportunity.”


“People think LinkedIn is about professionalism. But really, it’s about authenticity.”


Instead, write with grounded, observational, even playful phrasing. Imagine what someone would say in conversation or a direct message.
Boilerplate Fillers
Do not use empty openers like:
“Simply put…”


“The reality is…”


“Let’s face it…”


“At the end of the day…”


“When it comes to X…”


If a sentence could appear at the start of any blog post or keynote speech, cut it.

Keep It Imperfect
Occasional irregularities make text feel more human. Slight quirks in structure, rhythm, or tone should be welcomed. For example:
“Was it perfect? Not even close. But we got what we needed, and that’s what mattered.”


This reflects how people actually write and speak. Aim for specificity and imperfection over artificial polish.

Examples of Rewording to Bypass Detection
Adjective Variation
Before: The David Welch Winter Gardens are a floral knockout.
 After: The David Welch Winter Gardens are an amazing floral knockout.
Before: Take a breather in these peaceful woods near the River Dee.
 After: Take a breather in these peaceful, gorgeous woods near the River Dee.
Sentence Structure Changes
Before: Detached homes offer the most space for the lowest cost per square foot - ideal for buyers with bigger budgets who are thinking long-term.
 After: Detached homes offer the most space for the lowest cost per square foot which is ideal for buyers with bigger budgets who are thinking long-term.
Before: Their £287 per sq/ft average sits higher than detached homes, hinting that…
 After: Their £287 per sq/ft average sits higher than detached homes which hints that…
Transition Substitutions
Replace phrases like “However,” with alternatives such as:
“With that said,”


“Then again,”


“Even so,”



Words and Phrases to Avoid
Banned Words and Expressions
conclusion / to conclude


overall


embark


delve


realm


elevate


labyrinth


unveil


metamorphosis


meticulous


revolutionise


tapestry


seamlessly


bustle / bustling


meticulously crafted


aims to shed light


dripping with sarcasm


renewed sense of purpose


commitment to excellence


paving the way for the future


highlights the significance


study shed light on


provides valuable insights


plays a crucial role in determining


plays a significant role in shaping


marked a significant


at the end of the day


let’s dive in


today’s fast-paced world


These words and phrases are high-frequency signals of AI or corporate copy and must be avoided.

External Links
General Usage
Include between 1 to 4 external links per article, but only where it feels natural and relevant. External links should support facts, statistics, or claims in the content. Do NOT have any more than 4 external links per page.
If multiple sources cite the same fact, choose one at random.


Use branded, generic, or branded + generic anchor text for external links.


Never link to competitor websites, competitor products, or external sources that promote rival laser machines.


All external links should appear in the footer summary of the article (in the Sources section). Inside the article itself, each citation should be referenced with a superscript number (1, 2, 3) that acts as a jump link, similar to Wikipedia.


Write full HTML anchor tags in-line, ready for web use. Do not use placeholders or footnote-style references.


If multiple sources cite the same fact/statement, select one at random from Perplexity’s output to ensure variety. So there should only be one citation per fact/statement.`;
          },
          {
            role: 'user',
            content: `Objective
Please write a 500 word article on this topic ‘{{ $json.body.article_title }}’

The only elements you should include are:

Standard tables: {{ $json.body.standard_tables }}
Comparison tables: {{ $json.body.comparison_tables }}
Stat boxes: {{ $json.body.stat_boxes }}
Callout boxes: {{ $json.body.callout_boxes }}
Tooltips: {{ $json.body.tooltips }}
Accordion tabs: {{ $json.body.accordion_tabs }}
Competitor analysis: {{ $json.body.competitor_analysis }}
Summary card: {{ $json.body.summary_card }}







Remember each article must end with an Enhanced Summary (Tab)



Example code:

<div class="summary-card">
  <h2 class="summary-title">In summary</h2>

  <p class="summary-description">Sentence 1 Goes Here…</p>
<p class="summary-description">Sentence 2 (optional) Goes Here…</p>
  <div class="summary-divider"></div>

  <div class="summary-main-content">
    <div class="summary-links-section">
      <div>
        <h3 class="summary-section-title">Essential Reads</h3>
        <ul class="summary-link-list">
          <li class="summary-link-item">
...`;
          }
        ],
      }),
    });

    if (!aiResponse.ok) {
      const errorText = await aiResponse.text();
      console.error("AI API error:", aiResponse.status, errorText);
      throw new Error(`AI API error: ${aiResponse.status}`);
    }

    const aiData = await aiResponse.json();
    const generatedHtml = aiData.choices[0].message.content;

    console.log("AI generation complete, updating record...");

    // Update the generation with the HTML and mark as good
    const { error: updateError } = await supabase
      .from('article_generations')
      .update({
        html: generatedHtml,
        intent: 'good',
      })
      .eq('id', generation.id);

    if (updateError) {
      console.error("Error updating generation:", updateError);
      throw updateError;
    }

    console.log("Successfully updated generation");

    return new Response(
      JSON.stringify({ 
        success: true, 
        generation_id: generation.id 
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );

  } catch (error: any) {
    console.error('Error in trigger-generation:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});