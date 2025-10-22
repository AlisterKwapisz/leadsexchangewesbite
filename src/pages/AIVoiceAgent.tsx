import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Mic, MicOff } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Session } from "@supabase/supabase-js";

const AIVoiceAgent = () => {
  const navigate = useNavigate();
  const { sessionId } = useParams();
  const [session, setSession] = useState<Session | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [websiteUrl, setWebsiteUrl] = useState("");

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (!session) {
        navigate("/ai-employee");
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (!session) {
        navigate("/ai-employee");
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  useEffect(() => {
    const fetchSessionData = async () => {
      if (!sessionId) return;

      const { data: sessionData, error } = await supabase
        .from("chat_sessions")
        .select("website_url")
        .eq("id", sessionId)
        .single();

      if (error) {
        console.error("Error fetching session:", error);
        toast.error("Failed to load voice agent session");
        navigate("/ai-employee/setup");
        return;
      }

      setWebsiteUrl(sessionData.website_url);
    };

    fetchSessionData();
  }, [sessionId, navigate]);

  const toggleListening = () => {
    if (isListening) {
      setIsListening(false);
      toast.info("Stopped listening");
    } else {
      setIsListening(true);
      setIsSpeaking(false);
      toast.success("Listening... Speak now");
      
      // Simulate AI processing and response
      setTimeout(() => {
        setIsListening(false);
        setIsSpeaking(true);
        toast.info("AI is speaking...");
        
        // Simulate end of speech
        setTimeout(() => {
          setIsSpeaking(false);
        }, 3000);
      }, 2000);
    }
  };

  const SoundWave = () => {
    const bars = 20;
    return (
      <div className="flex items-center justify-center gap-1 h-32">
        {Array.from({ length: bars }).map((_, i) => (
          <div
            key={i}
            className={`w-2 rounded-full bg-foreground transition-all duration-200 ${
              isSpeaking
                ? "animate-pulse"
                : isListening
                ? "animate-bounce"
                : ""
            }`}
            style={{
              height: isSpeaking || isListening
                ? `${Math.random() * 80 + 20}px`
                : "20px",
              animationDelay: `${i * 0.05}s`,
              animationDuration: isSpeaking ? "0.8s" : "0.6s",
            }}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b border-border">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/ai-employee/setup")}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div className="text-sm text-muted-foreground">
            Voice Agent for: {websiteUrl}
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-2xl space-y-12">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-semibold text-foreground">
              AI Voice Agent
            </h1>
            <p className="text-muted-foreground text-lg">
              {isListening
                ? "Listening to your question..."
                : isSpeaking
                ? "Speaking..."
                : "Click the microphone to start talking"}
            </p>
          </div>

          <div className="bg-muted/30 rounded-2xl p-12 flex items-center justify-center">
            <SoundWave />
          </div>

          <div className="flex justify-center">
            <Button
              size="lg"
              onClick={toggleListening}
              className={`h-20 w-20 rounded-full ${
                isListening ? "bg-destructive hover:bg-destructive/90" : ""
              }`}
            >
              {isListening ? (
                <MicOff className="w-8 h-8" />
              ) : (
                <Mic className="w-8 h-8" />
              )}
            </Button>
          </div>

          <div className="space-y-4 p-6 rounded-lg bg-muted/50">
            <h3 className="font-medium">This AI Voice Agent can:</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start">
                <span className="mr-2">✓</span>
                <span>Answer questions about your business in natural language</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">✓</span>
                <span>Provide instant spoken responses based on your website</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">✓</span>
                <span>Handle customer inquiries 24/7 without human intervention</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">✓</span>
                <span>Scale to unlimited concurrent conversations</span>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AIVoiceAgent;
