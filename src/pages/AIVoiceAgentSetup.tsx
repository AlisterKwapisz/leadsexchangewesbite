import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Mic, Loader2, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Session } from "@supabase/supabase-js";
import heroImage from "@/assets/hero-image.jpg";

const AIVoiceAgentSetup = () => {
  const navigate = useNavigate();
  const [session, setSession] = useState<Session | null>(null);
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);
  const [showLimitDialog, setShowLimitDialog] = useState(false);

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (!session) {
        navigate("/ai-employee");
      }
    });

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
      const urlObj = new URL(url);
      return urlObj.protocol === "http:" || urlObj.protocol === "https:";
    } catch {
      return false;
    }
  };

  const handleGenerate = async () => {
    if (!websiteUrl.trim()) {
      toast.error("Please enter a website URL");
      return;
    }

    if (!validateUrl(websiteUrl.trim())) {
      toast.error("Please enter a valid website URL (e.g., https://example.com)");
      return;
    }

    if (!session?.user) {
      toast.error("Please sign in to continue");
      navigate("/ai-employee");
      return;
    }

    setIsGenerating(true);

    try {
      const { data: sessionData, error } = await supabase
        .from("chat_sessions")
        .insert({
          user_id: session.user.id,
          website_url: websiteUrl.trim(),
        })
        .select()
        .single();

      if (error) {
        if (error.message.includes("limit reached")) {
          setShowLimitDialog(true);
          return;
        }
        throw error;
      }

      if (!sessionData) {
        throw new Error("Failed to create voice agent session");
      }

      navigate(`/ai-voice-agent/${sessionData.id}`);
    } catch (error: any) {
      console.error("Error creating voice agent:", error);
      toast.error(error.message || "Failed to create voice agent. Please try again.");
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
            <DialogTitle className="text-2xl font-bold text-center">Enjoyed this voice agent? Great!</DialogTitle>
            <DialogDescription className="text-center text-base pt-2">
              This is a small piece of the full version
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            <div className="rounded-lg overflow-hidden">
              <img src={heroImage} alt="Full version preview" className="w-full h-auto object-cover" />
            </div>
            <p className="text-center text-base leading-relaxed px-2">
              We can setup a full AI voice agent solution tailored specifically for your business, integrating seamlessly
              with your workflows and providing 24/7 customer support.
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
                <Mic className="w-6 h-6 text-background" strokeWidth={2} />
              </div>
            </div>
            <CardTitle className="text-3xl font-semibold tracking-tight">Create Your AI Voice Agent</CardTitle>
            <CardDescription className="text-base font-normal">
              Enter your website URL to create an intelligent voice agent that understands your business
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
                placeholder="https://yourwebsite.com"
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    handleGenerate();
                  }
                }}
              />
              <p className="text-sm text-muted-foreground">
                The voice agent will learn from your website content to provide accurate spoken responses
              </p>
            </div>

            <div className="space-y-4 p-4 rounded-lg bg-muted/50">
              <h3 className="font-medium text-sm">Your AI Voice Agent will:</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Provide natural voice conversations about your business</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Answer questions using your website content</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Handle customer inquiries 24/7</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Provide instant, spoken responses in real-time</span>
                </li>
              </ul>
            </div>

            <Button onClick={handleGenerate} disabled={isGenerating} className="w-full" size="lg">
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Creating Your Voice Agent...
                </>
              ) : (
                <>
                  <Mic className="mr-2 h-5 w-5" />
                  Create AI Voice Agent
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default AIVoiceAgentSetup;
