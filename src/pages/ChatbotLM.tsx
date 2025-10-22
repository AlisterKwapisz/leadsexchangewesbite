import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AuthModal from "@/components/AuthModal";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { ChatbotAPI, ChatbotRequest } from "@/services/chatbotAPI";
import { useState } from "react";

const ChatbotLM = () => {
  const { toast } = useToast();
  const { isAuthenticated, user } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [companyName, setCompanyName] = useState("");
  const [industry, setIndustry] = useState("");
  const [services, setServices] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [tone, setTone] = useState("");
  const [generatedChatbot, setGeneratedChatbot] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }

    setIsGenerating(true);
    try {
      const request: ChatbotRequest = {
        companyName,
        industry,
        services,
        targetAudience,
        tone,
      };

      const response = await ChatbotAPI.generateChatbot(request);
      setGeneratedChatbot(JSON.stringify(response, null, 2));
      
      toast({
        title: "AI Employee Created!",
        description: `Your AI employee "${response.name}" is ready to help your customers.`,
      });
    } catch (error) {
      console.error("Error generating chatbot:", error);
      toast({
        title: "Generation Failed",
        description: "Failed to generate AI employee. Please try again.",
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
              AI Employee Generator
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Create intelligent AI employees that can handle customer inquiries, provide support, and represent your brand
            </p>
            {isAuthenticated && user && (
              <div className="mt-4 text-sm text-muted-foreground">
                Welcome back, {user.name}! Ready to create your AI team member?
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Input Form */}
            <Card>
              <CardHeader>
                <CardTitle>Company Information</CardTitle>
                <CardDescription>
                  Provide details about your company to create a personalized AI employee
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="company">Company Name</Label>
                  <Input
                    id="company"
                    placeholder="e.g., 'TechCorp Solutions'"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="industry">Industry</Label>
                  <Select value={industry} onValueChange={setIndustry}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your industry" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="technology">Technology</SelectItem>
                      <SelectItem value="healthcare">Healthcare</SelectItem>
                      <SelectItem value="finance">Finance</SelectItem>
                      <SelectItem value="retail">Retail</SelectItem>
                      <SelectItem value="education">Education</SelectItem>
                      <SelectItem value="consulting">Consulting</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="services">Services/Products</Label>
                  <Textarea
                    id="services"
                    placeholder="Describe your main services or products..."
                    value={services}
                    onChange={(e) => setServices(e.target.value)}
                    rows={3}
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
                  <Label htmlFor="tone">Communication Tone</Label>
                  <Select value={tone} onValueChange={setTone}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select communication tone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="professional">Professional</SelectItem>
                      <SelectItem value="friendly">Friendly</SelectItem>
                      <SelectItem value="casual">Casual</SelectItem>
                      <SelectItem value="authoritative">Authoritative</SelectItem>
                      <SelectItem value="helpful">Helpful</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button 
                  onClick={handleGenerate} 
                  disabled={!companyName || !industry || isGenerating}
                  className="w-full"
                >
                  {isGenerating ? "Generating AI Employee..." : isAuthenticated ? "Generate AI Employee" : "Sign In to Generate"}
                </Button>
              </CardContent>
            </Card>

            {/* Generated Chatbot */}
            <Card>
              <CardHeader>
                <CardTitle>Your AI Employee</CardTitle>
                <CardDescription>
                  Your personalized AI employee will be generated here
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  className="min-h-[400px] resize-none"
                  placeholder="Generated AI employee configuration will appear here..."
                  value={generatedChatbot}
                  readOnly
                />
                {generatedChatbot && (
                  <div className="mt-4 flex gap-2">
                    <Button variant="outline" size="sm">
                      Test Chatbot
                    </Button>
                    <Button variant="outline" size="sm">
                      Deploy
                    </Button>
                    <Button variant="outline" size="sm">
                      Export Config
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

export default ChatbotLM;
