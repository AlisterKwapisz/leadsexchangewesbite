import { TrendingUp, Target, Repeat, Scale } from "lucide-react";

const Results = () => {
  const businessBenefits = [
    {
      icon: TrendingUp,
      title: "Higher Conversion Rates",
      description: "Persistent follow-ups convert more leads into paying customers"
    },
    {
      icon: Target,
      title: "Never Miss a Lead",
      description: "24/7 automation ensures every prospect gets attention"
    },
    {
      icon: Repeat,
      title: "Revive Inactive Leads",
      description: "Generate revenue from your existing database instantly"
    },
    {
      icon: Scale,
      title: "Effortless Scaling",
      description: "Grow your business without proportionally growing your team"
    }
  ];

  return (
    <section id="benefits" className="py-20 relative overflow-hidden section-separator" style={{ background: 'hsl(220 43% 7%)' }}>
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-primary/5 pointer-events-none"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16 max-w-4xl mx-auto fade-in">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            What You Get With BFYautomation
          </h2>
          <p className="text-xl text-muted-foreground">
            Real results that transform how your business operates
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {businessBenefits.map((result, index) => {
            const IconComponent = result.icon;
            return (
              <div 
                key={index} 
                className="text-center p-8 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 hover:shadow-2xl hover:scale-105 transition-all duration-300 group fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-6 group-hover:from-primary/30 group-hover:to-accent/30 transition-all duration-300 shadow-lg icon-glint">
                  <IconComponent className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-xl font-semibold text-foreground mb-3">
                  {result.title}
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  {result.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-16 max-w-3xl mx-auto bg-card/30 backdrop-blur-sm border border-border/50 rounded-2xl p-8 shadow-lg hover:shadow-primary/10 transition-all duration-500 fade-in" style={{ animationDelay: '0.4s' }}>
          <p className="text-2xl text-foreground font-semibold mb-3">
            All automations work 24/7 once deployed
          </p>
          <p className="text-lg text-muted-foreground">
            While you sleep, your AI agents are nurturing leads, booking appointments, 
            and converting prospects into customers.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Results;