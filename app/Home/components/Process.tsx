"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const steps = [
  { title: "Discover", description: "Tell us your goals. We learn how you work today and what is holding you back." },
  { title: "Strategize", description: "We recommend a plan with a clear scope, schedule, and price." },
  { title: "Build", description: "We handle the development, automation, filings, or campaigns and keep you updated." },
  { title: "Launch", description: "We test everything, go live, and show your team how it works." },
  { title: "Optimize", description: "We measure results, fix weak spots, and help you scale what works." },
];

/** A line that fills as you scroll: downward on phones, across on larger screens. */
export default function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section className="border-t border-slate-100 bg-white px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">From First Call to Steady Growth</h2>

        <ol ref={ref} className="relative mt-12 grid gap-10 lg:mt-16 lg:grid-cols-5 lg:gap-6">
          <li aria-hidden="true" className="absolute bottom-10 left-6 top-6 w-1 -translate-x-1/2 rounded-full bg-slate-200 lg:hidden">
            <motion.div style={{ scaleY: progress }} className="h-full origin-top rounded-full bg-linear-to-b from-blue-600 to-cyan-400" />
          </li>
          <li aria-hidden="true" className="absolute left-6 right-[18%] top-6 hidden h-1 -translate-y-1/2 rounded-full bg-slate-200 lg:block">
            <motion.div style={{ scaleX: progress }} className="h-full origin-left rounded-full bg-linear-to-r from-blue-600 to-cyan-400" />
          </li>
          {steps.map((step, index) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="relative flex gap-5 lg:block"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-blue-600 to-indigo-600 text-lg font-bold text-white shadow-lg shadow-indigo-200 ring-8 ring-white">
                {index + 1}
              </span>
              <div>
                <h3 className="text-xl font-bold text-slate-900 lg:mt-6">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{step.description}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
