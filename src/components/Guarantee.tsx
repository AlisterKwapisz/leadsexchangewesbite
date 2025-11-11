import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Shield, Sparkles } from "lucide-react";

const Guarantee = () => {
  const guaranteePoints = [
    "Free AI Consultation to map your automation opportunities",
    "Custom workflow automation built for your specific needs",
    "90-day results guarantee - see the time savings or we work for free",
    "Ongoing optimization to ensure continued efficiency gains"
  ];
  
  return (
    <section id="guarantee" className="py-24 lg:py-32 bg-variation-3 relative overflow-hidden">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-primary/5 pointer-events-none"></div>
      
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 max-w-7xl relative">
        <div className="text-center mb-20 animate-fade-in-up">
          <div className="relative w-20 h-20 rounded-3xl bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center mx-auto mb-8 shadow-2xl icon-glint">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-3xl blur-xl"></div>
            <Shield className="w-10 h-10 text-primary relative z-10" />
            <Sparkles className="w-4 h-4 text-blue-300 absolute top-2 right-2 animate-pulse" />
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight">
            Our Iron-Clad Efficiency Guarantee
          </h2>
        </div>

        <Card className="max-w-5xl mx-auto bg-card/70 backdrop-blur-sm border-2 border-primary/20 shadow-2xl hover:shadow-primary/20 transition-all duration-500 animate-fade-in">
          <CardContent className="p-10 lg:p-16">
            <div className="text-center mb-12">
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-foreground mb-6 leading-tight">
                "Save 15+ hours per week per team member within 90 days, or we keep working until you do - at no additional cost."
              </h3>
            </div>

            <div className="grid md:grid-cols-2 gap-12 mb-12">
              <div>
                <h4 className="font-semibold text-xl mb-6 text-foreground flex items-center gap-2">
                  <CheckCircle className="w-6 h-6 text-primary icon-glint" />
                  What This Means:
                </h4>
                <ul className="space-y-5">
                  {guaranteePoints.map((point, index) => (
                    <li 
                      key={index} 
                      className="flex items-start gap-4 animate-fade-in-up group"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="relative">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0 icon-glint group-hover:scale-110 transition-transform" />
                        <div className="absolute inset-0 bg-green-500/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      </div>
                      <span className="text-muted-foreground leading-relaxed group-hover:text-foreground transition-colors">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-gradient-to-br from-primary/10 to-accent/5 rounded-2xl p-8 flex flex-col items-center justify-center gap-6 border border-primary/20 shadow-lg">
                <p className="text-center text-lg text-foreground font-medium">
                  Ready to transform your operations?
                </p>
                <Button 
                  variant="cta" 
                  size="lg" 
                  className="w-full text-lg relative overflow-hidden group" 
                  asChild
                >
                  <a href="https://calendly.com/bfyautomation/free-consultation" target="_blank" rel="noopener noreferrer">
                    <span className="relative z-10">Get Your Free Consultation</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  </a>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Guarantee;