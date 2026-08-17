import ContactForm from "@/components/sections/ContactForm";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { profile } from "@/data/content";

export default function ContactPage() {
  return (
    <section className="py-20">
      <AnimatedSection>
        <h1 className="font-mono text-sm text-accent"> Contact</h1>
        <h2 className="mt-2 text-3xl font-bold text-paper">Let's talk</h2>
        <p className="mt-3 max-w-md text-muted">
          Have a project in mind or just want to say hi? Fill out the form below,
          or email me directly at{" "}
          <a href={`mailto:${profile.email}`} className="text-accent">
            {profile.email}
          </a>.
        </p>
      </AnimatedSection>

      <AnimatedSection delay={0.1} className="mt-10 max-w-md">
        <ContactForm />
      </AnimatedSection>
    </section>
  );
}
