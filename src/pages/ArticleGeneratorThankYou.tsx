import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState } from "react";

const ArticleGeneratorThankYou = () => {
  const navigate = useNavigate();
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

  if (isLoadingAuth) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Loader2 className="w-12 h-12 text-foreground animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-lg text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-3xl font-medium tracking-tight text-foreground">
            Thank You!
          </h1>
          <p className="text-base text-muted-foreground font-normal leading-relaxed">
            We appreciate you trying our AI article generator. Want to automate your entire content workflow? Learn how to implement this system in your business and publish directly to WordPress.
          </p>
        </div>

        <div className="space-y-3">
          <Button
            onClick={() => window.open("https://calendly.com/bfyautomation/free-consultation", "_blank")}
            className="w-full"
            size="lg"
          >
            Learn More About Full Automation
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button
            variant="outline"
            onClick={() => navigate("/article-generator/main")}
            className="w-full"
            size="lg"
          >
            Generate Another Article
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ArticleGeneratorThankYou;
