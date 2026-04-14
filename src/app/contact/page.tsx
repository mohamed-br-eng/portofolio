"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { profile } from "@/lib/site-content";

export default function ContactPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col px-6 py-12 md:px-10 md:py-16">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
        <h1 className="text-3xl font-semibold md:text-4xl">Contact</h1>
        <p className="mt-3 max-w-xl text-lg text-white/70">Secure systems, automation, and applied AI — let&apos;s connect.</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="glass-panel mt-12 flex flex-col gap-8 p-8 md:flex-row md:items-center md:justify-between md:p-10"
      >
        <div>
          <p className="text-sm uppercase tracking-widest text-cyan-300/80">Direct</p>
          <h2 className="mt-2 text-2xl font-semibold">{profile.name}</h2>
          <p className="mt-2 inline-flex items-center gap-2 text-white/60">
            <MapPin className="h-4 w-4" /> {profile.location}
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={`mailto:${profile.emailPlaceholder}`}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-medium transition hover:bg-white/18"
          >
            <Mail className="h-4 w-4" /> {profile.emailPlaceholder}
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-500/15 px-6 py-3 text-sm font-medium text-cyan-100 transition hover:bg-cyan-500/25"
          >
            LinkedIn <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
          </a>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-fuchsia-400/35 bg-fuchsia-500/15 px-6 py-3 text-sm font-medium text-fuchsia-100 transition hover:bg-fuchsia-500/25"
          >
            GitHub <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
          </a>
        </div>
      </motion.div>
    </main>
  );
}
