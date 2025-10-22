import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Send, Loader2, Bot, Clock, Zap, Users, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Session } from "@supabase/supabase-js";

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  created_at: string;
}

const AIEmployeeChat = () => {
  const { sessionId } = useParams<{ sessionId: string }>();
  const navigate = useNavigate();
  const [session, setSession] = useState<Session | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const initializingRef = useRef(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Realtime subscription for new messages
  useEffect(() => {
    if (!sessionId) return;

    const channel = supabase
      .channel('chat-messages')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'chat_messages',
          filter: `session_id=eq.${sessionId}`,
        },
        (payload) => {
          const newMessage = payload.new as Message;
          // Only add if it's an assistant message (from n8n)
          if (newMessage.role === 'assistant') {
            setMessages(prev => {
              // Remove loading message and add the new one
              const filtered = prev.filter(msg => msg.id !== 'loading');
              // Check if message already exists
              if (filtered.some(msg => msg.id === newMessage.id)) {
                return prev;
              }
              return [...filtered, newMessage];
            });
            setIsSending(false);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [sessionId]);

  // Authentication check
  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate("/ai-employee");
        return;
      }
      setSession(session);
    };

    checkAuth();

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

  // Load chat session and initialize
  useEffect(() => {
    const initializeChat = async () => {
      if (!session?.user || !sessionId || initializingRef.current) return;
      
      initializingRef.current = true;

      try {
        // Fetch chat session
        const { data: chatSession, error: sessionError } = await supabase
          .from("chat_sessions")
          .select("*")
          .eq("id", sessionId)
          .eq("user_id", session.user.id)
          .single();

        if (sessionError) throw sessionError;
        if (!chatSession) {
          toast.error("Chat session not found");
          navigate("/ai-employee/setup");
          return;
        }

        setWebsiteUrl(chatSession.website_url);

        // Fetch existing messages
        const { data: existingMessages, error: messagesError } = await supabase
          .from("chat_messages")
          .select("*")
          .eq("session_id", sessionId)
          .order("created_at", { ascending: true });

        if (messagesError) throw messagesError;

        if (existingMessages && existingMessages.length > 0) {
          setMessages(existingMessages as Message[]);
          setIsLoading(false);
        } else {
          // Send initial message to get introduction
          await sendInitialMessage(chatSession.website_url);
        }
      } catch (error: any) {
        console.error("Error initializing chat:", error);
        toast.error("Failed to load chat session");
        navigate("/ai-employee/setup");
      }
    };

    initializeChat();
  }, [session, sessionId, navigate]);

  const sendInitialMessage = async (websiteUrl: string) => {
    try {
      // Add loading placeholder
      const loadingMessage: Message = {
        id: 'loading',
        role: 'assistant',
        content: '',
        created_at: new Date().toISOString(),
      };
      setMessages([loadingMessage]);

      // Call edge function - response will come via realtime
      const { error } = await supabase.functions.invoke("chat-with-employee", {
        body: {
          message: "Introduce yourself as an employee of the researched company",
          website_url: websiteUrl,
          user_id: session?.user.id,
        },
      });

      if (error) throw error;

      // Message will arrive via realtime subscription from n8n
      // Loading state will be shown until then
    } catch (error: any) {
      console.error("Error sending initial message:", error);
      toast.error(error.message || "Failed to initialize chat");
      setMessages([{
        id: 'error',
        role: 'assistant',
        content: "Sorry, I'm having trouble connecting. Please try again.",
        created_at: new Date().toISOString(),
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isSending) return;

    const userMessage = inputValue.trim();
    setInputValue("");
    setIsSending(true);

    try {
      // Add user message immediately
      const userMessageObj: Message = {
        id: `temp-user-${Date.now()}`,
        role: 'user',
        content: userMessage,
        created_at: new Date().toISOString(),
      };
      setMessages(prev => [...prev, userMessageObj]);

      // Save user message to database
      const { error: userSaveError } = await supabase
        .from("chat_messages")
        .insert({
          session_id: sessionId,
          user_id: session?.user.id,
          role: 'user',
          content: userMessage,
        });

      if (userSaveError) throw userSaveError;

      // Add loading placeholder
      const loadingMessage: Message = {
        id: 'loading',
        role: 'assistant',
        content: '',
        created_at: new Date().toISOString(),
      };
      setMessages(prev => [...prev, loadingMessage]);

      // Call edge function - response will come via realtime
      const { error } = await supabase.functions.invoke("chat-with-employee", {
        body: {
          message: userMessage,
          website_url: websiteUrl,
          user_id: session?.user.id,
        },
      });

      if (error) throw error;

      // Message will arrive via realtime subscription from n8n
      // Loading animation will continue until the message arrives
    } catch (error: any) {
      console.error("Error sending message:", error);
      toast.error(error.message || "Failed to send message");
      
      // Remove loading message on error
      setMessages(prev => prev.filter(msg => msg.id !== 'loading'));
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30">
        <Loader2 className="w-8 h-8 text-foreground animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30 flex flex-col">
      {/* Header */}
      <div className="bg-card border-b border-border p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between gap-8">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate("/ai-employee/setup")}
                className="flex-shrink-0"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div className="p-2 rounded-full bg-foreground">
                <Bot className="w-5 h-5 text-background" />
              </div>
              <div>
                <h1 className="font-semibold text-lg">Your AI Employee</h1>
                <p className="text-sm text-muted-foreground">{websiteUrl}</p>
              </div>
            </div>
            
            {/* Features */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                <span className="text-xs text-muted-foreground">Works 24/7 even outside business hours</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-primary" />
                <span className="text-xs text-muted-foreground">Responds in seconds</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-primary" />
                <span className="text-xs text-muted-foreground">Can handle 20 conversations at once</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="max-w-4xl mx-auto space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <Card
                className={`max-w-[80%] p-4 ${
                  message.role === 'user'
                    ? 'bg-green-100 dark:bg-green-900/20 text-foreground'
                    : message.id === 'loading'
                    ? 'bg-card'
                    : 'bg-card'
                }`}
              >
                {message.id === 'loading' ? (
                  <div className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span className="text-sm text-muted-foreground">Thinking...</span>
                  </div>
                ) : (
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                )}
              </Card>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <div className="bg-card border-t border-border p-4">
        <div className="max-w-4xl mx-auto space-y-3">
          <div className="flex gap-2">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              disabled={isSending}
              className="flex-1"
            />
            <Button
              onClick={handleSendMessage}
              disabled={isSending || !inputValue.trim()}
              size="icon"
            >
              {isSending ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
            </Button>
          </div>

          {/* CTA Button */}
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="w-full" size="lg">
                Hire your 24/7 AI Employee
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle className="text-2xl">Get Started Today</DialogTitle>
                <DialogDescription className="text-base pt-4">
                  We will connect your AI employee up to a phone number, allow it to book appointments straight into your calendar and get it up and running in the same day.
                </DialogDescription>
              </DialogHeader>
              <div className="pt-4">
                <Button 
                  className="w-full" 
                  size="lg"
                  onClick={() => window.open('https://calendly.com/bfyautomation/new-meeting', '_blank')}
                >
                  Book a Call
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
};

export default AIEmployeeChat;
