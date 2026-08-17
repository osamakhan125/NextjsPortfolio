import FaqItem from "@/components/sections/FaqItem";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { faqs } from "@/data/content";

export default function FaqPage() {
  return (
    <section className="py-20">
      <AnimatedSection>
        <h1 className="font-mono text-sm text-accent"> Faq</h1>
        <h2 className="mt-2 text-3xl font-bold text-paper">Frequently Asked Questions</h2>
      </AnimatedSection>

      <AnimatedSection delay={0.1} className="mt-10">
        {faqs.map((faq) => (
          <FaqItem key={faq.question} question={faq.question} answer={faq.answer} />
        ))}
      </AnimatedSection>
    </section>
  );
}
