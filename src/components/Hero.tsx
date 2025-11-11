import { Button } from "@/components/ui/button";
import { Clock, Bot, Zap } from "lucide-react";

const Hero = () => {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-primary/5 to-transparent pointer-events-none"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-5xl mx-auto">
          {/* Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
            AI-Powered Automation That Works{" "}
            <span className="text-primary">24/7</span> for Your Business
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
            BFYautomation builds intelligent automation systems that save time, increase conversions, 
            and scale your operations effortlessly - with minimal oversight.
          </p>

          {/* Value Props */}
          <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
            <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-border/50 hover:shadow-2xl hover:scale-105 transition-all duration-300 group animate-fade-in">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 icon-glint relative">
                <Clock className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
                <div className="absolute inset-0 bg-primary/20 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <div className="font-semibold text-foreground mb-2">Save Time Daily</div>
              <div className="text-sm text-muted-foreground">Automate repetitive tasks and focus on growth</div>
            </div>
            <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-border/50 hover:shadow-2xl hover:scale-105 transition-all duration-300 group animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 icon-glint relative">
                <Zap className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
                <div className="absolute inset-0 bg-primary/20 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <div className="font-semibold text-foreground mb-2">Increase Conversions</div>
              <div className="text-sm text-muted-foreground">Never miss a lead with 24/7 automation</div>
            </div>
            <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-border/50 hover:shadow-2xl hover:scale-105 transition-all duration-300 group animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 icon-glint relative">
                <Bot className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
                <div className="absolute inset-0 bg-primary/20 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <div className="font-semibold text-foreground mb-2">Minimal Oversight</div>
              <div className="text-sm text-muted-foreground">Set it up once, let it run smoothly</div>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button 
              variant="cta" 
              size="lg" 
              className="text-lg px-8 py-6 shadow-xl hover:shadow-2xl transition-all duration-300" 
              asChild
            >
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
              <a href="#products">
                Explore Our Solutions
              </a>
            </Button>
          </div>

          {/* Trust Indicator */}
          <p className="text-muted-foreground text-sm">
            Trusted by businesses to automate lead nurturing and scale operations
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;