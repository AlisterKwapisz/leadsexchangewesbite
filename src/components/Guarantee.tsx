import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Shield } from "lucide-react";

const Guarantee = () => {
  const guaranteePoints = [
    "Free AI Consultation to map your automation opportunities",
    "Custom workflow automation built for your specific needs",
    "90-day results guarantee - see the time savings or we work for free",
    "Ongoing optimization to ensure continued efficiency gains"
  ];

  return (
    <section id="guarantee" className="py-24 lg:py-32 relative overflow-hidden section-separator" style={{ background: 'hsl(220 45% 6%)' }}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none"></div>
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 max-w-7xl relative">
        <div className="text-center mb-20 fade-in">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-8 shadow-xl icon-glint">
            <Shield className="w-10 h-10 text-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-6 tracking-tight">
            Our Iron-Clad Efficiency Guarantee
          </h2>
        </div>

        <Card className="max-w-5xl mx-auto bg-card/80 backdrop-blur-sm border-border/50 shadow-2xl hover:shadow-primary/10 transition-all duration-500">
          <CardContent className="p-10 lg:p-16">
            <div className="text-center mb-12">
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-foreground mb-6 leading-tight">
                "Save 15+ hours per week per team member within 90 days, or we keep working until you do - at no additional cost."
              </h3>
            </div>

            <div className="grid md:grid-cols-2 gap-12 mb-12">
              <div>
                <h4 className="font-semibold text-lg mb-6 text-foreground">What This Means:</h4>
                <ul className="space-y-4">
                  {guaranteePoints.map((point, index) => (
                    <li key={index} className="flex items-start gap-4 fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                      <div className="icon-glint rounded-full">
                        <CheckCircle className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                      </div>
                      <span className="text-muted-foreground leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-gradient-to-br from-secondary/50 to-secondary/80 backdrop-blur-sm rounded-2xl p-8 flex items-center justify-center border border-primary/20 shadow-lg">
                <Button variant="cta" size="lg" className="w-full" asChild>
                  <a href="https://calendly.com/bfyautomation/free-consultation" target="_blank" rel="noopener noreferrer">
                    Get Your Free Consultation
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