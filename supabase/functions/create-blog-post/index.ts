import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.76.1";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, api-key',
};

interface BlogPostPayload {
  title: string;
  content: string;
  featured_image_url?: string;
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const N8N_API_KEY = Deno.env.get('N8N_API_KEY');
    
    if (!N8N_API_KEY) {
      console.error('N8N_API_KEY not configured');
      return new Response(
        JSON.stringify({ error: 'Server configuration error' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Get API key from headers BEFORE parsing body
    const apiKeyHeaderCandidates = ['api-key', 'API-KEY', 'x-api-key', 'X-API-KEY'];
    let apiKey = '';
    for (const h of apiKeyHeaderCandidates) {
      const v = req.headers.get(h);
      if (v) { apiKey = v.trim(); break; }
    }

    const expectedKey = N8N_API_KEY.trim();
    const mask = (k: string) => (k && k.length >= 4) ? `${k.slice(0,2)}***${k.slice(-2)}` : 'undefined';

    // Verify API key
    if (!apiKey || apiKey !== expectedKey) {
      console.error('Unauthorized request: API key missing or does not match', {
        providedHeader: apiKey ? 'present' : 'missing',
        providedKeyPreview: mask(apiKey),
        expectedKeyPreview: mask(expectedKey),
      });
      return new Response(
        JSON.stringify({ error: 'Unauthorized' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Parse and validate payload AFTER auth passes
    const payload: BlogPostPayload = await req.json();
    console.log('Received blog post creation request:', { title: payload?.title });

    // Validate required fields
    if (!payload.title || !payload.content) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields: title and content' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Create Supabase client with service role key for admin operations
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Generate slug from title
    let baseSlug = payload.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');

    // Check for existing slug and append number if necessary
    let slug = baseSlug;
    let counter = 1;
    let slugExists = true;

    while (slugExists) {
      const { data: existing } = await supabase
        .from('blog_posts')
        .select('id')
        .eq('slug', slug)
        .maybeSingle();

      if (!existing) {
        slugExists = false;
      } else {
        slug = `${baseSlug}-${counter}`;
        counter++;
      }
    }

    console.log('Generated slug:', slug);

    // Insert blog post
    const { data, error } = await supabase
      .from('blog_posts')
      .insert({
        title: payload.title,
        content: payload.content,
        featured_image_url: payload.featured_image_url || null,
        slug: slug,
        is_published: true,
      })
      .select()
      .single();

    if (error) {
      console.error('Error creating blog post:', error);
      return new Response(
        JSON.stringify({ error: error.message }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('Blog post created successfully:', data.id);

    return new Response(
      JSON.stringify({
        success: true,
        post: {
          id: data.id,
          title: data.title,
          slug: data.slug,
          published_at: data.published_at,
        },
      }),
      { status: 201, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error: any) {
    console.error('Unexpected error in create-blog-post function:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});