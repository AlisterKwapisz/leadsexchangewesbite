import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import ArticleGenerator from "./pages/ArticleGenerator";
import ArticleGeneratorMain from "./pages/ArticleGeneratorMain";
import ArticleGeneratorProgress from "./pages/ArticleGeneratorProgress";
import ArticleGeneratorResults from "./pages/ArticleGeneratorResults";
import ArticleGeneratorThankYou from "./pages/ArticleGeneratorThankYou";
import AIEmployee from "./pages/AIEmployee";
import AIEmployeeSetup from "./pages/AIEmployeeSetup";
import AIEmployeeChat from "./pages/AIEmployeeChat";
import AIVoiceAgentEntry from "./pages/AIVoiceAgentEntry";
import AIVoiceAgentSetup from "./pages/AIVoiceAgentSetup";
import AIVoiceAgent from "./pages/AIVoiceAgent";
import Banned from "./pages/Banned";
import Auth from "./pages/Auth";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Partners from "./pages/Partners";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          {/* Article Generator Routes */}
          <Route path="/article-generator" element={<ArticleGenerator />} />
          <Route path="/article-generator/main" element={<ArticleGeneratorMain />} />
          <Route path="/article-generator/progress" element={<ArticleGeneratorProgress />} />
          <Route path="/article-generator/results" element={<ArticleGeneratorResults />} />
          <Route path="/article-generator/thank-you" element={<ArticleGeneratorThankYou />} />
          <Route path="/article-generator/banned" element={<Banned />} />
          {/* AI Employee Routes */}
          <Route path="/ai-employee" element={<AIEmployee />} />
          <Route path="/ai-employee/setup" element={<AIEmployeeSetup />} />
          <Route path="/ai-employee/chat/:sessionId" element={<AIEmployeeChat />} />
          <Route path="/ai-employee/banned" element={<Banned />} />
          {/* AI Voice Agent Routes */}
          <Route path="/ai-voice-agent" element={<AIVoiceAgentEntry />} />
          <Route path="/ai-voice-agent/setup" element={<AIVoiceAgentSetup />} />
          <Route path="/ai-voice-agent/:sessionId" element={<AIVoiceAgent />} />
          {/* Blog Routes */}
          <Route path="/auth" element={<Auth />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          {/* Partners Route */}
          <Route path="/partners" element={<Partners />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
