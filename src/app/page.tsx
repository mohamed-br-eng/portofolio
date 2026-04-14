"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Activity, ArrowRight, Cpu, MapPin, Sparkles } from "lucide-react";
import { profile } from "@/lib/site-content";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 py-12 md:px-10 md:py-16">
      <section className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/35 bg-cyan-400/10 px-4 py-1.5 text-sm text-cyan-100">
            <Sparkles className="h-4 w-4" /> {profile.title}
          </p>
          <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight md:text-6xl md:leading-[1.05]">{profile.name}</h1>
          <p className="mt-4 inline-flex items-center gap-2 text-sm text-white/60">
            <MapPin className="h-4 w-4 text-fuchsia-300" /> {profile.location}
          </p>
          <div className="mt-8 space-y-4 text-lg leading-relaxed text-white/75">
            {profile.tagline.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/experience"
              className="inline-flex items-center gap-2 rounded-full border border-cyan-400/45 bg-cyan-500/15 px-6 py-3 text-sm font-medium text-cyan-50 shadow-[0_0_28px_rgba(34,211,238,0.25)] transition hover:bg-cyan-500/25"
            >
              Operations <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/skills"
              className="rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-medium transition hover:bg-white/10"
            >
              Technical stack
            </Link>
          </div>
        </motion.div>

        <motion.aside
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="glass-panel flex flex-col gap-5 p-6 md:p-8"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2 text-cyan-200">
              <Cpu className="h-5 w-5" />
              <span className="text-sm font-medium tracking-wide">Neural core</span>
            </div>
            <span className="flex items-center gap-2 text-xs text-emerald-300/90">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Live sync
            </span>
          </div>
          <p className="text-sm leading-relaxed text-white/65">
            Hyper mode and orbital camera run at full power across the site. The 3D field behind this page drifts continuously — no tuning required.
          </p>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-fuchsia-400/25 bg-fuchsia-500/10 p-4">
              <Activity className="mb-2 h-5 w-5 text-fuchsia-200" />
              <p className="text-xs uppercase tracking-wider text-white/50">Hyper</p>
              <p className="text-lg font-semibold text-fuchsia-100">Locked ON</p>
            </div>
            <div className="rounded-xl border border-cyan-400/25 bg-cyan-500/10 p-4">
              <Activity className="mb-2 h-5 w-5 text-cyan-200" />
              <p className="text-xs uppercase tracking-wider text-white/50">Orbit</p>
              <p className="text-lg font-semibold text-cyan-100">Always</p>
            </div>
          </div>
          <Link href="/contact" className="text-center text-sm text-white/50 transition hover:text-cyan-200">
            Reach out → Contact channel
          </Link>
        </motion.aside>
      </section>
    </main>
  );
}
