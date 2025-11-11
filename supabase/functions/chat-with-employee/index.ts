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
    // Extract user from JWT token (NEVER trust client-provided user_id)
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      throw new Error('No authorization header');
    }

    const token = authHeader.replace('Bearer ', '');
    
    // Initialize Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Validate JWT and extract user
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    
    if (authError || !user) {
      throw new Error('Invalid authentication');
    }

    const user_id = user.id;

    const { message, website_url } = await req.json();
    
    if (!message || !website_url) {
      throw new Error("Message and website_url are required");
    }

    console.log("Processing chat message for website:", website_url, "user:", user_id);

    // Find or create chat session
    const { data: sessions } = await supabase
      .from('chat_sessions')
      .select('id')
      .eq('user_id', user_id)
      .eq('website_url', website_url)
      .limit(1);

    let sessionId = sessions?.[0]?.id;

    if (!sessionId) {
      const { data: newSession, error: sessionError } = await supabase
        .from('chat_sessions')
        .insert({
          user_id: user_id,
          website_url: website_url,
        })
        .select()
        .single();

      if (sessionError) throw sessionError;
      sessionId = newSession.id;
    }

    // Get conversation history
    const { data: previousMessages } = await supabase
      .from('chat_messages')
      .select('role, content')
      .eq('session_id', sessionId)
      .order('created_at', { ascending: true });

    console.log("Retrieved", previousMessages?.length || 0, "previous messages");

    // Build conversation context
    const conversationHistory = previousMessages?.map(msg => ({
      role: msg.role,
      content: msg.content
    })) || [];

    // Call Lovable AI
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY not configured');
    }

    const systemPrompt = `You are an AI employee for the company at ${website_url}. 

Your role is to:
- Answer questions about the company, products, and services
- Provide helpful information to potential customers
- Be professional, friendly, and knowledgeable
- Help users understand what the company offers
- Guide users toward taking action (booking consultations, learning more, etc.)

If this is the first message, introduce yourself briefly as an AI assistant for the company and ask how you can help today.

Keep responses concise and helpful. Focus on being genuinely useful to the user.`;

    console.log("Calling Lovable AI...");

    const aiResponse = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'openai/gpt-5',
        messages: [
          { role: 'system', content: systemPrompt },
          ...conversationHistory,
          { role: 'user', content: message }
        ],
      }),
    });

    if (!aiResponse.ok) {
      if (aiResponse.status === 429) {
        throw new Error("Rate limit exceeded. Please try again in a moment.");
      }
      if (aiResponse.status === 402) {
        throw new Error("AI service payment required. Please contact support.");
      }
      const errorText = await aiResponse.text();
      console.error("AI API error:", aiResponse.status, errorText);
      throw new Error(`AI API error: ${aiResponse.status}`);
    }

    const aiData = await aiResponse.json();
    const assistantMessage = aiData.choices[0].message.content;

    console.log("AI response received, saving to database...");

    // Save assistant message to database
    const { error: saveError } = await supabase
      .from('chat_messages')
      .insert({
        session_id: sessionId,
        user_id: user_id,
        role: 'assistant',
        content: assistantMessage,
      });

    if (saveError) {
      console.error("Error saving message:", saveError);
      throw saveError;
    }

    console.log("Message saved successfully");

    return new Response(
      JSON.stringify({ 
        success: true,
        message: assistantMessage 
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );

  } catch (error: any) {
    console.error('Error in chat-with-employee:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});