import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.76.1";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { title, elements } = await req.json();

    if (!title || !elements) {
      throw new Error("Title and elements are required");
    }

    // Get auth header
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      throw new Error("No authorization header");
    }

    // Initialize Supabase client
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Get user from auth header
    const token = authHeader.replace("Bearer ", "");
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser(token);

    if (authError || !user) {
      throw new Error("Invalid authentication");
    }

    console.log("Generating article for user:", user.id, "title:", title);

    // Create generation record
    const { data: generation, error: insertError } = await supabase
      .from("article_generations")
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

    // Build list of selected elements
    const selectedElements = [];
    const elementLabels = {
      standard_tables: "Standard tables",
      comparison_tables: "Comparison tables",
      stat_boxes: "Stat boxes",
      callout_boxes: "Callout boxes",
      tooltips: "Tooltips",
      accordion_tabs: "Accordion tabs",
      competitor_analysis: "Competitor analysis",
      summary_card: "Summary card"
    };

    for (const [key, value] of Object.entries(elements)) {
      if (value === true && elementLabels[key as keyof typeof elementLabels]) {
        selectedElements.push(elementLabels[key as keyof typeof elementLabels]);
      }
    }

    // Build user prompt with only selected elements
    const userPrompt = `Objective
Please write a 1000 word article on this topic '${title}'

You MUST include these elements in the article:
${selectedElements.map(el => `- ${el}`).join('\n')}

Do NOT include any other elements beyond those listed above.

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
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY not configured");
    }

    console.log("Calling Lovable AI...");

    const aiResponse = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openai/gpt-5",
        messages: [
          {
            role: "system",
            content: systemPrompt,
          },
          {
            role: "user",
            content: userPrompt,
          },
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
      .from("article_generations")
      .update({
        html: generatedHtml,
        intent: "good",
      })
      .eq("id", generation.id);

    if (updateError) {
      console.error("Error updating generation:", updateError);
      throw updateError;
    }

    console.log("Successfully updated generation");

    return new Response(
      JSON.stringify({
        success: true,
        generation_id: generation.id,
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  } catch (error: any) {
    console.error("Error in trigger-generation:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
