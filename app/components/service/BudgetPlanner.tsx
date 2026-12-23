"use client";

import { useState } from "react";
import ChoiceGroup from "./ChoiceGroup";
import RangeField from "./RangeField";

const channels = [
  { name: "Paid search", color: "bg-blue-600" },
  { name: "Social ads", color: "bg-violet-600" },
  { name: "Content & SEO", color: "bg-cyan-500" },
  { name: "Email", color: "bg-emerald-500" },
];

const goals = [
  { value: "leads", label: "Get leads", split: [45, 20, 25, 10], reason: "People searching for your service are closest to contacting you, so search takes the largest share." },
  { value: "sales", label: "Sell online", split: [35, 35, 10, 20], reason: "Search catches ready buyers, social shows products, and email brings past customers back." },
  { value: "awareness", label: "Get known", split: [10, 50, 30, 10], reason: "Social ads introduce you to new people while content gives them a reason to remember you." },
] as const;

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export default function BudgetPlanner() {
  const [goalId, setGoalId] = useState<(typeof goals)[number]["value"]>("leads");
  const [budget, setBudget] = useState(1000);
  const goal = goals.find((item) => item.value === goalId)!;

  return (
    <section className="border-t border-slate-200/60 bg-slate-50 px-5 py-20 md:px-20">
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">Where Should Your Budget Go?</h2>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">Pick a goal and a monthly amount to see a sensible place to begin.</p>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-10 rounded-3xl border border-slate-200 bg-white p-6 text-slate-900 shadow-sm sm:p-10">
            <div>
              <p className="mb-3 font-semibold">Main goal</p>
              <ChoiceGroup label="Choose a goal" options={goals} value={goalId} onChange={setGoalId} />
            </div>
            <RangeField id="budget" label="Monthly budget" display={money.format(budget)} value={budget} min={200} max={10000} step={100} onChange={setBudget} />
            <p aria-live="polite" className="leading-relaxed text-slate-600">{goal.reason}</p>
          </div>

          <div className="rounded-3xl bg-linear-to-br from-slate-900 via-indigo-950 to-slate-950 p-6 text-white sm:p-10">
            <ul className="space-y-7">
              {channels.map((channel, index) => (
                <li key={channel.name}>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-semibold">{channel.name} <span className="ml-1 font-normal text-indigo-200">{goal.split[index]}%</span></span>
                    <span className="text-xl font-bold tabular-nums">{money.format((budget * goal.split[index]) / 100)}</span>
                  </div>
                  <div className="mt-2.5 h-4 overflow-hidden rounded-full bg-white/10">
                    <div className={`h-full rounded-full transition-[width] duration-700 ease-out ${channel.color}`} style={{ width: `${goal.split[index]}%` }} />
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-indigo-200">A starting example only. We set the real split after reviewing your market and past results. Service fees are separate.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
