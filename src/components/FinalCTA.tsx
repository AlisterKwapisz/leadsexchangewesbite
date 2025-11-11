import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FileSearch, Rocket } from "lucide-react";

const FinalCTA = () => {
  return (
    <section className="py-24 lg:py-32 bg-background section-separator">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 max-w-7xl">
        <div className="text-center mb-20 fade-in">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-6 tracking-tight">
            Ready to Transform Your Business with AI Automation?
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Stop letting manual tasks slow down your team. Start your risk-free consultation today.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
          {/* Option 1: Free Audit */}
          <Card className="border-border fade-in hover:shadow-2xl hover:scale-105 transition-all duration-300" style={{ animationDelay: '0.1s' }}>
            <CardContent className="p-10 text-center">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-8 icon-glint shadow-xl">
                <FileSearch className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">Option 1: Free AI Consultation</h3>
              <p className="text-muted-foreground mb-8 leading-relaxed">Discover exactly how much time and money you could save with AI automation</p>
              <Button variant="outline" size="lg" className="w-full" asChild>
                <a href="https://calendly.com/bfyautomation/free-consultation" target="_blank" rel="noopener noreferrer">
                  Get Your Free Consultation
                </a>
              </Button>
            </CardContent>
          </Card>

          {/* Option 2: Direct Pilot */}
          <Card className="border-border bg-secondary/50 backdrop-blur-sm fade-in hover:shadow-2xl hover:scale-105 transition-all duration-300" style={{ animationDelay: '0.2s' }}>
            <CardContent className="p-10 text-center">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-8 icon-glint shadow-xl">
                <Rocket className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">
                Option 2: Direct Implementation
              </h3>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Skip straight to results with our 90-day efficiency guarantee
              </p>
              <Button variant="cta" size="lg" className="w-full" asChild>
                <a href="https://calendly.com/bfyautomation/new-meeting" target="_blank" rel="noopener noreferrer">
                  Start Your Risk-Free Implementation
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Final Trust Signal */}
        <div className="text-center fade-in" style={{ animationDelay: '0.3s' }}>
          <p className="text-muted-foreground text-lg">
            Join 50+ businesses already using AI to scale operations
          </p>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;