import { Card, CardContent } from "@/components/ui/card";
import { Quote, TrendingUp, Clock, DollarSign, Heart } from "lucide-react";

const SocialProof = () => {
  const metrics = [
    {
      icon: TrendingUp,
      value: "75% Faster",
      description: "content creation and delivery"
    },
    {
      icon: Clock,
      value: "20 Hours Saved",
      description: "per week on reporting and admin"
    },
    {
      icon: DollarSign,
      value: "3x Output",
      description: "more content produced monthly"
    },
    {
      icon: Heart,
      value: "45 Days",
      description: "to achieve full ROI"
    }
  ];

  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-secondary">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 max-w-7xl">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-6 tracking-tight">
            Results Our Clients Are Getting
          </h2>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Case Study Snapshot */}
          <Card className="mb-8">
            <CardContent className="p-10 lg:p-12">
              <div className="text-center mb-12">
                <h3 className="text-2xl md:text-3xl font-semibold text-foreground mb-4 leading-tight">
                  <span className="text-foreground">SEO Agency Success:</span> From struggling with 10 clients to scaling to 30+ clients in 90 days - without adding a single team member.
                </h3>
              </div>

              {/* Key Metrics */}
              <div className="grid md:grid-cols-4 gap-8 mb-12">
                {metrics.map((metric, index) => {
                  const IconComponent = metric.icon;
                  return (
                    <div key={index} className="text-center">
                      <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center mx-auto mb-4">
                        <IconComponent className="w-7 h-7 text-foreground" />
                      </div>
                      <div className="font-semibold text-xl text-foreground mb-2">
                        {metric.value}
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {metric.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Client Quote */}
              <div className="bg-secondary rounded-2xl p-8 lg:p-10 relative">
                <Quote className="w-10 h-10 text-muted-foreground/30 absolute top-6 left-6" />
                <blockquote className="text-lg md:text-xl text-muted-foreground pl-14 mb-6 leading-relaxed">
                  "I was drowning in client reports and manual content optimization. BFYautomation's AI solutions freed up 20 hours per week, letting me triple my client roster without hiring. Our revenue has doubled, and my team actually has work-life balance now. This changed everything."
                </blockquote>
                <div className="text-right">
                  <cite className="font-medium text-foreground text-base">
                    - Marcus Chen, Founder, Growth Digital SEO
                  </cite>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;