import ProjectCard from "@/components/sections/ProjectCard";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { projects } from "@/data/content";

export default function ProjectsPage() {
  return (
    <section className="py-20">
      <AnimatedSection>
        <h1 className="font-mono text-sm text-accent">Projects</h1>
        <h2 className="mt-2 text-3xl font-bold text-paper">Things I've built</h2>
      </AnimatedSection>

      <AnimatedSection delay={0.1} className="mt-10 grid gap-4 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </AnimatedSection>
    </section>
  );
}
