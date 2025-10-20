import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
const Hero = () => {
  return <section className="pt-32 pb-24 lg:pt-40 lg:pb-32 relative overflow-hidden bg-background">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 max-w-7xl relative">
        <div className="text-center max-w-5xl mx-auto">
          {/* Headline */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold text-foreground mb-8 leading-tight tracking-tight">
            Save{" "}
            <span className="text-foreground">15+ Hours Per Week</span>{" "}
            with Custom AI Automation
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed font-normal">
            Transform your business operations with AI-powered automation. Focus on strategy and growth while our custom AI solutions handle repetitive tasks, streamline workflows, and scale your output - without hiring.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button variant="cta" size="lg" asChild>
              <a href="https://calendly.com/bfyautomation/free-consultation" target="_blank" rel="noopener noreferrer">
                Get Your Free Consultation
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="#how-it-works">
                See How It Works
              </a>
            </Button>
          </div>

          {/* Value Props */}
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center py-6">
              <div className="text-2xl mb-3">✓</div>
              <div className="font-medium text-foreground mb-2">Free AI Consultation</div>
              <div className="text-sm text-muted-foreground">Discover your automation potential</div>
            </div>
            <div className="text-center py-6">
              <div className="text-2xl mb-3">✓</div>
              <div className="font-medium text-foreground mb-2">No Extra Headcount</div>
              <div className="text-sm text-muted-foreground">Your current team, supercharged</div>
            </div>
            <div className="text-center py-6">
              <div className="text-2xl mb-3">✓</div>
              <div className="font-medium text-foreground mb-2">15+ Hours Saved</div>
              <div className="text-sm text-muted-foreground">Guaranteed efficiency gains</div>
            </div>
          </div>

        </div>
      </div>
    </section>;
};
export default Hero;