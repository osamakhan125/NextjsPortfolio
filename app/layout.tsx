import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { profile } from "@/data/content";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.role}`,
  description: profile.tagline,
};

// This file is the ONE place that wraps every page with shared UI
// (Navbar + Footer). Every route below (/, /about, /projects, etc.)
// renders inside {children} here — you never repeat the Navbar/Footer
// import on individual pages.
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body className="font-sans">
        <Navbar />
        <main className="mx-auto min-h-[70vh] max-w-4xl px-6">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
