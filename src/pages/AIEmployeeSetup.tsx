import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Bot, Loader2, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Session } from "@supabase/supabase-js";
import heroImage from "@/assets/hero-image.jpg";

const AIEmployeeSetup = () => {
  const navigate = useNavigate();
  const [session, setSession] = useState<Session | null>(null);
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);
  const [showLimitDialog, setShowLimitDialog] = useState(false);

  // Authentication check
  useEffect(() => {
    // Set up auth state listener
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (!session) {
        navigate("/ai-employee");
      }
    });

    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (!session) {
        navigate("/ai-employee");
      }
      setIsLoadingAuth(false);
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const validateUrl = (url: string): boolean => {
    try {
      // Ensure URL starts with http:// or https://
      const urlToValidate = url.trim();
      if (!urlToValidate.startsWith('http://') && !urlToValidate.startsWith('https://')) {
        return false;
      }
      
      const urlObj = new URL(urlToValidate);
      
      // Ensure it's http or https protocol
      if (urlObj.protocol !== 'http:' && urlObj.protocol !== 'https:') {
        return false;
      }
      
      // Ensure there's a valid hostname
      if (!urlObj.hostname || urlObj.hostname.length === 0) {
        return false;
      }
      
      // Ensure hostname has at least one dot (e.g., example.com)
      if (!urlObj.hostname.includes('.')) {
        return false;
      }
      
      return true;
    } catch {
      return false;
    }
  };

  const handleGenerate = async () => {
    if (!websiteUrl.trim()) {
      toast.error("Please enter your website URL");
      return;
    }

    if (!validateUrl(websiteUrl.trim())) {
      toast.error("Please enter a valid URL (must start with http:// or https://)");
      return;
    }

    if (!session?.user) {
      toast.error("Please sign in to continue");
      navigate("/ai-employee");
      return;
    }

    setIsGenerating(true);

    try {
      // URL is already validated and normalized
      const normalizedUrl = websiteUrl.trim();

      // Create chat session
      const { data: sessionData, error: sessionError } = await supabase
        .from("chat_sessions")
        .insert({
          user_id: session.user.id,
          website_url: normalizedUrl.trim(),
        })
        .select()
        .single();

      if (sessionError) {
        if (sessionError.message.includes("limit reached")) {
          setShowLimitDialog(true);
          return;
        }
        throw sessionError;
      }

      if (!sessionData?.id) {
        throw new Error("Failed to create chat session");
      }

      // Navigate to chat page
      navigate(`/ai-employee/chat/${sessionData.id}`);
    } catch (error: any) {
      console.error("Error creating chat session:", error);
      toast.error(error.message || "Failed to start chat. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  if (isLoadingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-background">
        <Loader2 className="w-8 h-8 text-foreground animate-spin" />
      </div>
    );
  }

  return (
    <>
      <Dialog open={showLimitDialog} onOpenChange={setShowLimitDialog}>
        <DialogContent className="sm:max-w-[600px] backdrop-blur-sm">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-center">Enjoyed this chatbot? Great!</DialogTitle>
            <DialogDescription className="text-center text-base pt-2">
              This is a small piece of the full version
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            <div className="rounded-lg overflow-hidden">
              <img src={heroImage} alt="Full version preview" className="w-full h-auto object-cover" />
            </div>
            <p className="text-center text-base leading-relaxed px-2">
              We can setup the full n8n workflow and prompt tailored specifically for your business to create AI employees
              that understand your business, improve customer engagement, and drive conversions.
            </p>
            <Button
              onClick={() => window.open("https://calendly.com/bfyautomation/free-consultation", "_blank")}
              className="w-full"
              size="lg"
            >
              Chat with Ali
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <div className="min-h-screen flex items-center justify-center p-6 bg-background">
        <Card className="w-full max-w-2xl">
          <CardHeader className="text-center space-y-3 pb-6">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/ai-employee")}
              className="absolute left-6 top-6"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div className="flex justify-center mb-2">
              <div className="p-3 rounded-full bg-foreground">
                <Bot className="w-6 h-6 text-background" strokeWidth={2} />
              </div>
            </div>
            <CardTitle className="text-3xl font-semibold tracking-tight">Generate Your AI Employee</CardTitle>
            <CardDescription className="text-base font-normal">
              Enter your website URL to create an AI assistant that knows your business
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="space-y-3">
              <Label htmlFor="website" className="text-sm font-medium">
                Website URL
              </Label>
              <Input
                id="website"
                type="url"
                placeholder="https://yourcompany.com"
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
              />
            </div>

            <Button onClick={handleGenerate} disabled={isGenerating} className="w-full" size="lg">
              {isGenerating ? (
                <>
                  <Bot className="mr-2 h-5 w-5 animate-spin" />
                  Creating Your AI Employee...
                </>
              ) : (
                <>
                  <Bot className="mr-2 h-5 w-5" />
                  Chat with Your New Employee
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default AIEmployeeSetup;
