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
        // Extract Google Drive FILE_ID if present
        const driveIdMatch = imageUrl.match(/[?&]id=([^&]+)|\/d\/([^/]+)|\/open\?id=([^&]+)/);
        const driveFileId = driveIdMatch?.[1] || driveIdMatch?.[2] || driveIdMatch?.[3];
        
        // Build candidate URLs to try
        const candidateUrls = driveFileId 
          ? [
              `https://lh3.googleusercontent.com/d/${driveFileId}`,
              `https://drive.google.com/uc?id=${driveFileId}&export=download`,
              imageUrl
            ]
          : [imageUrl];
        
        let imageBlob: Blob | null = null;
        let contentType: string | null = null;
        let successUrl: string | null = null;
        
        // Try each candidate URL
        for (const url of candidateUrls) {
          try {
            console.log('Attempting download from:', url);
            const imageResponse = await fetch(url);
            
            if (!imageResponse.ok) {
              console.log(`Failed with status ${imageResponse.status}, trying next...`);
              continue;
            }
            
            const respContentType = imageResponse.headers.get('content-type') || '';
            
            // Verify it's actually an image
            if (!respContentType.startsWith('image/')) {
              console.log(`Not an image (${respContentType}), trying next...`);
              continue;
            }
            
            imageBlob = await imageResponse.blob();
            contentType = respContentType;
            successUrl = url;
            console.log('Successfully downloaded image:', { url, contentType });
            break;
          } catch (err) {
            console.log('Error with URL, trying next:', err);
            continue;
          }
        }
        
        if (!imageBlob || !contentType) {
          throw new Error('Could not download image from any candidate URL');
        }
        
        // Map content-type to file extension
        const extensionMap: Record<string, string> = {
          'image/jpeg': 'jpg',
          'image/jpg': 'jpg',
          'image/png': 'png',
          'image/webp': 'webp',
          'image/gif': 'gif',
          'image/svg+xml': 'svg',
        };
        
        const fileExtension = extensionMap[contentType.toLowerCase()] || 'jpg';
        const fileName = `${crypto.randomUUID()}.${fileExtension}`;
        const filePath = `blog-posts/${fileName}`;
        
        console.log('Uploading image to storage:', { filePath, contentType });
        const { data: uploadData, error: uploadError } = await supabase.storage
          .from('blog-images')
          .upload(filePath, imageBlob, {
            contentType: contentType,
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