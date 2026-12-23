"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { industries } from "../../lib/core-services";

export default function IndustryExplorer() {
  const [selected, setSelected] = useState(0);
  const { name, icon: Icon, description, modules } = industries[selected];

  return (
    <section className="border-t border-slate-200/60 bg-slate-50 px-5 py-20 md:px-20">
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">What Would Your System Include?</h2>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">Choose an industry to see the parts we would usually plan first.</p>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.3fr]">
          <div role="group" aria-label="Choose an industry" className="grid grid-cols-2 gap-3">
            {industries.map((item, index) => (
              <button
                key={item.name}
                type="button"
                aria-pressed={index === selected}
                onClick={() => setSelected(index)}
                className={`flex items-center gap-3 rounded-2xl border p-4 text-left text-sm font-semibold transition-all sm:text-base ${
                  index === selected ? "border-indigo-600 bg-indigo-600 text-white shadow-lg shadow-indigo-200" : "border-slate-200 bg-white text-slate-700 hover:border-indigo-300"
                }`}
              >
                <item.icon size={20} className="shrink-0" aria-hidden="true" /> {item.name}
              </button>
            ))}
          </div>

          <div aria-live="polite" className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-10">
            <div key={name} className="flex h-full animate-fade-in flex-col">
              <div className="flex items-center gap-4">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-blue-600 to-violet-600 text-white">
                  <Icon size={28} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">{name}</h3>
                  <p className="text-slate-600">{description}</p>
                </div>
              </div>
              <ul className="my-6 grid gap-2.5 sm:my-8 sm:grid-cols-2 sm:gap-3">
                {modules.map((module) => (
                  <li key={module} className="flex items-center gap-3 rounded-2xl bg-indigo-50 p-3 sm:p-4 font-semibold text-indigo-950">
                    <Check size={18} className="text-emerald-600" aria-hidden="true" /> {module}
                  </li>
                ))}
              </ul>
              <a href="#quote" className="mt-auto inline-flex min-h-11 items-center gap-2 font-semibold text-indigo-700 hover:text-indigo-900">
                Discuss this kind of system <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
