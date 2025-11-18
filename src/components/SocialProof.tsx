import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, Clock, DollarSign, BarChart, Quote } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";
import wiwyAutomation from "@/assets/wiwy-automation.png";
import tempoAutomation from "@/assets/tempo-automation.png";

const SocialProof = () => {
  const testimonials = [
    {
      image: tempoAutomation,
      alt: "Tempo Digital Client Onboarding Automation",
      company: "Tempo Digital",
      name: "Jason Stevens",
      title: "Owner",
      description: "Make.com automation that streamlined client onboarding from 2 days to 2 minutes",
      quote: "Going from 2 days to 2 minutes for client onboarding was game-changing. This automation freed up our entire team to focus on actual client work instead of administrative tasks. ROI was immediate.",
      metrics: [
        { icon: Clock, value: "2 Days → 2 Minutes", description: "client onboarding time" },
        { icon: TrendingUp, value: "99% Time Saved", description: "on administrative work" },
        { icon: DollarSign, value: "Immediate ROI", description: "from day one" },
        { icon: BarChart, value: "Zero Errors", description: "automated accuracy" }
      ]
    },
    {
      image: wiwyAutomation,
      alt: "WiWy Ltd HTML Article Generator Automation",
      company: "WiWy Ltd",
      name: "Amir Zarandouz",
      title: "Managing Director",
      description: "Full HTML article generator - automated content creation and publishing workflow",
      quote: "The automated article generation system completely transformed our content production. What used to take our team hours now happens in minutes, with consistent quality and formatting every time.",
      metrics: [
        { icon: TrendingUp, value: "85% Faster", description: "content creation and publishing" },
        { icon: Clock, value: "15 Hours Saved", description: "per week on content production" },
        { icon: DollarSign, value: "200x Output", description: "more articles published monthly" },
        { icon: BarChart, value: "100% Consistency", description: "in formatting and quality" }
      ]
    }
  ];

  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-secondary section-separator">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 max-w-7xl">
        <div className="text-center mb-20 fade-in">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-6 tracking-tight">
            Results Our Clients Are Getting
          </h2>
        </div>

        {/* Client Case Studies Carousel */}
        <div className="max-w-6xl mx-auto">
          <Carousel className="w-full">
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index}>
                  <Card>
                    <CardContent className="p-10 lg:p-12">
                      {/* Testimonial Image */}
                      <div className="mb-8">
                        <img 
                          src={testimonial.image} 
                          alt={testimonial.alt}
                          className="w-full rounded-xl shadow-sm"
                        />
                        <p className="text-sm text-muted-foreground mt-4">
                          {testimonial.description}
                        </p>
                      </div>

                      {/* Key Metrics */}
                      <div className="grid md:grid-cols-4 gap-6 mb-10">
                        {testimonial.metrics.map((metric, metricIndex) => {
                          const IconComponent = metric.icon;
                          return (
                            <div key={metricIndex} className="text-center fade-in" style={{ animationDelay: `${metricIndex * 0.1}s` }}>
                              <div className="w-12 h-12 rounded-xl bg-background flex items-center justify-center mx-auto mb-3 icon-glint">
                                <IconComponent className="w-6 h-6 text-foreground" />
                              </div>
                              <div className="font-semibold text-base text-foreground mb-1">
                                {metric.value}
                              </div>
                              <p className="text-xs text-muted-foreground leading-relaxed">
                                {metric.description}
                              </p>
                            </div>
                          );
                        })}
                      </div>

                      {/* Client Quote */}
                      <div className="bg-background rounded-xl p-8 relative">
                        <Quote className="w-8 h-8 text-muted-foreground/30 absolute top-6 left-6" />
                        <blockquote className="text-base md:text-lg text-muted-foreground pl-12 mb-4 leading-relaxed">
                          "{testimonial.quote}"
                        </blockquote>
                        <div className="text-right">
                          <cite className="font-medium text-foreground text-sm">
                            - {testimonial.name}, {testimonial.title} at {testimonial.company}
                          </cite>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-0" />
            <CarouselNext className="right-0" />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;