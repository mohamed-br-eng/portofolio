"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const INTRO_KEY = "portfolio_intro_seen_v1";

export function IntroGate() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const seen = window.sessionStorage.getItem(INTRO_KEY);
    if (!seen) {
      const showTimer = window.setTimeout(() => setShow(true), 0);
      const t = window.setTimeout(() => {
        window.sessionStorage.setItem(INTRO_KEY, "1");
        setShow(false);
      }, 2200);
      return () => {
        window.clearTimeout(showTimer);
        window.clearTimeout(t);
      };
    }
    return undefined;
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
          className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center bg-[#05060b]"
        >
          <motion.div
            initial={{ scale: 0.82, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-4"
          >
            <motion.span
              animate={{ boxShadow: ["0 0 8px #22d3ee", "0 0 28px #a855f7", "0 0 8px #22d3ee"] }}
              transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.6 }}
              className="h-4 w-4 rounded-full bg-cyan-300"
            />
            <p className="bg-gradient-to-r from-cyan-200 via-white to-fuchsia-200 bg-clip-text text-sm tracking-[0.22em] text-transparent">
              MOHAMED BOUTARARE
            </p>
            <p className="text-xs text-white/55">Initializing cyber network...</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
