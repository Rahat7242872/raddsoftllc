"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { Bot, CalendarCheck, Check, Contact, FileSearch, Mail, MessageCircle, RotateCcw, ShoppingCart, UserCheck, type LucideIcon } from "lucide-react";

type Step = { icon: LucideIcon; title: string; detail: string };

const scenarios: { name: string; steps: Step[] }[] = [
  {
    name: "New lead",
    steps: [
      { icon: MessageCircle, title: "Message arrives", detail: "A visitor asks on WhatsApp: \"How much is an online store?\"" },
      { icon: Bot, title: "AI reads the intent", detail: "Topic: ecommerce website. Stage: comparing prices." },
      { icon: Contact, title: "CRM record created", detail: "Contact saved, source tagged, and an owner assigned." },
      { icon: CalendarCheck, title: "Call offered", detail: "The visitor gets a reply with open times and picks one." },
      { icon: UserCheck, title: "Your team takes over", detail: "Sales gets a summary before the call starts." },
    ],
  },
  {
    name: "Support request",
    steps: [
      { icon: Mail, title: "Email arrives", detail: "A customer writes: \"I need to change my delivery address.\"" },
      { icon: FileSearch, title: "Order is found", detail: "The workflow matches the email address to an open order." },
      { icon: Bot, title: "Reply is drafted", detail: "AI writes an answer using your approved support policy." },
      { icon: UserCheck, title: "A person approves", detail: "Address changes wait for a teammate to confirm them." },
      { icon: Check, title: "Customer is updated", detail: "The reply goes out and the ticket closes with a full log." },
    ],
  },
  {
    name: "Abandoned cart",
    steps: [
      { icon: ShoppingCart, title: "Cart goes quiet", detail: "A signed-in shopper leaves without checking out." },
      { icon: UserCheck, title: "Consent is checked", detail: "Only shoppers who agreed to messages continue." },
      { icon: Bot, title: "Message is prepared", detail: "AI writes a short reminder that names the saved items." },
      { icon: Mail, title: "Reminder is sent", detail: "It goes out by email at a sensible hour." },
      { icon: Contact, title: "Result is recorded", detail: "A purchase or reply stops further reminders." },
    ],
  },
];

const STEP_MS = 1300;

export default function AutomationDemo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: "-120px" });
  const reduceMotion = useReducedMotion();
  const [scenario, setScenario] = useState(0);
  const [completed, setCompleted] = useState(0);
  const { steps } = scenarios[scenario];
  const done = reduceMotion ? steps.length : completed;
  const finished = done >= steps.length;

  useEffect(() => {
    if (!inView || finished) return;
    const timer = setTimeout(() => setCompleted((value) => value + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [inView, finished, completed]);

  const run = (index: number) => {
    setScenario(index);
    setCompleted(0);
  };

  return (
    <div ref={containerRef} className="rounded-3xl border border-white/15 bg-white/5 p-5 text-left shadow-2xl backdrop-blur-xl sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label="Choose a workflow" className="flex flex-wrap gap-2">
          {scenarios.map((item, index) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={index === scenario}
              onClick={() => run(index)}
              className={`min-h-11 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                index === scenario ? "bg-white text-indigo-950" : "bg-white/10 text-indigo-100 hover:bg-white/20"
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => run(scenario)}
          disabled={!finished || Boolean(reduceMotion)}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-cyan-200 transition-opacity hover:text-white disabled:opacity-0"
        >
          <RotateCcw size={15} aria-hidden="true" /> Run again
        </button>
      </div>

      <ol className="mt-8 grid gap-3 lg:grid-cols-5">
        {steps.map(({ icon: Icon, title, detail }, index) => {
          const complete = index < done;
          const running = index === done && inView;
          return (
            <li
              key={`${scenario}-${title}`}
              className={`relative flex gap-4 rounded-2xl border p-4 transition-all duration-500 lg:flex-col lg:p-5 ${
                complete
                  ? "border-cyan-300/40 bg-indigo-500/25"
                  : running
                    ? "border-white/40 bg-white/10"
                    : "border-white/10 bg-white/[0.03]"
              }`}
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-500 ${
                  complete ? "bg-cyan-400 text-slate-950" : "bg-white/10 text-indigo-200"
                }`}
              >
                <Icon size={20} className={running ? "animate-pulse" : ""} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-bold text-white">{title}</h3>
                <p className={`mt-1 text-sm leading-relaxed transition-colors duration-500 ${complete ? "text-indigo-100" : "text-indigo-200/80"}`}>
                  {detail}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
      <p className="mt-6 text-sm text-indigo-200">Illustrative workflows with sample data. Yours would follow your own tools and rules.</p>
    </div>
  );
}
