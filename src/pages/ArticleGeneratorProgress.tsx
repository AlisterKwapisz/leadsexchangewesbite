import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const ArticleGeneratorProgress = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { generationId, userId } = location.state || {};
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);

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
    
    if (!generationId || !userId) {
      navigate("/article-generator/main");
      return;
    }

    // Poll for webhook response by checking the generation record
    const pollInterval = setInterval(async () => {
      try {
        const { data: generation, error } = await supabase
          .from("article_generations")
          .select("intent, html")
          .eq("id", generationId)
          .single();

        if (error) throw error;

        // Check if webhook has updated the record
        if (generation.intent) {
          clearInterval(pollInterval);

          // Check if user is blacklisted (malicious intent)
          if (generation.intent === "malicious") {
            navigate("/article-generator/banned");
            return;
          }

          // If intent is good, go to results (even if html not immediately ready)
          if (generation.intent === "good") {
            navigate("/article-generator/results", {
              state: { generationId },
            });
          }
        }
      } catch (error) {
        console.error("Error polling generation:", error);
        clearInterval(pollInterval);
        toast.error("Failed to check generation status");
        navigate("/article-generator/main");
      }
    }, 2000); // Poll every 2 seconds

    // Timeout after 5 minutes
    const timeout = setTimeout(() => {
      clearInterval(pollInterval);
      toast.error("Generation timed out. Please try again.");
      navigate("/article-generator/main", { state: { userId } });
    }, 300000);

    return () => {
      clearInterval(pollInterval);
      clearTimeout(timeout);
    };
  }, [generationId, userId, navigate, isLoadingAuth]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="text-center space-y-6">
        <Loader2 className="w-12 h-12 text-foreground animate-spin mx-auto" strokeWidth={1.5} />
        <div className="space-y-2">
          <h1 className="text-2xl font-medium tracking-tight text-foreground">
            Generating your article…
          </h1>
          <p className="text-sm text-muted-foreground font-normal">
            This will only take a moment
          </p>
        </div>
      </div>
    </div>
  );
};

export default ArticleGeneratorProgress;
