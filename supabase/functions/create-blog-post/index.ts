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
    // Create Supabase client with service role key
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Parse multipart form data
    const formData = await req.formData();
    const title = formData.get('title') as string;
    const imageUrl = formData.get('featured_image_url') as string | null;
    
    // Get the content from the uploaded file
    const contentFile = formData.get('content') as File;
    let content = '';
    
    if (contentFile) {
      content = await contentFile.text();
    }

    console.log('Received blog post creation request:', { title, hasContent: !!content, hasImageUrl: !!imageUrl });

    // Download and store the image if provided
    let featured_image_url: string | null = null;
    
    if (imageUrl) {
      try {
        console.log('Downloading image from:', imageUrl);
        
        // Get Google Cloud credentials for authenticated requests
        const clientId = Deno.env.get('GOOGLE_CLOUD_CLIENT_ID');
        const clientSecret = Deno.env.get('CLIENT_SECRET');
        
        // Get OAuth access token for Google Cloud Storage
        let accessToken: string | null = null;
        if (clientId && clientSecret) {
          try {
            console.log('Fetching OAuth access token for Google Cloud Storage');
            const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
              },
              body: new URLSearchParams({
                client_id: clientId,
                client_secret: clientSecret,
                grant_type: 'client_credentials',
                scope: 'https://www.googleapis.com/auth/devstorage.read_only',
              }),
            });
            
            if (tokenResponse.ok) {
              const tokenData = await tokenResponse.json();
              accessToken = tokenData.access_token;
              console.log('Successfully obtained access token');
            } else {
              console.error('Failed to obtain access token:', await tokenResponse.text());
            }
          } catch (error) {
            console.error('Error fetching access token:', error);
          }
        }
        
        // Download image with authentication if available
        const headers: HeadersInit = {};
        if (accessToken) {
          headers['Authorization'] = `Bearer ${accessToken}`;
          console.log('Using authenticated request with OAuth token');
        }
        
        const imageResponse = await fetch(imageUrl, { headers });
        if (!imageResponse.ok) {
          throw new Error(`Failed to download image: ${imageResponse.statusText}`);
        }
        
        const imageBlob = await imageResponse.blob();
        const fileExtension = imageUrl.split('.').pop()?.split('?')[0] || 'png';
        const fileName = `${crypto.randomUUID()}.${fileExtension}`;
        const filePath = `blog-posts/${fileName}`;
        
        console.log('Uploading image to storage:', filePath);
        const { data: uploadData, error: uploadError } = await supabase.storage
          .from('blog-images')
          .upload(filePath, imageBlob, {
            contentType: imageResponse.headers.get('content-type') || 'image/png',
            upsert: false
          });

        if (uploadError) {
          console.error('Error uploading image:', uploadError);
          throw uploadError;
        }

        // Get public URL
        const { data: { publicUrl } } = supabase.storage
          .from('blog-images')
          .getPublicUrl(filePath);
        
        featured_image_url = publicUrl;
        console.log('Image uploaded successfully:', featured_image_url);
      } catch (error: any) {
        console.error('Error processing image:', error);
        // Continue without image rather than failing the entire post
      }
    }

    // Validate required fields
    if (!title || !content) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields: title and content' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Generate slug from title
    let baseSlug = title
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
        title: title,
        content: content,
        featured_image_url: featured_image_url || null,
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