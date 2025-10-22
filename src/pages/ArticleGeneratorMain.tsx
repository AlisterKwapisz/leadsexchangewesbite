import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Sparkles, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Session } from "@supabase/supabase-js";
import heroImage from "@/assets/hero-image.jpg";

const ARTICLE_ELEMENTS = [
  { id: "standard_tables", label: "Standard Tables" },
  { id: "comparison_tables", label: "Comparison Tables" },
  { id: "stat_boxes", label: "Stat Boxes" },
  { id: "callout_boxes", label: "Call Out Boxes" },
  { id: "tooltips", label: "Tooltips" },
  { id: "accordion_tabs", label: "Accordion Tabs" },
  { id: "competitor_analysis", label: "Competitor Analysis Cards" },
  { id: "summary_card", label: "End Summary Card" },
];

const ArticleGeneratorMain = () => {
  const navigate = useNavigate();
  const [session, setSession] = useState<Session | null>(null);
  const [title, setTitle] = useState("");
  const [selectedElements, setSelectedElements] = useState<Record<string, boolean>>({});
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
        navigate("/article-generator");
      }
    });

    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (!session) {
        navigate("/article-generator");
      }
      setIsLoadingAuth(false);
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleElementToggle = (elementId: string) => {
    setSelectedElements((prev) => ({
      ...prev,
      [elementId]: !prev[elementId],
    }));
  };

  const handleGenerate = async () => {
    if (!title.trim()) {
      toast.error("Please enter an article title");
      return;
    }

    if (Object.values(selectedElements).every((val) => !val)) {
      toast.error("Please select at least one element");
      return;
    }

    if (!session?.user) {
      toast.error("Please sign in to continue");
      navigate("/article-generator");
      return;
    }

    setIsGenerating(true);

    try {
      // Prepare all element variables as booleans
      const elementVariables = ARTICLE_ELEMENTS.reduce(
        (acc, element) => ({
          ...acc,
          [element.id]: selectedElements[element.id] || false,
        }),
        {},
      );

      // Call secure edge function
      const { data, error } = await supabase.functions.invoke("trigger-generation", {
        body: {
          title: title.trim(),
          elements: elementVariables,
        },
      });

      if (error) {
        if (error.message.includes("limit reached")) {
          setShowLimitDialog(true);
          return;
        }
        throw error;
      }

      if (!data?.success || !data?.generation_id) {
        throw new Error("Failed to generate article");
      }

      // Navigate to progress page
      navigate("/article-generator/progress", {
        state: {
          generationId: data.generation_id,
          userId: session.user.id,
        },
      });
    } catch (error: any) {
      console.error("Error generating article:", error);
      toast.error(error.message || "Failed to generate article. Please try again.");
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
            <DialogTitle className="text-2xl font-bold text-center">Enjoyed this article generator? Great!</DialogTitle>
            <DialogDescription className="text-center text-base pt-2">
              This is a small piece of the full version
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            <div className="rounded-lg overflow-hidden">
              <img src={heroImage} alt="Full version preview" className="w-full h-auto object-cover" />
            </div>
            <p className="text-center text-base leading-relaxed px-2">
              We can setup the full n8n workflow and prompt tailored specifically for your business to generate articles
              in batches, improving your SEO and driving traffic and customers to your website.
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
            <div className="flex justify-center mb-2">
              <div className="p-3 rounded-full bg-foreground">
                <Sparkles className="w-6 h-6 text-background" strokeWidth={2} />
              </div>
            </div>
            <CardTitle className="text-3xl font-semibold tracking-tight">Generate Your Article</CardTitle>
            <CardDescription className="text-base font-normal">
              Enter your article details and select the elements you'd like to include
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="space-y-3">
              <Label htmlFor="title" className="text-sm font-medium">
                Article Title
              </Label>
              <Input
                id="title"
                placeholder="e.g., Your Guide to Buying and Selling Homes"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div className="space-y-4">
              <Label className="text-sm font-medium">Select Elements to Include</Label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ARTICLE_ELEMENTS.map((element) => (
                  <div
                    key={element.id}
                    className="flex items-center space-x-3 p-4 rounded-xl border border-border bg-card hover:bg-muted/50 transition-all duration-200 cursor-pointer"
                    onClick={() => handleElementToggle(element.id)}
                  >
                    <Checkbox
                      id={element.id}
                      checked={selectedElements[element.id] || false}
                      onCheckedChange={() => handleElementToggle(element.id)}
                    />
                    <Label htmlFor={element.id} className="cursor-pointer flex-1 text-sm font-medium leading-tight">
                      {element.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <Button onClick={handleGenerate} disabled={isGenerating} className="w-full" size="lg">
              {isGenerating ? (
                <>
                  <Sparkles className="mr-2 h-5 w-5 animate-spin" />
                  Generating Your Article...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" />
                  Generate Article
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default ArticleGeneratorMain;
