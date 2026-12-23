"use client";

import { MotionGlobalConfig } from "framer-motion";

// CSS animations are handled in globals.css. This makes every Framer Motion
// animation jump straight to its end state for visitors who ask for less motion.
if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  MotionGlobalConfig.skipAnimations = true;
}

export default function ReducedMotion() {
  return null;
}
