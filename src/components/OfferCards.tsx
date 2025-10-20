import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, MessageCircle, UserCheck } from "lucide-react";

const OfferCards = () => {
  const steps = [
    {
      number: "01",
      icon: Search,
      title: "Discovery & Process Mapping",
      description: "We analyze your workflows to identify automation opportunities and map your processes. This starts with your Free AI Consultation where we uncover time-saving potential specific to your business."
    },
    {
      number: "02",
      icon: MessageCircle,
      title: "Custom AI Development", 
      description: "We build AI agents tailored to your specific processes and integrate them seamlessly into your existing workflows. Every solution is custom-built to solve your unique challenges."
    },
    {
      number: "03",
      icon: UserCheck,
      title: "Deploy & Optimize",
      description: "Launch your automation and start seeing results immediately. We continuously monitor, refine, and optimize based on real performance data to maximize your efficiency gains."
    }
  ];

  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-secondary">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 max-w-7xl">
        <div className="text-center mb-20 max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-6 tracking-tight">
            Our AI-Powered Automation Process
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
            We build custom AI solutions that save time and scale your operations
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card key={index} className="text-center group relative">
                <CardHeader className="pb-6 pt-10">
                  <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                    <div className="w-10 h-10 bg-foreground rounded-full flex items-center justify-center text-background text-sm font-semibold shadow-sm">
                      {step.number}
                    </div>
                  </div>
                  <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center mx-auto mb-6 mt-2">
                    <Icon className="w-8 h-8 text-foreground" />
                  </div>
                  <CardTitle className="text-xl font-semibold">{step.title}</CardTitle>
                </CardHeader>
                <CardContent className="pb-10">
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OfferCards;