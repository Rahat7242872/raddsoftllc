"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { Bot, FileText, UserCheck } from "lucide-react";

const topics = [
  {
    question: "Can I return an opened item?",
    steps: ["Searched the returns policy", "Found the section on opened items"],
    answer: "Opened items can be returned within 14 days if they are faulty. For anything else, the item needs its original seal. Shall I start a return for you?",
    source: "Returns policy, section 3",
    handover: false,
  },
  {
    question: "Which plan suits a team of eight?",
    steps: ["Read the pricing page", "Compared team limits"],
    answer: "The Team plan fits, because it covers up to ten people. The Starter plan stops at three. I can send you a side-by-side comparison.",
    source: "Pricing page",
    handover: false,
  },
  {
    question: "I was charged twice. Please refund me.",
    steps: ["Recognized a billing dispute", "Checked the rule: refunds need a person"],
    answer: "I am sorry about that. Refunds are handled by our billing team, so I have passed them this conversation. You will not need to explain it again.",
    source: "Handed to the billing team",
    handover: true,
  },
];

export default function AgentChat() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });
  const reduceMotion = useReducedMotion();
  const [selected, setSelected] = useState(0);
  const [tick, setTick] = useState(0);
  const topic = topics[selected];
  const words = topic.answer.split(" ");

  // The first ticks reveal the lookup steps, the rest reveal the answer word by word.
  const total = topic.steps.length + words.length;
  const shown = reduceMotion ? total : tick;
  const stepsShown = Math.min(shown, topic.steps.length);
  const wordsShown = Math.max(shown - topic.steps.length, 0);
  const finished = shown >= total;

  useEffect(() => {
    if (!inView || finished) return;
    const timer = setTimeout(() => setTick((value) => value + 1), tick <= topic.steps.length ? 750 : 55);
    return () => clearTimeout(timer);
  }, [inView, finished, tick, topic.steps.length]);

  const ask = (index: number) => {
    setSelected(index);
    setTick(0);
  };

  return (
    <section className="bg-linear-to-br from-slate-900 via-indigo-950 to-slate-950 px-5 py-20 text-white md:px-20">
      <div ref={ref} className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Ask the Agent Something</h2>
          <p className="mt-4 text-lg text-indigo-100">Notice the third question. A good agent knows when to stop and call a person.</p>
          <div role="group" aria-label="Choose a question" className="mt-8 grid gap-3">
            {topics.map((item, index) => (
              <button
                key={item.question}
                type="button"
                aria-pressed={index === selected}
                onClick={() => ask(index)}
                className={`rounded-2xl border p-4 text-left font-semibold transition-colors ${
                  index === selected ? "border-cyan-300/50 bg-indigo-500/30" : "border-white/10 bg-white/5 text-indigo-100 hover:bg-white/10"
                }`}
              >
                {item.question}
              </button>
            ))}
          </div>
        </div>

        <div className="flex min-h-[27rem] flex-col rounded-3xl border border-white/15 bg-white/5 p-5 shadow-2xl backdrop-blur-xl sm:p-8">
          <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-indigo-500 px-5 py-3">{topic.question}</p>
          <ul className="mt-6 space-y-2 text-sm text-indigo-200">
            {topic.steps.slice(0, stepsShown).map((step) => (
              <li key={step} className="flex animate-fade-in items-center gap-2">
                <FileText size={15} className="text-cyan-300" aria-hidden="true" /> {step}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400 text-slate-950">
              <Bot size={21} aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1 rounded-2xl rounded-tl-sm bg-white p-5 leading-relaxed text-slate-800">
              <p className="sr-only" aria-live="polite">{finished ? topic.answer : ""}</p>
              <p aria-hidden="true">
                {wordsShown === 0 ? <span className="animate-pulse text-slate-500">Looking it up</span> : words.slice(0, wordsShown).join(" ")}
                {!finished && wordsShown > 0 && <span className="ml-1 inline-block h-4 w-0.5 animate-pulse bg-indigo-600 align-middle" />}
              </p>
              {finished && (
                <p className={`mt-4 inline-flex animate-fade-in items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-semibold ${topic.handover ? "bg-amber-100 text-amber-900" : "bg-indigo-50 text-indigo-700"}`}>
                  {topic.handover ? <UserCheck size={15} aria-hidden="true" /> : <FileText size={15} aria-hidden="true" />} {topic.source}
                </p>
              )}
            </div>
          </div>
          <p className="mt-auto pt-6 text-sm text-indigo-200">Scripted example with made-up policies, not a live AI.</p>
        </div>
      </div>
    </section>
  );
}
