"use client";

import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import { education, languages, personalProject, skillGroups } from "@/lib/site-content";

export default function SkillsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-12 md:px-10 md:py-16">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
        <h1 className="inline-flex items-center gap-3 text-3xl font-semibold md:text-4xl">
          <Layers className="h-9 w-9 text-fuchsia-300" /> Stack & profile
        </h1>
        <p className="mt-3 max-w-2xl text-white/65">Technical skills, education, languages, and flagship side project.</p>
      </motion.div>

      <section className="mt-12 grid gap-4 md:grid-cols-2">
        {skillGroups.map((group, i) => (
          <motion.article
            key={group.title}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 * i, duration: 0.4 }}
            className="glass-panel p-6"
          >
            <h2 className="mb-4 text-lg font-medium text-white">{group.title}</h2>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/12 bg-white/[0.06] px-3 py-1 text-xs text-white/85 md:text-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </section>

      <section className="mt-10 grid gap-5 md:grid-cols-2">
        <motion.article
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="glass-panel p-6"
        >
          <h2 className="mb-3 text-xl font-semibold">Education</h2>
          <p className="text-white/90">{education.school}</p>
          <p className="mt-2 text-sm text-white/60">{education.detail}</p>
        </motion.article>
        <motion.article
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.4 }}
          className="glass-panel p-6"
        >
          <h2 className="mb-3 text-xl font-semibold">Languages</h2>
          <ul className="space-y-2 text-sm text-white/85">
            {languages.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </motion.article>
      </section>

      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
        className="glass-panel mt-10 border border-fuchsia-400/20 p-6 md:p-8"
      >
        <h2 className="text-xl font-semibold text-fuchsia-100">{personalProject.title}</h2>
        <p className="mt-2 text-white/80">{personalProject.description}</p>
        <p className="mt-3 text-sm text-white/55">{personalProject.stack}</p>
      </motion.section>
    </main>
  );
}
