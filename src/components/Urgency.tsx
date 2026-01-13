import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Percent, Tag } from "lucide-react";

const Urgency = () => {
  const benefits = [
    "10 genuine UK remortgage enquiries",
    "Full contact details and enquiry information",
    "Automated follow-up via WhatsApp, SMS, and email", 
    "Organised delivery inside Revenue Infrastructure",
    "Clear quality and returns policy",
    "No subscription or ongoing commitment"
  ];

  return (
    <section id="limited-offer" className="py-16 sm:py-24 lg:py-32 bg-gradient-to-b from-accent/5 to-transparent section-separator">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl">
        <Card className="max-w-5xl mx-auto transition-all duration-500 border-accent/30 shadow-2xl">
          <CardContent className="p-6 sm:p-10 lg:p-16">
            <div className="text-center mb-8 sm:mb-12">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-3xl bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center mx-auto mb-6 sm:mb-8 shadow-xl">
                <Tag className="w-8 h-8 sm:w-10 sm:h-10 text-accent" />
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-foreground mb-4 sm:mb-6 tracking-tight px-2">
                Limited Offer - Pilot Batch
              </h2>
              <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-6 sm:mb-8 leading-relaxed max-w-3xl mx-auto px-2">
                Test Leads Exchange with a one-off pilot batch at half price
              </p>
            </div>

            <div className="bg-gradient-to-br from-accent/10 to-primary/5 rounded-2xl p-6 sm:p-8 mb-8 sm:mb-12 border border-accent/30">
              <div className="text-center">
                <div className="flex items-center justify-center gap-3 sm:gap-4 mb-4">
                  <Percent className="w-6 h-6 sm:w-8 sm:h-8 text-accent flex-shrink-0" />
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
                    50% Off
                  </h3>
                </div>
                <p className="text-base sm:text-lg text-muted-foreground mb-4 sm:mb-6">
                  10 Remortgage Leads
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                  <span className="text-2xl sm:text-3xl font-bold line-through text-muted-foreground/50">
                    £80 + VAT
                  </span>
                  <span className="text-4xl sm:text-5xl font-bold text-accent">
                    £40 + VAT
                  </span>
                </div>
              </div>
            </div>

            <div className="mb-8 sm:mb-10">
              <h4 className="font-semibold text-lg sm:text-xl mb-4 sm:mb-6 text-center text-foreground">
                What's Included:
              </h4>
              <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3 sm:gap-4">
                    <div className="rounded-full">
                      <CheckCircle className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                    </div>
                    <span className="text-sm sm:text-base text-muted-foreground leading-relaxed">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center">
              <Button variant="cta" size="lg" className="text-base sm:text-lg px-8 sm:px-10 py-6 sm:py-7 shadow-xl hover:shadow-2xl w-full sm:w-auto" asChild>
                <a href="https://app.leadsexchange.co.uk" target="_blank" rel="noopener noreferrer">
                  Sign Up Now
                </a>
              </Button>
              <p className="text-xs sm:text-sm text-muted-foreground mt-4 px-4">
                Create your free account to access this offer
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Urgency;