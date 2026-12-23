"use client";

import { useState } from "react";
import { GitCommitHorizontal, PackageCheck, Rocket, ShieldCheck, TestTube } from "lucide-react";
import RangeField from "./RangeField";

const stages = [
  { icon: GitCommitHorizontal, title: "Commit" },
  { icon: TestTube, title: "Test" },
  { icon: ShieldCheck, title: "Scan" },
  { icon: PackageCheck, title: "Build" },
  { icon: Rocket, title: "Release" },
];
const MAX_SERVERS = 8;
const PER_SERVER = 500;

export default function ScalingDemo() {
  const [visitors, setVisitors] = useState(900);
  // Keep one spare server so a single failure does not take the site down.
  const running = Math.min(Math.ceil(visitors / PER_SERVER) + 1, MAX_SERVERS);
  const load = Math.round((visitors / (running * PER_SERVER)) * 100);

  return (
    <section className="bg-linear-to-br from-slate-900 via-indigo-950 to-slate-950 px-5 py-20 text-white md:px-20">
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight md:text-4xl">Capacity That Follows Your Traffic</h2>
        <p className="mt-4 max-w-2xl text-lg text-indigo-100">Drag the slider to send visitors. Servers start when they are needed and stop when they are not.</p>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <div className="flex flex-col justify-between gap-10 rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur-xl sm:p-8">
            <RangeField id="traffic" label="Visitors right now" display={visitors.toLocaleString("en-US")} value={visitors} min={100} max={3500} step={100} onChange={setVisitors} />
            <dl className="grid grid-cols-2 gap-4">
              <div>
                <dt className="text-indigo-200">Servers running</dt>
                <dd aria-live="polite" className="text-4xl font-extrabold tabular-nums text-cyan-300">{running}</dd>
              </div>
              <div>
                <dt className="text-indigo-200">Load on each</dt>
                <dd className="text-4xl font-extrabold tabular-nums">{load}%</dd>
              </div>
            </dl>
          </div>

          <div aria-hidden="true" className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {Array.from({ length: MAX_SERVERS }, (_, index) => {
              const on = index < running;
              return (
                <div
                  key={index}
                  className={`rounded-2xl border p-4 transition-all duration-500 ${on ? "border-cyan-300/40 bg-indigo-500/25" : "scale-95 border-white/10 bg-white/[0.03] opacity-40"}`}
                >
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    <span className={`h-2.5 w-2.5 rounded-full ${on ? "animate-pulse bg-emerald-400" : "bg-slate-500"}`} />
                    {on ? "Running" : "Off"}
                  </div>
                  <div className="mt-5 flex h-20 items-end overflow-hidden rounded-xl bg-slate-950/50">
                    <div
                      className="h-full w-full origin-bottom bg-linear-to-t from-blue-500 to-cyan-300 transition-transform duration-500"
                      style={{ transform: `scaleY(${on ? load / 100 : 0})` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <h3 className="mt-16 text-2xl font-bold">Every release takes the same path</h3>
        <ol className="relative mt-8 grid grid-cols-5 gap-2">
          <li aria-hidden="true" className="absolute left-[10%] right-[10%] top-6 h-0.5 bg-white/15 sm:top-7">
            <span className="absolute inset-0 animate-travel">
              <span className="absolute -top-1 left-0 h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_16px_4px] shadow-cyan-400/60" />
            </span>
          </li>
          {stages.map(({ icon: Icon, title }) => (
            <li key={title} className="relative flex flex-col items-center gap-3 text-center">
              <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/20 bg-indigo-900 text-cyan-200 sm:h-14 sm:w-14">
                <Icon size={22} aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold sm:text-base">{title}</span>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-sm text-indigo-200">Simplified model at {PER_SERVER} visitors per server. Real capacity depends on your application.</p>
      </div>
    </section>
  );
}
