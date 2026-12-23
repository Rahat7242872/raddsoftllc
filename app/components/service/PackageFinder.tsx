"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { packageGroups, type FormationPackage } from "../../lib/business-data";
import { whatsappUrl } from "../../lib/site";
import ChoiceGroup from "./ChoiceGroup";

type GroupId = (typeof packageGroups)[number]["id"];
type State = "wyoming" | "texas" | "florida" | "unsure";

const purposes = [
  { value: "formation", label: "A company in general" },
  { value: "amazon", label: "Selling on Amazon" },
] as const;

const states = [
  { value: "wyoming", label: "Wyoming" },
  { value: "texas", label: "Texas" },
  { value: "florida", label: "Florida" },
  { value: "unsure", label: "Not sure" },
] as const;

function recommend(group: GroupId, state: State | null) {
  if (!state) return null;
  if (group === "amazon") return state === "unsure" ? null : `amazon-${state}`;
  return state === "wyoming" || state === "texas" ? state : "basic";
}

const orderUrl = (item: FormationPackage) =>
  whatsappUrl(`Hello, I'm interested in this service.\nService: ${item.name}\nPrice: ${item.price}${item.note ? ` (${item.note})` : ""}\nPlease provide more details.`);

export default function PackageFinder() {
  const [groupId, setGroupId] = useState<GroupId>("formation");
  const [state, setState] = useState<State | null>(null);
  const group = packageGroups.find((item) => item.id === groupId)!;
  const match = recommend(groupId, state);
  const matchName = group.packages.find((item) => item.id === match)?.name;

  return (
    <section id="packages" className="border-t border-slate-200/60 bg-slate-50 px-5 py-20 md:px-20">
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">Find Your Launch Package</h2>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">Answer two questions and we will point to the closest match.</p>

        <div className="mt-10 grid gap-8 rounded-3xl border border-slate-200 bg-white p-6 text-slate-900 shadow-sm sm:p-8 md:grid-cols-2">
          <div>
            <p className="mb-3 font-semibold">What is it for?</p>
            <ChoiceGroup label="What is the company for?" options={purposes} value={groupId} onChange={setGroupId} />
          </div>
          <div>
            <p className="mb-3 font-semibold">Which state do you prefer?</p>
            <ChoiceGroup label="Which state do you prefer?" options={states} value={state} onChange={setState} />
          </div>
          <p aria-live="polite" className="font-semibold text-indigo-700 md:col-span-2">
            {matchName
              ? `Closest match: ${matchName}`
              : state
                ? "All three include the same setup. Ask us which state suits your plans."
                : "Your match will be highlighted below."}
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {group.packages.map((item) => {
            const selected = item.id === match;
            return (
              <div
                key={item.id}
                className={`relative flex flex-col overflow-hidden rounded-3xl p-0.5 transition-all duration-500 ${selected ? "order-first shadow-2xl shadow-indigo-300 md:order-none md:-translate-y-3" : "bg-slate-200 shadow-sm"}`}
              >
                {selected && (
                  <div aria-hidden="true" className="absolute left-1/2 top-1/2 aspect-square w-[200%] -translate-x-1/2 -translate-y-1/2">
                    <div className="h-full w-full animate-aurora bg-[conic-gradient(var(--color-blue-600),var(--color-violet-600),var(--color-cyan-400),var(--color-blue-600))]" />
                  </div>
                )}
                <div className="relative flex flex-1 flex-col rounded-[1.4rem] bg-white p-7">
                  <div className="flex min-h-7 items-center justify-between gap-3">
                    <h3 className="text-lg font-bold text-slate-900">{item.name}</h3>
                    {(selected || item.badge) && (
                      <span className={`rounded-full px-3 py-1 text-xs font-bold ${selected ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-700"}`}>
                        {selected ? "Your match" : item.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-5 text-5xl font-extrabold tracking-tight text-slate-900">{item.price}</p>
                  <p className="mt-2 md:min-h-6 text-slate-600">{item.note}</p>
                  <a
                    href={orderUrl(item)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Choose ${item.name} on WhatsApp`}
                    className={`mt-6 inline-flex items-center justify-center gap-2 rounded-xl py-3.5 font-semibold transition-colors ${selected ? "bg-indigo-600 text-white hover:bg-indigo-700" : "bg-slate-900 text-white hover:bg-indigo-700"}`}
                  >
                    <MessageCircle size={18} aria-hidden="true" /> Choose Package
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 rounded-3xl bg-linear-to-br from-blue-600 to-indigo-700 p-7 text-white sm:p-10">
          <h3 className="text-xl font-bold">Included in every {group.name.toLowerCase()} package</h3>
          <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {group.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-cyan-300" aria-hidden="true" /> {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
