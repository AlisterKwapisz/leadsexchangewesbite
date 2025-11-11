import { Sparkles, Shield, Zap } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 relative overflow-hidden section-separator" style={{ background: 'hsl(220 42% 9%)' }}>
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5 pointer-events-none"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              Who We Are
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              BFYautomation builds AI-powered automation systems that help businesses save time, 
              increase conversions, and scale operations effortlessly.
            </p>
          </div>

          <div className="bg-card/50 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-border/50 shadow-2xl mb-12 hover:shadow-primary/10 transition-all duration-500 fade-in" style={{ animationDelay: '0.1s' }}>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Our automations work for you <span className="text-primary font-semibold">24/7</span>, 
              with minimal oversight once deployed - so your business can run smoother and grow faster.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We specialize in <span className="text-primary font-semibold">lead nurturing and conversion</span> through 
              intelligent automation systems that never sleep, never take breaks, and consistently deliver results.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-6 shadow-lg icon-glint">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">AI-Powered</h3>
              <p className="text-muted-foreground leading-relaxed">
                Cutting-edge AI technology that learns and adapts to your business needs
              </p>
            </div>

            <div className="text-center p-6 fade-in" style={{ animationDelay: '0.3s' }}>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-6 shadow-lg icon-glint">
                <Zap className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Always On</h3>
              <p className="text-muted-foreground leading-relaxed">
                Your automation systems work around the clock, every day of the year
              </p>
            </div>

            <div className="text-center p-6 fade-in" style={{ animationDelay: '0.4s' }}>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-6 shadow-lg icon-glint">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Reliable</h3>
              <p className="text-muted-foreground leading-relaxed">
                Minimal oversight required - set it up once and let it run smoothly
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

