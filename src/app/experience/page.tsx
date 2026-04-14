"use client";

import { motion } from "framer-motion";
import { BriefcaseBusiness } from "lucide-react";
import { experience, orangeRole } from "@/lib/site-content";

export default function ExperiencePage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-12 md:px-10 md:py-16">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
        <h1 className="inline-flex items-center gap-3 text-3xl font-semibold md:text-4xl">
          <BriefcaseBusiness className="h-9 w-9 text-cyan-300" /> Experience
        </h1>
        <p className="mt-2 text-white/60">
          {orangeRole.company} — {orangeRole.title}
        </p>
        <p className="mt-1 text-sm text-white/50">
          {orangeRole.team} | {orangeRole.period} | {orangeRole.location}
        </p>
      </motion.div>

      <div className="mt-10 space-y-4">
        {experience.map((item, i) => (
          <motion.article
            key={i}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.06 * i, duration: 0.4 }}
            className="glass-panel border-l-2 border-l-cyan-400/50 p-5 md:p-6"
          >
            <p className="text-sm leading-relaxed text-white/85 md:text-[0.95rem]">{item}</p>
          </motion.article>
        ))}
      </div>
    </main>
  );
}
