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

    // Build prompt based on selected elements
    const selectedElements = Object.entries(elements)
      .filter(([_, value]) => value === true)
      .map(([key]) => key.replace(/_/g, ' '));

    const prompt = `Write a comprehensive, SEO-optimized article about: "${title}"

Include the following elements in your article:
${selectedElements.map(el => `- ${el}`).join('\n')}

Format the article as clean HTML with:
- Proper heading hierarchy (h2, h3)
- Semantic HTML structure
- Tables where appropriate (use standard HTML tables with classes)
- Callout boxes using div elements with appropriate classes
- Stats boxes with emphasis
- Clear formatting and spacing
- Professional styling classes

Make the article informative, engaging, and well-structured. The HTML should be ready to render on a webpage.`;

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
            content: 'You are an expert content writer specializing in creating comprehensive, SEO-optimized articles with rich HTML formatting. Always output clean, semantic HTML.'
          },
          {
            role: 'user',
            content: prompt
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