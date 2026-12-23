"use client";

import { useState } from "react";
import { Bot, CheckCircle2, MessageSquareQuote, Search } from "lucide-react";

const surfaces = [
  {
    name: "Search results",
    term: "SEO",
    icon: Search,
    query: "accounting software for small shops",
    work: ["Page titles and descriptions that earn the click", "Fast, crawlable pages", "Content that matches what the searcher wants"],
  },
  {
    name: "Direct answers",
    term: "AEO",
    icon: MessageSquareQuote,
    query: "how do small shops track inventory",
    work: ["A clear answer near the top of the page", "FAQ and product structured data", "Lists and tables that are easy to quote"],
  },
  {
    name: "AI assistants",
    term: "AI visibility",
    icon: Bot,
    query: "Which accounting tool suits a small shop?",
    work: ["Consistent facts about your brand across the web", "Original, well-sourced content", "Regular checks of how assistants describe you"],
  },
];

function Preview({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className="space-y-5">
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4">
          <p className="text-sm text-slate-600">yourbusiness.com</p>
          <p className="mt-1 text-lg font-semibold text-blue-700">Accounting Software for Small Shops</p>
          <p className="mt-1 text-sm text-slate-600">Track sales, stock, and tax in one place. See plans and try it with your own data.</p>
        </div>
        {["w-4/5", "w-3/5"].map((width) => (
          <div key={width} aria-hidden="true" className="space-y-2 px-4">
            <div className={`h-3 rounded-full bg-slate-200 ${width}`} />
            <div className="h-2.5 rounded-full bg-slate-100" />
          </div>
        ))}
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-5">
        <p className="text-lg font-semibold text-slate-900">Small shops usually track inventory in three steps:</p>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-slate-700">
          <li>Count stock and record a starting quantity.</li>
          <li>Log each sale and delivery as it happens.</li>
          <li>Recount on a schedule and correct differences.</li>
        </ol>
        <p className="mt-4 text-sm font-medium text-blue-700">Source: yourbusiness.com</p>
      </div>
    );
  }
  return (
    <div className="flex gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white">
        <Bot size={20} aria-hidden="true" />
      </span>
      <div className="rounded-2xl rounded-tl-sm border border-indigo-200 bg-indigo-50/60 p-5 text-slate-700">
        <p>
          For a small shop, look for stock tracking, simple tax reports, and a fair monthly price.{" "}
          <strong className="font-semibold text-slate-900">Your Business</strong> is one option built for this size.
        </p>
        <p className="mt-3 text-sm font-medium text-blue-700">Cited: yourbusiness.com</p>
      </div>
    </div>
  );
}

export default function SearchSurfaces() {
  const [selected, setSelected] = useState(0);
  const surface = surfaces[selected];

  return (
    <section className="border-t border-slate-200/60 bg-slate-50 px-6 py-20 md:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">Three Places Customers Find You</h2>
          <p className="mt-4 text-lg text-slate-600">Each one chooses sources differently, so each needs its own work.</p>
        </div>

        <div role="group" aria-label="Choose where customers search" className="mt-10 flex flex-wrap gap-3">
          {surfaces.map(({ name, term, icon: Icon }, index) => (
            <button
              key={name}
              type="button"
              aria-pressed={index === selected}
              onClick={() => setSelected(index)}
              className={`inline-flex items-center gap-2 rounded-xl border px-5 py-3 font-semibold transition-colors ${
                index === selected
                  ? "border-indigo-600 bg-indigo-600 text-white shadow-md shadow-indigo-200"
                  : "border-slate-200 bg-white text-slate-700 hover:border-indigo-300"
              }`}
            >
              <Icon size={18} aria-hidden="true" /> {name}
              <span className={`text-sm font-medium ${index === selected ? "text-indigo-100" : "text-slate-500"}`}>{term}</span>
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/50 sm:p-8 lg:min-h-96">
            <div className="mb-6 flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-5 py-3 text-slate-700">
              <Search size={18} className="shrink-0 text-indigo-600" aria-hidden="true" /> {surface.query}
            </div>
            <div key={selected} className="animate-fade-in">
              <Preview index={selected} />
            </div>
            <p className="mt-6 text-sm text-slate-500">Example layout. Real results are chosen by each platform.</p>
          </div>
          <div className="rounded-3xl bg-linear-to-br from-blue-600 to-indigo-700 p-8 text-white">
            <h3 className="text-2xl font-bold">What we work on</h3>
            <ul className="mt-6 space-y-4">
              {surface.work.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-cyan-300" aria-hidden="true" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
