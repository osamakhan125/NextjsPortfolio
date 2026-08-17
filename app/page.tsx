import Hero from "@/components/sections/Hero";
import ProjectCard from "@/components/sections/ProjectCard";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Link from "next/link";
import { projects } from "@/data/content";

// This file controls what renders at "/" — the homepage.
// It just arranges components; the actual content lives in data/content.ts
// and the actual UI logic lives inside each component file.
export default function HomePage() {
  const featured = projects.slice(0, 2);

  return (
    <>
      <Hero />

      <AnimatedSection className="py-16">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="font-mono text-sm text-accent"> Featured work</h2>
          <Link href="/projects" className="text-sm text-muted hover:text-accent">
            View all →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </AnimatedSection>
    </>
  );
}
