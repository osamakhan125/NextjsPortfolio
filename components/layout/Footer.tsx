import { profile } from "@/data/content";

export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-2 px-6 text-center font-mono text-xs text-muted">
        <p>© {new Date().getFullYear()} {profile.name}. Built with Next.js & Tailwind CSS.</p>
        <div className="flex gap-4">
          <a href={profile.github} className="hover:text-accent">GitHub</a>
          <a href={profile.linkedin} className="hover:text-accent">LinkedIn</a>
          <a href={`mailto:${profile.email}`} className="hover:text-accent">Email</a>
        </div>
      </div>
    </footer>
  );
}
