import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Database, Phone, MessageSquare } from "lucide-react";

const OfferCards = () => {
  const products = [
    {
      icon: Mail,
      title: "Automated Follow-Ups",
      subtitle: "Email, SMS, WhatsApp",
      description: "Persistent, multi-channel follow-ups that automatically engage leads. Perfect for missed payments, unresponsive prospects, or cold leads. Each workflow nurtures prospects over time to maximize conversions.",
      features: ["24/7 engagement", "Multi-channel reach", "Conversion focused"]
    },
    {
      icon: Database,
      title: "Database Reactivation",
      subtitle: "Bulk Outreach Campaigns",
      description: "Re-engage old or inactive leads with bulk outreach that contacts hundreds or thousands of prospects simultaneously. Generate quick revenue from your existing database.",
      features: ["Mass outreach", "Quick revenue", "Proven results"]
    },
    {
      icon: Phone,
      title: "AI Voice Receptionist",
      subtitle: "24/7 Phone Agent",
      description: "An AI-powered phone agent that answers calls, nurtures leads, and books appointments directly into Google Calendar or GoHighLevel. No human staff required.",
      features: ["Never miss a call", "Auto-scheduling", "Lead nurturing"]
    },
    {
      icon: MessageSquare,
      title: "AI Chatbot Assistant",
      subtitle: "Text-Based Support",
      description: "A text-based AI assistant that handles customer communication via chat, collects client details, and manages file uploads and emails. Perfect for onboarding and support.",
      features: ["Instant responses", "Document handling", "Customer onboarding"]
    }
  ];

  return (
    <section id="products" className="py-20 bg-variation-1 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-primary/5 pointer-events-none"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16 max-w-4xl mx-auto animate-fade-in-up">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Our Core Automation Solutions
          </h2>
          <p className="text-xl text-muted-foreground">
            Four powerful AI agents designed to nurture leads and drive conversions
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {products.map((product, index) => {
            const Icon = product.icon;
            return (
              <Card 
                key={index} 
                className="group hover:shadow-2xl hover:shadow-primary/10 hover:scale-[1.02] transition-all duration-300 bg-card/80 backdrop-blur-sm border-primary/20 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader className="pb-4">
                  <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4 group-hover:from-primary/30 group-hover:to-accent/30 transition-all duration-300 shadow-lg icon-glint">
                    <Icon className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                  <CardTitle className="text-2xl text-foreground">{product.title}</CardTitle>
                  <p className="text-sm text-primary font-medium">{product.subtitle}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {product.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.features.map((feature, idx) => (
                      <span 
                        key={idx} 
                        className="text-xs px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 hover:scale-105 transition-all cursor-default"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-12 bg-card/30 backdrop-blur-sm rounded-2xl p-6 max-w-3xl mx-auto border border-primary/20 animate-fade-in">
          <p className="text-lg text-foreground font-medium">
            All automations work 24/7 with minimal oversight once deployed
          </p>
        </div>
      </div>
    </section>
  );
};

export default OfferCards;