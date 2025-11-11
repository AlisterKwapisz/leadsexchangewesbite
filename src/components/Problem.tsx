import { Clock, Users, TrendingDown, AlertCircle } from "lucide-react";

const Problem = () => {
  const painPoints = [
    {
      icon: Clock,
      stat: "Missed Opportunities",
      description: "Leads slip through the cracks without consistent follow-up"
    },
    {
      icon: Users,
      stat: "Manual Overload",
      description: "Your team wastes time on repetitive communication tasks"
    },
    {
      icon: TrendingDown,
      stat: "Inactive Database",
      description: "Thousands of old leads sitting idle, generating zero revenue"
    },
    {
      icon: AlertCircle,
      stat: "Lost Calls",
      description: "Potential customers go to competitors when you don't answer"
    }
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/50 to-transparent pointer-events-none"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Don't Let Manual Processes Hold You Back
          </h2>
          <p className="text-xl text-muted-foreground">
            While you're busy with day-to-day operations, leads are slipping away 
            and opportunities are being missed. Automation solves this.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 max-w-7xl mx-auto">
          {painPoints.map((point, index) => {
            const IconComponent = point.icon;
            return (
              <div 
                key={index} 
                className="text-center p-8 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 hover:shadow-xl hover:shadow-destructive/10 hover:scale-105 transition-all duration-300 group animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative w-14 h-14 rounded-xl bg-gradient-to-br from-destructive/20 to-destructive/10 flex items-center justify-center mx-auto mb-4 shadow-lg icon-glint group-hover:scale-110 transition-transform">
                  <IconComponent className="w-7 h-7 text-destructive" />
                  <div className="absolute inset-0 bg-destructive/20 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <div className="font-bold text-lg text-foreground mb-2">
                  {point.stat}
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed group-hover:text-foreground transition-colors">
                  {point.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="text-center bg-card/30 backdrop-blur-sm border border-border/50 rounded-2xl p-8 max-w-4xl mx-auto shadow-lg">
          <p className="text-xl text-foreground font-medium mb-2">
            The Solution?
          </p>
          <p className="text-lg text-muted-foreground">
            AI-powered automation that works around the clock - nurturing leads, 
            reactivating your database, and converting prospects while you focus on growth.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Problem;