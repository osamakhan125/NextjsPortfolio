import AnimatedSection from "@/components/ui/AnimatedSection";
import { about } from "@/data/content";

export default function AboutPage() {
  return (
    <section className="py-20">
      <AnimatedSection>
        <h1 className="font-mono text-sm text-accent"> About</h1>
        <h2 className="mt-2 text-3xl font-bold text-paper">{about.heading}</h2>
      </AnimatedSection>

      <AnimatedSection delay={0.1} className="mt-6 max-w-2xl space-y-4 text-muted">
        {about.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </AnimatedSection>

      <AnimatedSection delay={0.2} className="mt-10">
        <h3 className="font-mono text-xs text-muted">SKILLS</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {about.skills.map((skill) => (
            <li
              key={skill}
              className="rounded-full border border-line px-3 py-1 font-mono text-xs text-paper"
            >
              {skill}
            </li>
          ))}
        </ul>
      </AnimatedSection>
    </section>
  );
}
