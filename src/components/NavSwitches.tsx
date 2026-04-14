"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

const routes = [
  { href: "/", label: "Signal" },
  { href: "/experience", label: "Ops" },
  { href: "/skills", label: "Stack" },
  { href: "/lab", label: "Lab" },
  { href: "/contact", label: "Link" },
] as const;

export function NavSwitches() {
  const pathname = usePathname();

  return (
    <nav className="switch-rail flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-white/15 bg-black/40 p-2 backdrop-blur-xl md:gap-1 md:p-1.5">
      {routes.map(({ href, label }) => {
        const active = pathname === href;
        return (
          <Link key={href} href={href} className="relative rounded-xl px-4 py-2.5 text-sm font-medium md:px-5 md:py-2">
            {active && (
              <motion.span
                layoutId="nav-glow"
                className="absolute inset-0 rounded-xl border border-cyan-400/50 bg-gradient-to-br from-cyan-500/25 via-fuchsia-500/15 to-violet-600/20 shadow-[0_0_24px_rgba(34,211,238,0.35)]"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <motion.span
              whileHover={{ y: -1.5, scale: 1.03 }}
              whileTap={{ y: 0, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 460, damping: 24 }}
              className={`relative z-10 inline-flex items-center tracking-wide ${active ? "text-white" : "text-white/55 transition hover:text-white/90"}`}
            >
              {label}
              <span className={`ml-2 h-1.5 w-1.5 rounded-full transition ${active ? "bg-cyan-300 shadow-[0_0_10px_#22d3ee]" : "bg-white/20"}`} />
            </motion.span>
            <span className="switch-scanline pointer-events-none absolute inset-0 rounded-xl" />
          </Link>
        );
      })}
    </nav>
  );
}
