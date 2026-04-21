"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "How long does it take to complete a project?",
    answer: "Most projects are completed within 3-7 days depending on the complexity and scope. Simple landing pages can be delivered in as little as 3 days, while more complex websites with multiple features may take up to 7 days.",
  },
  {
    question: "Is the website mobile-friendly?",
    answer: "Absolutely! All our websites are fully responsive and optimized for mobile, tablet, and desktop devices. We ensure a seamless user experience across all screen sizes.",
  },
  {
    question: "Do you provide ongoing support after launch?",
    answer: "Yes, we provide ongoing support and maintenance services. We offer 24/7 support for critical issues and regular maintenance packages to keep your website running smoothly.",
  },
  {
    question: "Can you redesign my existing website?",
    answer: "Yes, we specialize in website redesigns. We can transform your existing website into a modern, high-converting platform while preserving your brand identity and improving user experience.",
  },
  {
    question: "What is your pricing structure?",
    answer: "Our pricing is transparent and competitive. We offer packages starting from affordable rates for startups to comprehensive solutions for established businesses. Contact us for a custom quote based on your specific requirements.",
  },
  {
    question: "Do you offer SEO services?",
    answer: "Yes, we offer comprehensive SEO services including on-page optimization, technical SEO, content strategy, and ongoing growth marketing to help improve your search rankings and drive organic traffic.",
  },
]

export function FAQSection() {
  return (
    <section className="py-24 lg:py-32 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-primary/5 via-transparent to-transparent rounded-full" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <span className="inline-block px-4 py-2 rounded-full glass text-accent text-sm font-medium mb-4">
            FAQ
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Got questions? We have answers. Find out everything you need to know about working with us.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="glass rounded-xl px-6 border border-border/30 hover:border-accent/30 transition-colors duration-300 data-[state=open]:border-accent/50"
              >
                <AccordionTrigger className="text-left text-foreground hover:text-accent hover:no-underline py-5 text-base lg:text-lg font-medium">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
