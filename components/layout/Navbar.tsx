"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks, profile } from "@/data/content";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-gray-900/80 backdrop-blur">
      <nav className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-mono text-sm text-accent">
          {profile.name.split(" ")[0].toUpperCase()}<span className="text-paper"> KHAN</span>
        </Link>

        <ul className="flex items-center gap-6 font-mono text-sm">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={
                    isActive
                      ? "text-accent"
                      : "text-muted transition-colors hover:text-paper"
                  }
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
