import { Clock, MessageSquare, TrendingDown, DollarSign } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Problem = () => {
  const painPoints = [
    {
      icon: Clock,
      stat: "15+ hours/week",
      description: "wasted on repetitive data entry and reporting"
    },
    {
      icon: MessageSquare,
      stat: "Endless back-and-forth",
      description: "coordinating manual workflows"
    },
    {
      icon: TrendingDown,
      stat: "Inconsistent results",
      description: "processes depend on individuals"
    },
    {
      icon: DollarSign,
      stat: "Revenue lost",
      description: "while competitors move faster with automation"
    }
  ];

  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 max-w-7xl">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-8 tracking-tight">
            Your Team Is Drowning in Manual, Repetitive Tasks
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto mb-12 leading-relaxed">
            <strong className="text-foreground font-medium">The reality:</strong> Your best people spend 60% of their time on tasks that could be automated, instead of focusing on strategy and client relationships.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {painPoints.map((point, index) => {
            const IconComponent = point.icon;
            return (
              <Card key={index} className="text-center p-8">
                <CardContent className="pt-6">
                  <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center mx-auto mb-6">
                    <IconComponent className="w-7 h-7 text-destructive" />
                  </div>
                  <div className="font-semibold text-lg text-foreground mb-3">
                    {point.stat}
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {point.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center">
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            "What if your team could focus 100% on high-value work while AI handles the repetitive tasks?"
          </p>
        </div>
      </div>
    </section>
  );
};

export default Problem;