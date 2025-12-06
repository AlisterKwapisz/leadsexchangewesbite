import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Users, Clock } from "lucide-react";

const Urgency = () => {
  const benefits = [
    "Free Lead Generation Consultation & Strategy Audit ($2,000 value)",
    "Custom lead generation strategy tailored to your business and target market", 
    "Guaranteed 5–10 qualified conversations per week with weekly campaign optimization",
    "Priority support and ongoing lead quality improvements"
  ];

  return (
    <section className="py-24 lg:py-32 bg-secondary section-separator">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 max-w-7xl">
        <Card className="max-w-5xl mx-auto transition-all duration-500">
          <CardContent className="p-10 lg:p-16">
            <div className="text-center mb-12">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-8 icon-glint shadow-xl">
                <Users className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-4xl md:text-5xl font-semibold text-foreground mb-6 tracking-tight">
                Limited Availability - Only 5 New Clients Per Month
              </h2>
              <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed max-w-3xl mx-auto">
                To ensure exceptional results, we limit our client intake. Each client gets dedicated campaign optimization, custom lead generation strategies, and white-glove service to guarantee consistent qualified conversations.
              </p>
            </div>

            <div className="bg-secondary/50 backdrop-blur-sm rounded-2xl p-8 mb-12 border border-primary/20">
              <div className="flex items-center justify-center gap-4 mb-4">
                <Clock className="w-7 h-7 text-primary" />
                <h3 className="text-2xl md:text-3xl font-semibold text-foreground">
                  3 spots remaining for {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </h3>
              </div>
            </div>

            <div className="mb-10">
              <h4 className="font-semibold text-xl mb-6 text-center text-foreground">
                What You Get When You Act Now:
              </h4>
              <div className="grid md:grid-cols-2 gap-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="icon-glint rounded-full">
                      <CheckCircle className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                    </div>
                    <span className="text-muted-foreground leading-relaxed">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center">
              <Button variant="cta" size="lg" asChild>
                <a href="https://calendly.com/bfyautomation/free-consultation" target="_blank" rel="noopener noreferrer">
                  Claim Your Free Consultation Now
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Urgency;