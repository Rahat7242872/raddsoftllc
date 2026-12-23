"use client";

import { useState } from "react";
import { Check, MessageCircle, Plus } from "lucide-react";
import { singleServices } from "../../lib/business-data";
import { whatsappUrl } from "../../lib/site";

type ServiceId = (typeof singleServices)[number]["id"];

export default function PriceBuilder() {
  const [selected, setSelected] = useState<ServiceId[]>([]);
  const items = singleServices.filter((service) => selected.includes(service.id));
  const total = items.reduce((sum, service) => sum + service.price, 0);
  const canBundle = selected.includes("tax") && selected.includes("resale");

  // The bundle replaces its two parts, so nobody pays for the same thing twice.
  const toggle = (id: ServiceId) =>
    setSelected((current) => {
      if (current.includes(id)) return current.filter((item) => item !== id);
      if (id === "tax-resale") return [...current.filter((item) => item !== "tax" && item !== "resale"), id];
      if (id === "tax" || id === "resale") return [...current.filter((item) => item !== "tax-resale"), id];
      return [...current, id];
    });

  const message = `Hello, I'm interested in these services:\n${items.map((item) => `- ${item.title}: $${item.price}`).join("\n")}\nTotal: $${total}\nPlease provide more details.`;

  return (
    <section className="border-t border-slate-200/60 bg-white px-5 py-20 md:px-20">
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">Need Only a Few Things?</h2>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">Tap the services you want. The total updates as you go.</p>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.7fr_1fr]">
          <div className="grid gap-3 sm:grid-cols-2">
            {singleServices.map((service) => {
              const active = selected.includes(service.id);
              return (
                <button
                  key={service.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggle(service.id)}
                  className={`flex items-center gap-4 rounded-2xl border p-5 text-left transition-all duration-300 ${
                    active ? "border-indigo-600 bg-indigo-50 shadow-md shadow-indigo-100" : "border-slate-200 bg-white hover:border-indigo-300"
                  }`}
                >
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl transition-colors ${active ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600"}`}>
                    {active ? <Check size={18} aria-hidden="true" /> : <Plus size={18} aria-hidden="true" />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold text-slate-900">{service.title}</span>
                    <span className="block text-sm text-slate-600">{service.description}</span>
                  </span>
                  <span className="text-lg font-bold text-indigo-700">${service.price}</span>
                </button>
              );
            })}
            {items.length > 0 && (
              <a
                href={whatsappUrl(message)}
                target="_blank"
                rel="noopener noreferrer"
                className="sticky bottom-4 z-10 mr-16 flex min-h-12 animate-fade-in items-center justify-between rounded-2xl bg-slate-900 px-5 font-bold text-white shadow-2xl sm:col-span-2 lg:hidden"
              >
                <span className="tabular-nums">${total}</span> <span className="text-cyan-300">Send My List</span>
              </a>
            )}
          </div>

          <div className="rounded-3xl bg-linear-to-br from-slate-900 via-indigo-950 to-slate-950 p-7 text-white shadow-2xl lg:sticky lg:top-28">
            <p className="text-indigo-200">Your total</p>
            <p aria-live="polite" className="text-5xl font-extrabold tabular-nums">${total}</p>
            {items.length > 0 ? (
              <ul className="mt-6 space-y-2.5 border-t border-white/15 pt-5">
                {items.map((item) => (
                  <li key={item.id} className="flex animate-fade-in justify-between gap-4 text-indigo-100">
                    {item.title} <span className="font-semibold text-white">${item.price}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-6 border-t border-white/15 pt-5 text-indigo-100">Nothing selected yet.</p>
            )}
            {canBundle && (
              <button type="button" onClick={() => toggle("tax-resale")} className="mt-5 w-full rounded-xl bg-cyan-300 px-4 py-3 text-left text-sm font-semibold text-slate-950 hover:bg-cyan-200">
                Switch to the Sales Tax + Resale bundle and save $19
              </button>
            )}
            {items.length > 0 && (
              <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3.5 font-bold text-slate-950 hover:bg-emerald-400">
                <MessageCircle size={19} aria-hidden="true" /> Send My List
              </a>
            )}
            <p className="mt-5 text-sm text-indigo-200">Government fees may apply. We confirm the final price before you pay.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
