import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const FAQ = () => {
  const faqs = [
    {
      question: "What exactly is Leads Exchange?",
      answer: "Leads Exchange is a way for brokers to receive genuine mortgage enquiries inside a system that handles follow-up and organisation automatically. We don't just pass on form fills. Enquiries are captured, followed up, nudged, and progressed so that when you speak to someone, they're more likely to be ready for a proper conversation."
    },
    {
      question: "Do you sell leads?",
      answer: "Yes — we're upfront about that. Selling enquiries is one of the ways we monetise the platform. The difference is that leads arrive inside Revenue Infrastructure, not just as names in your inbox. That means less chasing, fewer dead ends, and more control."
    },
    {
      question: "Are the leads exclusive?",
      answer: "This depends on the enquiry type and current demand. Some enquiries are exclusive, others may be shared in limited cases. We're transparent about how enquiries are handled and don't oversell volume beyond what can be supported."
    },
    {
      question: "What type of enquiries do you provide?",
      answer: "We focus on UK mortgage enquiries, including: Remortgages, Home movers, and First-time buyers (where relevant). All enquiries are worked through the same system before you speak to them."
    },
    {
      question: "How quickly will I receive leads?",
      answer: "Leads don't arrive all at once. Once your account is live, there's usually a short warm-up period while the system starts routing enquiries properly. After that, leads drip in naturally, reflecting how enquiries occur in the real world."
    },
    {
      question: "How does the follow-up work?",
      answer: "Follow-up is handled via a combination of WhatsApp, SMS, and Email. The system nudges people to respond, provide missing info, and book calls — so you're not manually chasing every enquiry. You stay in control of conversations, but the admin is reduced."
    },
    {
      question: "What if a lead doesn't answer or isn't suitable?",
      answer: "Not every enquiry will convert — that's reality. However, we operate a clear quality and returns policy. Genuine issues such as duplicate enquiries, dead numbers, or obvious fake details are reviewed and credited in line with our policy. \"Didn't answer\" or \"not interested\" enquiries aren't refundable."
    },
    {
      question: "Is there a minimum commitment?",
      answer: "No long-term contracts. Where pilot batches are offered, they're exactly that — a one-off batch designed to let you test quality and process without ongoing obligation."
    },
    {
      question: "How much does it cost?",
      answer: "Pricing varies depending on enquiry type and availability. When pilot batches are available, pricing is clearly stated upfront. There are no hidden fees or subscriptions."
    },
    {
      question: "Who is this best suited for?",
      answer: "Leads Exchange works best for brokers who are actively writing business, can respond to enquiries promptly, want to reduce admin and chasing, and value control over raw volume. It's not a fit for brokers who are completely at capacity or unable to follow up enquiries."
    }
  ];

  return (
    <section id="faq" className="py-24 lg:py-32 bg-background section-separator">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 max-w-7xl">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-6 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
            Everything you need to know about Leads Exchange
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

          <div className="text-center mt-12">
            <Button variant="cta" size="lg" className="text-lg px-10 py-7 shadow-xl hover:shadow-2xl" asChild>
              <a href="https://app.leadsexchange.co.uk" target="_blank" rel="noopener noreferrer">
                Create Your Free Account
              </a>
            </Button>
            <p className="text-sm text-muted-foreground mt-4">
              No payment details required. Explore the platform risk-free.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;