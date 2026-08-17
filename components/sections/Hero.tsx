"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { profile } from "@/data/content";

export default function Hero() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center gap-10 py-20 md:flex-row md:justify-between">
      <div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="font-mono text-sm text-accent"
        >
          {" Hello, I'm"}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-3 text-4xl font-bold tracking-tight text-paper sm:text-6xl"
        >
          {profile.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 max-w-xl text-lg text-muted"
        >
          {profile.tagline}
        </motion.p>

       <motion.div
  initial={{ opacity: 0, y: 12 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, delay: 0.3 }}
  className="mt-8 flex flex-wrap gap-4 font-mono text-sm"
>
  <Link
    href="/projects"
    className="rounded-md bg-accent px-5 py-3 font-semibold text-ink transition-transform hover:-translate-y-0.5"
  >
    View Projects
  </Link>
  <Link
    href="/contact"
    className="rounded-md border border-line px-5 py-3 text-paper transition-colors hover:border-accent hover:text-accent"
  >
    Get in Touch
  </Link>
  <Link
    href="/resume.pdf"
    target="_blank"
    rel="noopener noreferrer"
    className="rounded-md border border-line px-5 py-3 text-paper transition-colors hover:border-accent hover:text-accent"
  >
    View Resume
  </Link>
</motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="h-48 w-48 shrink-0 overflow-hidden rounded-full border border-line sm:h-64 sm:w-64"
      >
        <Image
          src={profile.image}
          alt={profile.name}
          width={256}
          height={256}
          className="h-full w-full object-cover"
          priority
        />
      </motion.div>
    </section>
  );
}





