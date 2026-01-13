import { ArrowRight, Megaphone, Bot, Phone } from "lucide-react";

const ProcessDiagram = () => {
  const steps = [
    {
      icon: Megaphone,
      title: "Run Ads",
      description: "We run targeted ads to capture qualified leads",
      color: "from-primary/20 to-primary/30"
    },
    {
      icon: Bot,
      title: "Automations Follow Up",
      description: "AI automations nurture leads until they're ready",
      color: "from-primary/20 to-primary/30"
    },
    {
      icon: Phone,
      title: "Owner Calls",
      description: "You call leads who are invested, warmed up, and interested",
      color: "from-primary/20 to-primary/30"
    }
  ];

  return (
    <section className="py-20 relative overflow-hidden section-separator bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-xl text-muted-foreground">
            Simple, automated process from enquiry to conversation
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Desktop View */}
          <div className="hidden md:flex items-start">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div key={index} className="flex items-start flex-1">
                  <div className="flex-1 flex flex-col items-center px-2">
                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-4 shadow-lg icon-glint transition-all duration-300 hover:scale-110`}>
                      <IconComponent className="w-10 h-10 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2 text-center">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground text-center leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="flex items-center justify-center px-2 mt-10">
                      <ArrowRight className="w-6 h-6 text-primary/50 flex-shrink-0" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Mobile View */}
          <div className="md:hidden space-y-6">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div key={index} className="flex items-start gap-4">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center flex-shrink-0 shadow-lg icon-glint`}>
                    <IconComponent className="w-8 h-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                  {index < steps.length - 1 && (
                    <ArrowRight className="w-5 h-5 text-primary/50 rotate-90 flex-shrink-0 mt-2" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessDiagram;

