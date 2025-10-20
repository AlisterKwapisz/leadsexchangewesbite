import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, Clock, DollarSign, BarChart, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import wiwyAutomation from "@/assets/wiwy-automation.png";
import tempoAutomation from "@/assets/tempo-automation.png";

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

  const testimonials = [
    {
      name: "Amir Zarandouz",
      title: "Managing Director at WiWy Ltd",
      image: wiwyAutomation,
      imageAlt: "WiWy Ltd HTML Article Generator Automation",
      description: "Full HTML article generator - automated content creation and publishing workflow",
      quote: "The automated article generation system completely transformed our content production. What used to take our team hours now happens in minutes, with consistent quality and formatting every time.",
      metrics: [
        { icon: Clock, value: "85% Faster", description: "content creation speed" },
        { icon: TrendingUp, value: "10x Output", description: "more articles published monthly" },
        { icon: DollarSign, value: "60% Cost Savings", description: "on content production" },
        { icon: BarChart, value: "100% Consistency", description: "in formatting and quality" }
      ]
    },
    {
      name: "Jason Stevens",
      title: "Tempo Digital",
      image: tempoAutomation,
      imageAlt: "Tempo Digital Client Onboarding Automation",
      description: "Make.com automation that streamlined client onboarding from 2 days to 2 minutes",
      quote: "Going from 2 days to 2 minutes for client onboarding was game-changing. This automation freed up our entire team to focus on actual client work instead of administrative tasks. ROI was immediate.",
      metrics: [
        { icon: Clock, value: "99% Time Saved", description: "2 days to 2 minutes" },
        { icon: TrendingUp, value: "5x Capacity", description: "more clients handled" },
        { icon: DollarSign, value: "Immediate ROI", description: "payback in first week" },
        { icon: BarChart, value: "Zero Errors", description: "automated accuracy" }
      ]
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

        {/* Results Our Clients Are Getting */}
        <div className="mt-20">
          <h3 className="text-3xl md:text-4xl font-semibold text-center text-foreground mb-12">
            Results Our Clients Are Getting
          </h3>
          
          <div className="max-w-6xl mx-auto relative">
            <Carousel className="w-full">
              <CarouselContent>
                {testimonials.map((testimonial, index) => (
                  <CarouselItem key={index}>
                    <Card>
                      <CardContent className="p-10 lg:p-12">
                        {/* Metrics */}
                        <div className="grid md:grid-cols-4 gap-8 mb-12">
                          {testimonial.metrics.map((metric, idx) => {
                            const IconComponent = metric.icon;
                            return (
                              <div key={idx} className="text-center">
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

                        {/* Automation Screenshot */}
                        <img 
                          src={testimonial.image} 
                          alt={testimonial.imageAlt} 
                          className="w-full rounded-xl mb-6 shadow-sm"
                        />
                        <p className="text-sm text-muted-foreground mb-8 text-center">
                          {testimonial.description}
                        </p>

                        {/* Testimonial Quote */}
                        <div className="bg-secondary rounded-2xl p-8 lg:p-10 relative">
                          <Quote className="w-10 h-10 text-muted-foreground/30 absolute top-6 left-6" />
                          <blockquote className="text-lg md:text-xl text-muted-foreground pl-14 mb-6 leading-relaxed">
                            {testimonial.quote}
                          </blockquote>
                          <div className="text-right">
                            <cite className="font-medium text-foreground text-base">
                              - {testimonial.name}, {testimonial.title}
                            </cite>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-4" />
              <CarouselNext className="right-4" />
            </Carousel>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Results;