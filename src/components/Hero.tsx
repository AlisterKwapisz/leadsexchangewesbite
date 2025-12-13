import { Button } from "@/components/ui/button";
import { Users, TrendingUp, Bot } from "lucide-react";

const Hero = () => {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden section-separator">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-primary/5 to-transparent pointer-events-none"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-5xl mx-auto">
          {/* Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
            Get 5–10 Qualified Client Conversations Every Week Using AI
          </h1>

          {/* Niches */}
          <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
            For: <span className="text-primary font-semibold">Mortgage brokers</span>,{" "}
            <span className="text-primary font-semibold">Real estate agents</span>,{" "}
            <span className="text-primary font-semibold">Financial advisors</span>,{" "}
            or any business looking to gain more clients.
          </p>

          {/* Value Props */}
          <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
            <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-border/50 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 icon-glint">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div className="font-semibold text-foreground mb-2">5–10 Qualified Conversations</div>
              <div className="text-sm text-muted-foreground">Consistent weekly flow of pre-qualified leads ready to talk</div>
            </div>
            <div
              className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-border/50 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 icon-glint">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <div className="font-semibold text-foreground mb-2">Higher Show-Up Rates</div>
              <div className="text-sm text-muted-foreground">AI-powered follow-ups keep leads engaged and invested</div>
            </div>
            <div
              className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-border/50 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 icon-glint">
                <Bot className="w-6 h-6 text-primary" />
              </div>
              <div className="font-semibold text-foreground mb-2">Zero Manual Work</div>
              <div className="text-sm text-muted-foreground">We handle ads, nurturing, and booking - you just show up</div>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button variant="cta" size="lg" className="text-lg px-8 py-6 shadow-xl transition-all duration-300" asChild>
              <a href="https://calendly.com/bfyautomation/free-consultation" target="_blank" rel="noopener noreferrer">
                Get Your Free Consultation
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-lg px-8 py-6 border-primary/30 hover:bg-primary/10 transition-all duration-300"
              asChild
            >
              <a href="#products">Explore Our Solutions</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
