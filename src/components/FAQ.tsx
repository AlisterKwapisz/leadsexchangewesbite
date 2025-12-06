import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "How do you guarantee 5–10 qualified conversations per week?",
      answer: "We run targeted ads to capture leads, then use AI automations to nurture and follow up with them until they're warmed up and ready to talk. Our proven process ensures leads are pre-qualified and interested before you ever pick up the phone. We track metrics weekly and adjust campaigns to maintain consistent results."
    },
    {
      question: "What's the difference between Qualified Leads and Booked Meetings?",
      answer: "Qualified Leads: We deliver pre-qualified leads directly to you - you handle the booking. Booked Meetings: Our AI agents handle the entire process from initial contact through booking, putting meetings directly in your calendar. Both options include follow-up automations to maximize show-up rates."
    },
    {
      question: "How long does it take to start seeing results?",
      answer: "Most clients start seeing qualified conversations within 2-3 weeks of launch. We typically see 3-5 conversations in the first week, scaling up to 5-10 per week by week 3-4 as campaigns optimize and automations warm up your leads."
    },
    {
      question: "What industries do you work with?",
      answer: "We specialize in mortgage brokers, real estate agents, financial advisors, insurance agents, and other service-based businesses that rely on client conversations. If your business needs consistent qualified leads, we can help."
    },
    {
      question: "How do you qualify leads before I talk to them?",
      answer: "Our AI agents engage with leads through multiple touchpoints, asking qualifying questions and gauging interest levels. We also use targeted ad campaigns to ensure we're reaching people actively looking for your services. Only leads who show genuine interest and meet your criteria get passed to you."
    },
    {
      question: "What if I'm not getting the promised number of conversations?",
      answer: "We track all metrics weekly and optimize campaigns continuously. If we're not hitting targets, we adjust ad targeting, messaging, and automation sequences until we do. Your success is our success - we don't get paid unless you're getting results."
    },
    {
      question: "Do I need to be tech-savvy to use your services?",
      answer: "Not at all. We handle everything - ad management, automation setup, lead qualification, and booking. You just show up for the conversations. We provide a simple dashboard to track your leads and results, but you can focus on what you do best: closing deals."
    },
    {
      question: "How much does it cost?",
      answer: "Pricing varies based on your industry, target market, and whether you choose Qualified Leads or Booked Meetings. During your free consultation, we'll analyze your needs and provide a custom quote. Most clients see ROI within the first month from closed deals."
    },
    {
      question: "Can I pause or cancel anytime?",
      answer: "Yes, you can pause or cancel your service at any time. We work on a monthly basis with no long-term contracts. However, most clients stay because they're consistently getting qualified conversations that turn into revenue."
    },
    {
      question: "What platforms do you run ads on?",
      answer: "We primarily use Facebook, Instagram, Google, and LinkedIn depending on your target audience and industry. During your consultation, we'll determine which platforms will work best for your specific business and goals."
    }
  ];

  return (
    <section className="py-24 lg:py-32 bg-background section-separator">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 max-w-7xl">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-6 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
            Get answers to common questions about our lead generation services
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`} 
                className="border border-border rounded-xl px-6 bg-card transition-all duration-300"
              >
                <AccordionTrigger className="text-left font-medium text-base py-6 hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;