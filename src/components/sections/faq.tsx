import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import AnimatedWrapper from "../ui/animated-wrapper";

const faqItems = [
  {
    question: 'What kind of results can I expect?',
    answer: 'Results vary based on your industry, budget, and goals. However, we focus on data-driven strategies to maximize ROI. We typically see significant improvements in traffic, leads, and conversions within 3-6 months.',
  },
  {
    question: 'How much do your services cost?',
    answer: 'Our pricing is customized to each client\'s needs. We offer flexible packages and retainers. We recommend scheduling a free audit and consultation to get a detailed proposal.',
  },
  {
    question: 'What makes Ojas Digitalis different from other agencies?',
    answer: 'Our 360° approach, commitment to data, and transparent communication set us apart. We act as a true partner, integrating with your team to drive sustainable growth, not just short-term wins.',
  },
  {
    question: 'How long are your contracts?',
    answer: 'We typically start with a 6-month initial contract to allow enough time to implement strategies and see meaningful results. After that, we move to a rolling monthly agreement.',
  },
  {
    question: 'Do I get access to performance reports?',
    answer: 'Absolutely. We provide comprehensive monthly reports and a live dashboard where you can track key metrics and campaign performance in real-time. Transparency is a core value for us.',
  },
];

export default function Faq() {
  return (
    <section id="faq" className="py-16 sm:py-24 bg-transparent">
      <div className="container mx-auto px-4">
        <AnimatedWrapper>
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-center text-white">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-white/80 text-center max-w-2xl mx-auto">
            Have questions? We've got answers. Here are some of the most common inquiries we receive.
          </p>
        </AnimatedWrapper>
        <AnimatedWrapper delay={200} className="mt-12 max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-white/5 backdrop-blur-sm border-white/20 rounded-lg px-6 mb-4">
                <AccordionTrigger className="text-left font-bold text-lg hover:no-underline text-white">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-white/70 text-base">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </AnimatedWrapper>
      </div>
    </section>
  );
}
