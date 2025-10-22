import { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Copy, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import DOMPurify from "dompurify";

const ArticleGeneratorResults = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { generationId } = location.state || {};
  const [html, setHtml] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Check authentication
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate("/article-generator");
        return;
      }
      setIsLoadingAuth(false);
    });
  }, [navigate]);
  

  useEffect(() => {
    if (isLoadingAuth) return;

    let isMounted = true;
    let intervalId: number | null = null;
    let timeoutId: number | null = null;

    const startPolling = () => {
      intervalId = window.setInterval(async () => {
        try {
          const { data, error } = await supabase
            .from("article_generations")
            .select("html")
            .eq("id", generationId)
            .single();

          if (error) throw error;

          if (data?.html) {
            if (!isMounted) return;
            setHtml(data.html);
            setIsLoading(false);
            if (intervalId) clearInterval(intervalId);
            if (timeoutId) clearTimeout(timeoutId);
          }
        } catch (err) {
          console.error("Polling error:", err);
          if (!isMounted) return;
          setIsLoading(false);
          if (intervalId) clearInterval(intervalId);
          if (timeoutId) clearTimeout(timeoutId);
          toast.error("Failed to load article");
          navigate("/article-generator");
        }
      }, 2000);

      timeoutId = window.setTimeout(() => {
        if (intervalId) clearInterval(intervalId);
        if (!isMounted) return;
        setIsLoading(false);
        toast.error("Article not ready yet. Please try again.");
        navigate("/article-generator");
      }, 60000);
    };

    const init = async () => {
      if (!generationId) {
        navigate("/article-generator/main");
        return;
      }

      try {
        // First attempt to fetch
        const { data, error } = await supabase
          .from("article_generations")
          .select("html")
          .eq("id", generationId)
          .single();

        if (error) throw error;

        if (data?.html) {
          setHtml(data.html);
          setIsLoading(false);
        } else {
          // Start polling if HTML not ready
          console.log("HTML not ready, starting polling...");
          startPolling();
        }
      } catch (e) {
        console.error("Initial fetch error:", e);
        setIsLoading(false);
        toast.error("Failed to load article");
        navigate("/article-generator/main");
      }
    };

    init();

    return () => {
      isMounted = false;
      if (intervalId) clearInterval(intervalId);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [generationId, navigate, isLoadingAuth]);

  useEffect(() => {
    const injectHTMLWithStyles = async () => {
      if (!html || !iframeRef.current) return;

      const iframe = iframeRef.current;
      const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document;
      
      if (!iframeDoc) return;

      try {
        // Sanitize HTML to prevent XSS attacks
        const sanitizedHtml = DOMPurify.sanitize(html, {
          ALLOWED_TAGS: ['p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'a', 'strong', 'em', 'img', 'div', 'span', 'br', 'hr', 'blockquote', 'pre', 'code', 'table', 'thead', 'tbody', 'tr', 'td', 'th', 'button', 'svg', 'path', 'polyline', 'line', 'meta'],
          ALLOWED_ATTR: ['href', 'src', 'alt', 'title', 'class', 'id', 'style', 'onclick', 'tabindex', 'aria-hidden', 'aria-label', 'viewBox', 'fill', 'stroke', 'stroke-width', 'width', 'height', 'x1', 'y1', 'x2', 'y2', 'points', 'd', 'target', 'rel'],
          ALLOW_DATA_ATTR: true
        });

        // Fetch the CSS file
        const cssResponse = await fetch('/style.css');
        const cssContent = await cssResponse.text();
        
        // Remove <style> tags if present in CSS file
        const cleanCSS = cssContent.replace(/<\/?style>/gi, '');

        // Create full HTML document with injected styles and CSP
        const fullHTML = `
          <!DOCTYPE html>
          <html>
            <head>
              <meta charset="UTF-8">
              <meta name="viewport" content="width=device-width, initial-scale=1.0">
              <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src * data:; font-src 'self';">
              <style>
                body {
                  margin: 0;
                  padding: 20px;
                  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                  background: white;
                }
                ${cleanCSS}
              </style>
              <script>
                // Carousel functions for tables
                function moveCarousel(carouselId, direction) {
                  const carousel = document.getElementById(carouselId);
                  if (!carousel) return;
                  const cards = carousel.querySelectorAll('.standard-table-carousel-card');
                  const dots = carousel.parentElement.parentElement.querySelectorAll('.standard-table-carousel-dot');
                  let currentIndex = Array.from(dots).findIndex(dot => dot.classList.contains('active'));
                  currentIndex = (currentIndex + direction + cards.length) % cards.length;
                  carousel.style.transform = \`translateX(-\${currentIndex * 100}%)\`;
                  dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
                }
                
                function goToSlide(carouselId, index) {
                  const carousel = document.getElementById(carouselId);
                  if (!carousel) return;
                  const dots = carousel.parentElement.parentElement.querySelectorAll('.standard-table-carousel-dot');
                  carousel.style.transform = \`translateX(-\${index * 100}%)\`;
                  dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
                }
                
                // Toggle details for competitor analysis
                function toggleDetails(element) {
                  const card = element.closest('.competitor-analysis-machine-card');
                  if (!card) return;
                  const detailsPanel = card.querySelector('.competitor-analysis-details-panel');
                  const expandIcon = card.querySelector('.competitor-analysis-expand-icon');
                  if (detailsPanel && expandIcon) {
                    const isExpanded = detailsPanel.style.maxHeight && detailsPanel.style.maxHeight !== '0px';
                    detailsPanel.style.maxHeight = isExpanded ? '0' : detailsPanel.scrollHeight + 'px';
                    expandIcon.textContent = isExpanded ? '▼' : '▲';
                  }
                }
              </script>
            </head>
            <body>
              ${sanitizedHtml}
            </body>
          </html>
        `;

        iframeDoc.open();
        iframeDoc.write(fullHTML);
        iframeDoc.close();
      } catch (error) {
        console.error('Error loading styles:', error);
        // Fallback: inject HTML without custom styles
        iframeDoc.open();
        iframeDoc.write(html);
        iframeDoc.close();
      }
    };

    injectHTMLWithStyles();
  }, [html]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 text-foreground animate-spin mx-auto" />
          <p className="text-muted-foreground">Preparing your article...</p>
        </div>
      </div>
    );
  }

  if (!html) {
    return null;
  }

  const handleCopyHTML = () => {
    navigator.clipboard.writeText(html);
    toast.success("HTML copied to clipboard!");
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto space-y-6 py-8">
        {/* Heading */}
        <h1 className="text-3xl font-bold text-center text-foreground mb-4">
          Final HTML Article
        </h1>
        
        {/* Article HTML Display */}
        <iframe
          ref={iframeRef}
          sandbox="allow-same-origin"
          className="w-full min-h-[600px] bg-white rounded-2xl border-2 border-gray-700 shadow-lg"
          title="Article Preview"
        />

        {/* Action Buttons */}
        <div className="flex gap-3 justify-center">
          <Button
            onClick={handleCopyHTML}
            variant="outline"
            size="lg"
            className="flex-1 max-w-[200px]"
          >
            <Copy className="w-4 h-4 mr-2" />
            Copy HTML Code
          </Button>
          <Button
            onClick={() => navigate("/article-generator/thank-you")}
            size="lg"
            className="flex-1 max-w-[200px]"
          >
            Continue
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ArticleGeneratorResults;
