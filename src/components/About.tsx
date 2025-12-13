import { Sparkles, Shield, Zap, TrendingUp, Target, Repeat, Scale } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 relative overflow-hidden section-separator" style={{ background: 'hsl(220 42% 9%)' }}>
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5 pointer-events-none"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              Who We Are
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              NewLeadsFast builds AI-powered lead generation systems that help businesses get consistent qualified conversations, 
              increase conversions, and scale operations effortlessly.
            </p>
          </div>

          <div className="bg-card/50 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-border/50 shadow-2xl mb-12 transition-all duration-500">
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Our automations work for you <span className="text-primary font-semibold">24/7</span>, 
              with minimal oversight once deployed - so your business can run smoother and grow faster.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We specialize in <span className="text-primary font-semibold">lead nurturing and conversion</span> through 
              intelligent automation systems that never sleep, never take breaks, and consistently deliver results.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-6 shadow-lg icon-glint">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">AI-Powered</h3>
              <p className="text-muted-foreground leading-relaxed">
                Cutting-edge AI technology that learns and adapts to your business needs
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-6 shadow-lg icon-glint">
                <Zap className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Always On</h3>
              <p className="text-muted-foreground leading-relaxed">
                Your automation systems work around the clock, every day of the year
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-6 shadow-lg icon-glint">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Reliable</h3>
              <p className="text-muted-foreground leading-relaxed">
                Minimal oversight required - set it up once and let it run smoothly
              </p>
            </div>
          </div>

          {/* What You Get With NewLeadsFast */}
          <div className="text-center mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              What You Get With NewLeadsFast
            </h2>
            <p className="text-xl text-muted-foreground">
              Real results that transform how your business operates
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto mb-12">
            {[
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
            ].map((result, index) => {
              const IconComponent = result.icon;
              return (
                <div 
                  key={index} 
                  className="text-center p-8 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 transition-all duration-300 group"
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

          <div className="text-center max-w-3xl mx-auto bg-card/30 backdrop-blur-sm border border-border/50 rounded-2xl p-8 shadow-lg transition-all duration-500">
            <p className="text-2xl text-foreground font-semibold mb-3">
              All automations work 24/7 once deployed
            </p>
            <p className="text-lg text-muted-foreground">
              While you sleep, your AI agents are nurturing leads, booking appointments, 
              and converting prospects into customers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

