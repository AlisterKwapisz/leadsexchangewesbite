import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Users, TrendingUp, DollarSign, Handshake } from "lucide-react";

const Partners = () => {
  const benefits = [
    {
      icon: DollarSign,
      title: "50% Revenue Share",
      description: "Earn 50% of all revenue, including recurring payments",
    },
    {
      icon: Handshake,
      title: "We Handle the Tech",
      description: "Focus on what you do best - building relationships and closing deals",
    },
    {
      icon: TrendingUp,
      title: "Passive Income",
      description: "Earn recurring revenue from every client you bring",
    },
    {
      icon: Users,
      title: "Full Support",
      description: "We provide all the technical expertise and implementation",
    },
  ];

  const targetAudience = [
    "Closers with proven sales experience",
    "Appointment setters who understand business needs",
    "Sales professionals looking for high-ticket offerings",
    "Anyone wanting to sell AI without learning complex tech",
    "Business consultants with established networks",
    "Marketing professionals with B2B connections",
  ];

  const testimonials = [
    {
      name: "Marcus Chen",
      role: "Sales Consultant",
      revenue: "$47K",
      timeframe: "First 3 Months",
      quote: "I've been in sales for 15 years, but this is the easiest money I've ever made. I just connect businesses that need automation with BFY, and they handle everything else.",
      image: "/lovable-uploads/48ba36b1-58c4-4c88-8dc8-c19af16e1b76.png",
    },
    {
      name: "Sarah Martinez",
      role: "Business Development",
      revenue: "$63K",
      timeframe: "Last 6 Months",
      quote: "The recurring revenue model is game-changing. I made three deals in my first month, and I'm still earning from those clients today.",
      image: "/lovable-uploads/53fc8917-6c1d-4a13-b9ed-7f141b153ae0.png",
    },
    {
      name: "David Thompson",
      role: "Former Appointment Setter",
      revenue: "$92K",
      timeframe: "First Year",
      quote: "I used to set appointments for other people. Now I'm the one closing deals and keeping 50% of everything. Best career move I ever made.",
      image: "/lovable-uploads/ad2ca16f-2680-49eb-a997-28f1be8c0ef7.png",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 px-6 sm:px-8 lg:px-12">
          <div className="container mx-auto max-w-7xl">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-6">
                We handle the tech,<br />you handle the talk.
              </h1>
              <p className="text-xl text-muted-foreground mb-4">
                For every client you bring us, we give you 50% of all revenue generated—not only on the first payment but any recurring revenue that follows.
              </p>
              <p className="text-2xl font-semibold text-foreground mb-12">
                Sound fair?
              </p>
              <Button variant="cta" size="lg" asChild>
                <a href="https://calendly.com/bfyautomation/become-a-partner" target="_blank" rel="noopener noreferrer">
                  Become a Partner
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Benefits Grid */}
        <section className="py-20 px-6 sm:px-8 lg:px-12 bg-surface">
          <div className="container mx-auto max-w-7xl">
            <h2 className="text-4xl font-bold text-foreground text-center mb-16">
              Why Partner With Us?
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <Card key={index} className="border-border">
                    <CardContent className="p-8 text-center">
                      <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                        <Icon className="w-8 h-8 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground mb-3">
                        {benefit.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {benefit.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Target Audience */}
        <section className="py-20 px-6 sm:px-8 lg:px-12">
          <div className="container mx-auto max-w-5xl">
            <h2 className="text-4xl font-bold text-foreground text-center mb-6">
              This Program Is Designed For
            </h2>
            <p className="text-xl text-muted-foreground text-center mb-12">
              You don't need to be a tech expert. If you can talk to business owners and understand their pain points, you're qualified.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {targetAudience.map((audience, index) => (
                <div key={index} className="flex items-start gap-4 p-6 bg-surface rounded-xl">
                  <div className="w-6 h-6 bg-success rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="w-4 h-4 text-success-foreground" />
                  </div>
                  <p className="text-lg text-foreground font-medium">{audience}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-12">
              <Button variant="cta" size="lg" asChild>
                <a href="https://calendly.com/bfyautomation/become-a-partner" target="_blank" rel="noopener noreferrer">
                  Schedule Partnership Call
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 px-6 sm:px-8 lg:px-12 bg-surface">
          <div className="container mx-auto max-w-7xl">
            <h2 className="text-4xl font-bold text-foreground text-center mb-4">
              Results From Our Partners
            </h2>
            <p className="text-xl text-muted-foreground text-center mb-16">
              Real people, real revenue, real results
            </p>
            <div className="grid lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="border-border">
                  <CardContent className="p-8">
                    <div className="flex items-center gap-4 mb-6">
                      <img 
                        src={testimonial.image} 
                        alt={testimonial.name}
                        className="w-16 h-16 rounded-full object-cover"
                      />
                      <div>
                        <h3 className="font-semibold text-foreground">{testimonial.name}</h3>
                        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      </div>
                    </div>
                    <div className="bg-success/10 rounded-xl p-4 mb-6">
                      <div className="text-3xl font-bold text-success mb-1">{testimonial.revenue}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.timeframe}</div>
                    </div>
                    <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 px-6 sm:px-8 lg:px-12">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
              Ready to Start Earning?
            </h2>
            <p className="text-xl text-muted-foreground mb-12">
              Book a partnership call and we'll show you exactly how our partners are closing deals and earning recurring revenue without touching a single line of code.
            </p>
            <Button variant="cta" size="lg" asChild>
              <a href="https://calendly.com/bfyautomation/become-a-partner" target="_blank" rel="noopener noreferrer">
                Book Your Partnership Call
              </a>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Partners;
