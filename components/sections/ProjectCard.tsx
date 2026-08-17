import { ArrowUpRight } from "lucide-react";
import { Project } from "@/data/content";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group rounded-lg border border-line p-6 transition-colors hover:border-accent">
      <div className="flex items-start justify-between">
        <h3 className="text-lg font-semibold text-paper">{project.title}</h3>
        {project.link && (
          <a href={project.link} target="_blank" rel="noreferrer">
            <ArrowUpRight
              size={18}
              className="text-muted transition-colors group-hover:text-accent"
            />
          </a>
        )}
      </div>

      <p className="mt-2 text-sm text-muted">{project.description}</p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <li
            key={tech}
            className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted"
          >
            {tech}
          </li>
        ))}
      </ul>
    </div>
  );
}
