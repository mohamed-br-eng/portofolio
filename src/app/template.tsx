"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const routeTheme = pathname === "/experience"
    ? "from-cyan-500/40 via-blue-400/20 to-transparent"
    : pathname === "/skills"
      ? "from-fuchsia-500/40 via-violet-400/20 to-transparent"
      : pathname === "/lab"
        ? "from-amber-400/35 via-fuchsia-400/18 to-transparent"
      : pathname === "/contact"
        ? "from-emerald-400/35 via-cyan-300/20 to-transparent"
        : "from-fuchsia-500/35 via-cyan-400/20 to-transparent";

  return (
    <AnimatePresence mode="wait">
      <motion.div key={pathname} className="min-h-[calc(100vh-5.5rem)]">
        <motion.div
          initial={{ opacity: 0.35, clipPath: "inset(0 0 100% 0 round 0.75rem)" }}
          animate={{ opacity: 0, clipPath: "inset(0 0 0% 0 round 0.75rem)" }}
          exit={{ opacity: 0.32, clipPath: "inset(100% 0 0 0 round 0.75rem)" }}
          transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
          className={`pointer-events-none fixed inset-0 z-30 bg-gradient-to-b ${routeTheme}`}
        />
        <motion.div
          initial={{ x: "-110%", opacity: 0 }}
          animate={{ x: "140%", opacity: [0, 0.7, 0] }}
          exit={{ x: "140%", opacity: 0 }}
          transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed top-0 z-[31] h-full w-[24%] -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent blur-[2px]"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.18, 0] }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.32, times: [0, 0.4, 1] }}
          className="page-glitch pointer-events-none fixed inset-0 z-[29]"
        />
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.988, filter: "blur(14px)" }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -20, scale: 1.01, filter: "blur(15px)" }}
          transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
