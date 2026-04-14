"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export function PremiumCursor() {
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { damping: 24, stiffness: 280, mass: 0.45 });
  const smoothY = useSpring(y, { damping: 24, stiffness: 280, mass: 0.45 });

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      setVisible(true);
      x.set(event.clientX);
      y.set(event.clientY);
      const target = event.target as HTMLElement | null;
      setHovered(Boolean(target?.closest("a,button,[role='button']")));
    };
    const onLeave = () => setVisible(false);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseout", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseout", onLeave);
    };
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      className={`pointer-events-none fixed left-0 top-0 z-[80] hidden md:block ${visible ? "opacity-100" : "opacity-0"}`}
      style={{ x: smoothX, y: smoothY }}
      transition={{ duration: 0.15 }}
    >
      <motion.div
        className="cursor-core"
        animate={{ scale: hovered ? 1.8 : 1, opacity: hovered ? 0.8 : 1 }}
        transition={{ type: "spring", stiffness: 420, damping: 30 }}
      />
      <motion.div
        className="cursor-ring"
        animate={{ scale: hovered ? 0.7 : 1, opacity: hovered ? 1 : 0.7 }}
        transition={{ type: "spring", stiffness: 300, damping: 28 }}
      />
    </motion.div>
  );
}
