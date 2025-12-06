import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Target, Calendar, Mail, Bot } from "lucide-react";

const OfferCards = () => {
  const products = [
    {
      icon: Target,
      title: "Qualified Leads",
      subtitle: "5–10 Qualified Conversations Per Week",
      description: "We run targeted ads and deliver qualified leads directly to you. Each lead is pre-qualified, interested, and ready to have a conversation about your services. If a lead doesn't pick up when you call, our automated follow-up sequences continue nurturing them until they're ready to connect.",
      features: ["Pre-qualified leads", "Targeted ads", "5–10 per week", "Follow-ups if no answer"]
    },
    {
      icon: Calendar,
      title: "Booked Meetings",
      subtitle: "AI Agents Handle Booking",
      description: "Leads go through a value-driven funnel that educates and qualifies them before booking. If a lead doesn't show up, our AI agents intercept to rebook them, ensuring no opportunity is lost. This deeper qualification process dramatically increases show-up rates and conversion.",
      features: ["Value-driven funnel", "Deep qualification", "AI rebooking for no-shows", "Higher show-up rates"]
    },
    {
      icon: Mail,
      title: "Follow-Up Automations",
      subtitle: "Increase Show-Up Rates",
      description: "Automated follow-up sequences that nurture leads between booking and meeting. Keep leads engaged and invested, dramatically improving show-up rates.",
      features: ["Multi-channel follow-ups", "Lead nurturing", "Higher conversions"]
    },
    {
      icon: Bot,
      title: "AI Booking Agents",
      subtitle: "Rebook No-Shows Automatically",
      description: "If a lead doesn't show up for their booked meeting, our AI agents automatically intercept to rebook them. They reach out, understand why they missed, and reschedule the appointment - ensuring no qualified lead falls through the cracks. Works 24/7 to recapture missed opportunities.",
      features: ["Auto rebooking", "24/7 availability", "No-show recovery", "Seamless rescheduling"]
    }
  ];

  return (
    <section id="products" className="py-20 relative overflow-hidden section-separator" style={{ background: 'hsl(220 40% 8%)' }}>
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-primary/5 pointer-events-none"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Our Lead Generation Services
          </h2>
          <p className="text-xl text-muted-foreground">
            Two main services: Qualified Leads or Booked Meetings, plus follow-up automations and AI booking agents to maximize your results
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {products.map((product, index) => {
            const Icon = product.icon;
            const isMainService = index < 2; // First two are main services
            return (
              <Card 
                key={index} 
                className={`group transition-all duration-300 ${
                  isMainService 
                    ? "bg-gradient-to-br from-primary/20 via-primary/10 to-accent/20 backdrop-blur-sm border-primary/30 shadow-xl" 
                    : "bg-card/80 backdrop-blur-sm border-border/50"
                }`}
              >
                <CardHeader className="pb-4">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${
                    isMainService 
                      ? "from-primary/30 to-accent/30" 
                      : "from-primary/20 to-accent/20"
                  } flex items-center justify-center mb-4 group-hover:from-primary/40 group-hover:to-accent/40 transition-all duration-300 shadow-lg icon-glint`}>
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-2xl text-foreground">{product.title}</CardTitle>
                  <p className="text-sm text-primary font-medium">{product.subtitle}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {product.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {product.features.map((feature, idx) => (
                      <span 
                        key={idx} 
                        className="text-xs px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors duration-200"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                  {isMainService && (
                    <Button 
                      variant="cta" 
                      size="lg" 
                      className="w-full mt-4" 
                      asChild
                    >
                      <a href="https://calendly.com/bfyautomation/free-consultation" target="_blank" rel="noopener noreferrer">
                        Get Started
                      </a>
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <p className="text-lg text-muted-foreground italic">
            All automations work 24/7 with minimal oversight once deployed
          </p>
        </div>
      </div>
    </section>
  );
};

export default OfferCards;