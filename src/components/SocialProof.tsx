import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, Calendar, DollarSign, Users, Quote } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";

const SocialProof = () => {
  const testimonials = [
    {
      company: "Premier Mortgage Solutions",
      name: "Sarah Mitchell",
      title: "Senior Mortgage Broker",
      description: "Lead generation and booking automation for mortgage brokers",
      quote: "BFYautomation has completely transformed my business. I'm now getting 8-10 qualified conversations every single week. The leads are pre-warmed, interested, and ready to talk. My conversion rate has tripled, and I've closed $2.3M in new loans this quarter alone.",
      metrics: [
        { icon: Users, value: "8-10 Conversations", description: "per week consistently" },
        { icon: Calendar, value: "75% Show-Up Rate", description: "on booked meetings" },
        { icon: DollarSign, value: "$2.3M Closed", description: "in new loans this quarter" },
        { icon: TrendingUp, value: "3x Conversion", description: "rate improvement" }
      ]
    },
    {
      company: "Elite Realty Group",
      name: "Michael Chen",
      title: "Real Estate Agent",
      description: "Qualified leads and AI booking system for real estate",
      quote: "Before BFYautomation, I was spending thousands on ads with no results. Now I'm getting 6-8 qualified buyer conversations every week. The AI booking system handles everything, and the follow-up automations keep leads engaged. I've closed 12 deals in the last 2 months.",
      metrics: [
        { icon: Users, value: "6-8 Conversations", description: "per week with buyers" },
        { icon: Calendar, value: "80% Show-Up Rate", description: "on scheduled showings" },
        { icon: DollarSign, value: "12 Deals Closed", description: "in last 2 months" },
        { icon: TrendingUp, value: "4x ROI", description: "on ad spend" }
      ]
    },
    {
      company: "Wealth Management Partners",
      name: "Jennifer Rodriguez",
      title: "Financial Advisor",
      description: "Lead generation and automated follow-ups for financial services",
      quote: "The consistent flow of qualified leads has been a game-changer. I'm having 7-9 meaningful conversations with potential clients every week. The follow-up automations ensure no lead falls through the cracks. I've added $850K in new assets under management.",
      metrics: [
        { icon: Users, value: "7-9 Conversations", description: "per week with prospects" },
        { icon: Calendar, value: "70% Show-Up Rate", description: "on consultation calls" },
        { icon: DollarSign, value: "$850K AUM", description: "new assets added" },
        { icon: TrendingUp, value: "5x ROI", description: "on marketing investment" }
      ]
    }
  ];

  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-secondary section-separator">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 max-w-7xl">
        <div className="text-center mb-20">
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
                      {/* Service Description */}
                      <div className="mb-8">
                        <p className="text-sm text-primary font-medium mb-2">
                          {testimonial.description}
                        </p>
                      </div>

                      {/* Key Metrics */}
                      <div className="grid md:grid-cols-4 gap-6 mb-10">
                        {testimonial.metrics.map((metric, metricIndex) => {
                          const IconComponent = metric.icon;
                          return (
                            <div key={metricIndex} className="text-center">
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