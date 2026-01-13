import { Button } from "@/components/ui/button";
import { Users, MessageSquare, Clock } from "lucide-react";

const Hero = () => {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden section-separator">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-5xl mx-auto">
          {/* Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
            Add Mortgage Enquiries Without Adding Admin
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
            Self-service platform for mortgage brokers. Buy batches of genuine UK leads with built-in follow-up and organisation.
          </p>

          {/* Value Props */}
          <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
            <div className="bg-card rounded-2xl p-6 shadow-lg border border-border transition-all duration-300 hover:shadow-xl">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div className="font-semibold text-foreground mb-2">Genuine UK Enquiries</div>
              <div className="text-sm text-muted-foreground">Real mortgage enquiries from people actively exploring options</div>
            </div>
            <div className="bg-card rounded-2xl p-6 shadow-lg border border-border transition-all duration-300 hover:shadow-xl">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-6 h-6 text-primary" />
              </div>
              <div className="font-semibold text-foreground mb-2">Automated Follow-Up</div>
              <div className="text-sm text-muted-foreground">WhatsApp, SMS, and email sequences handle the chasing</div>
            </div>
            <div className="bg-card rounded-2xl p-6 shadow-lg border border-border transition-all duration-300 hover:shadow-xl">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div className="font-semibold text-foreground mb-2">No Long-Term Commitment</div>
              <div className="text-sm text-muted-foreground">One-off batches. No subscriptions or forced volume</div>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button variant="cta" size="lg" className="text-lg px-8 py-6 shadow-xl transition-all duration-300 hover:shadow-2xl" asChild>
              <a href="https://app.leadsexchange.co.uk" target="_blank" rel="noopener noreferrer">
                Sign Up Now
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-lg px-8 py-6 border-primary/30 hover:bg-primary/5 transition-all duration-300"
              asChild
            >
              <a href="#limited-offer">View Limited Offer</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
