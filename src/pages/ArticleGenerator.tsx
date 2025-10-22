import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AuthModal from "@/components/AuthModal";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { ArticleGeneratorAPI, ArticleRequest } from "@/services/articleGeneratorAPI";
import { useState } from "react";

const ArticleGenerator = () => {
  const { toast } = useToast();
  const { isAuthenticated, user } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [topic, setTopic] = useState("");
  const [keywords, setKeywords] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [articleLength, setArticleLength] = useState("1000");
  const [generatedArticle, setGeneratedArticle] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }

    setIsGenerating(true);
    try {
      const request: ArticleRequest = {
        topic,
        keywords,
        targetAudience,
        articleLength: parseInt(articleLength),
      };

      const response = await ArticleGeneratorAPI.generateArticle(request);
      setGeneratedArticle(response.htmlContent);
      
      toast({
        title: "Article Generated!",
        description: `Your ${response.wordCount}-word article is ready.`,
      });
    } catch (error) {
      console.error("Error generating article:", error);
      toast({
        title: "Generation Failed",
        description: "Failed to generate article. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12 max-w-7xl py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              SEO HTML Article Generator
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Generate high-quality, SEO-optimized articles with HTML formatting for your website
            </p>
            {isAuthenticated && user && (
              <div className="mt-4 text-sm text-muted-foreground">
                Welcome back, {user.name}! Ready to create amazing content?
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Input Form */}
            <Card>
              <CardHeader>
                <CardTitle>Article Parameters</CardTitle>
                <CardDescription>
                  Provide the details for your article generation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="topic">Article Topic</Label>
                  <Input
                    id="topic"
                    placeholder="e.g., 'Benefits of Remote Work'"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="keywords">Target Keywords</Label>
                  <Input
                    id="keywords"
                    placeholder="e.g., 'remote work, productivity, work-life balance'"
                    value={keywords}
                    onChange={(e) => setKeywords(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="audience">Target Audience</Label>
                  <Input
                    id="audience"
                    placeholder="e.g., 'Small business owners'"
                    value={targetAudience}
                    onChange={(e) => setTargetAudience(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="length">Article Length (words)</Label>
                  <Input
                    id="length"
                    type="number"
                    placeholder="1000"
                    value={articleLength}
                    onChange={(e) => setArticleLength(e.target.value)}
                  />
                </div>

                <Button 
                  onClick={handleGenerate} 
                  disabled={!topic || isGenerating}
                  className="w-full"
                >
                  {isGenerating ? "Generating Article..." : isAuthenticated ? "Generate Article" : "Sign In to Generate"}
                </Button>
              </CardContent>
            </Card>

            {/* Generated Article */}
            <Card>
              <CardHeader>
                <CardTitle>Generated Article</CardTitle>
                <CardDescription>
                  Your SEO-optimized article will appear here
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  className="min-h-[400px] resize-none"
                  placeholder="Generated article will appear here..."
                  value={generatedArticle}
                  readOnly
                />
                {generatedArticle && (
                  <div className="mt-4 flex gap-2">
                    <Button variant="outline" size="sm">
                      Copy HTML
                    </Button>
                    <Button variant="outline" size="sm">
                      Download
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
      {showAuthModal && (
        <AuthModal 
          onSuccess={() => setShowAuthModal(false)}
          onClose={() => setShowAuthModal(false)}
        />
      )}
    </div>
  );
};

export default ArticleGenerator;
