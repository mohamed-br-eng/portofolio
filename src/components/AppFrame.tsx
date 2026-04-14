"use client";

import { GlobalBackground } from "./GlobalBackground";
import { IntroGate } from "./IntroGate";
import { NavSwitches } from "./NavSwitches";
import { PremiumCursor } from "./PremiumCursor";
import { profile } from "@/lib/site-content";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function AppFrame({ children }: { children: React.ReactNode }) {
  const { scrollY } = useScroll();
  const mainY = useTransform(scrollY, [0, 800], [0, -40]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-white">
      <IntroGate />
      <PremiumCursor />
      <GlobalBackground />
      <div className="relative z-10 flex min-h-screen flex-col">
        <header className="sticky top-0 z-20 border-b border-white/10 bg-[#05060b]/75 px-4 py-4 backdrop-blur-xl md:px-8">
          <div className="mx-auto flex w-full max-w-6xl flex-col items-stretch gap-4 md:flex-row md:items-center md:justify-between">
            <Link href="/" className="group flex shrink-0 items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
              <span className="bg-gradient-to-r from-cyan-200 via-white to-fuchsia-200 bg-clip-text text-sm font-semibold tracking-tight text-transparent md:text-base">
                {profile.name}
              </span>
            </Link>
            <NavSwitches />
            <Link
              href="/contact"
              className="fx-button fx-button-cyan inline-flex items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-medium text-white/85 transition hover:border-cyan-400/40 hover:bg-cyan-500/10 hover:text-white md:justify-end md:text-sm"
            >
              Ping <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </header>
        <motion.div style={{ y: mainY }} className="flex-1">
          {children}
        </motion.div>
      </div>
    </div>
  );
}
