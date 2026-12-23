"use client";

import type { PointerEvent, ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

type TiltProps = { children: ReactNode; className?: string; max?: number };

/** Leans its content toward the mouse. Touch and reduced-motion visitors get a flat card. */
export default function Tilt({ children, className, max = 7 }: TiltProps) {
  const reduceMotion = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    rotateY.set(((event.clientX - rect.left) / rect.width - 0.5) * max * 2);
    rotateX.set(-((event.clientY - rect.top) / rect.height - 0.5) * max * 2);
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div onPointerMove={handleMove} onPointerLeave={reset} className={className} style={{ perspective: 900 }}>
      <motion.div style={{ rotateX, rotateY }} className="h-full">
        {children}
      </motion.div>
    </div>
  );
}
