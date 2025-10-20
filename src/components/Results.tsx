import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, Clock, DollarSign, BarChart } from "lucide-react";

const Results = () => {
  const businessBenefits = [
    {
      icon: TrendingUp,
      title: "40-60% increase in output",
      description: "with your current team size"
    },
    {
      icon: Clock,
      title: "15+ hours saved per person per week",
      description: "freed up for strategic work"
    },
    {
      icon: DollarSign,
      title: "Higher revenue per employee",
      description: "without hiring costs"
    },
    {
      icon: BarChart,
      title: "Consistent, predictable workflows",
      description: "you can count on month after month"
    }
  ];

  return (
    <section id="benefits" className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 max-w-7xl">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-6 tracking-tight">
            What Changes When You Partner With Us
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
            Transformative results for your business and your team
          </p>
        </div>

        {/* Business Benefits */}
        <div className="mb-16">
          <h3 className="text-3xl md:text-4xl font-semibold text-center text-foreground mb-12">
            For Your Business:
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {businessBenefits.map((result, index) => {
              const IconComponent = result.icon;
              return (
                <Card key={index} className="text-center group">
                  <CardContent className="pt-10 pb-8">
                    <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center mx-auto mb-6">
                      <IconComponent className="w-7 h-7 text-foreground" />
                    </div>
                    <h4 className="text-lg font-semibold text-foreground mb-3">
                      {result.title}
                    </h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {result.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Results;