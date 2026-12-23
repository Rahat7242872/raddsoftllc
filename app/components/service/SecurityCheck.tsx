"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { whatsappUrl } from "../../lib/site";

const checks = [
  { label: "Admin accounts use two-factor authentication", gap: "Turn on two-factor authentication for every admin account." },
  { label: "Everyone has their own login", gap: "Replace shared logins with individual accounts." },
  { label: "Plugins, themes, and software are kept up to date", gap: "Set a schedule for software and plugin updates." },
  { label: "Backups are stored away from the live server", gap: "Keep backups somewhere an attacker on the server cannot reach." },
  { label: "We have tested restoring a backup", gap: "Run a restore test to prove the backups work." },
  { label: "A web application firewall protects the site", gap: "Put a web application firewall in front of the site." },
  { label: "Former staff and vendors have been removed", gap: "Review access and remove people who no longer need it." },
  { label: "Someone gets alerts about logins or file changes", gap: "Set up alerts for unusual logins and file changes." },
];

export default function SecurityCheck() {
  const [passed, setPassed] = useState<boolean[]>(() => checks.map(() => false));
  const count = passed.filter(Boolean).length;
  const gaps = checks.filter((_, index) => !passed[index]);
  const message = [
    "Hello Raddsoft LLC, I used your website security self-check and would like a review.",
    gaps.length ? `Not in place yet:\n${gaps.map((item) => `- ${item.label}`).join("\n")}` : "All eight basics are in place.",
  ].join("\n\n");

  return (
    <section className="bg-linear-to-br from-slate-900 via-indigo-950 to-slate-950 px-6 py-20 text-white md:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Two-Minute Security Self-Check</h2>
          <p className="mt-4 text-lg text-indigo-100">
            Tick what is already in place. The list on the right shows what to fix next. Your answers stay in this browser.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <fieldset className="grid content-start gap-3">
            <legend className="sr-only">Security basics already in place</legend>
            {checks.map((item, index) => (
              <label
                key={item.label}
                className="flex cursor-pointer items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/10 has-checked:border-cyan-300/40 has-checked:bg-indigo-500/25 has-focus-visible:ring-2 has-focus-visible:ring-cyan-300"
              >
                <input
                  type="checkbox"
                  checked={passed[index]}
                  onChange={() => setPassed((current) => current.map((value, i) => (i === index ? !value : value)))}
                  className="peer sr-only"
                />
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 border-indigo-300 text-transparent peer-checked:border-cyan-400 peer-checked:bg-cyan-400 peer-checked:text-slate-950">
                  <Check size={16} strokeWidth={3} aria-hidden="true" />
                </span>
                {item.label}
              </label>
            ))}
          </fieldset>

          <div className="self-start rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur-xl sm:p-8 lg:sticky lg:top-28">
            <p aria-live="polite" className="text-2xl font-bold">
              {count} of {checks.length} basics in place
            </p>
            <div aria-hidden="true" className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full origin-left rounded-full bg-linear-to-r from-blue-400 to-cyan-300 transition-transform duration-500"
                style={{ transform: `scaleX(${count / checks.length})` }}
              />
            </div>
            {gaps.length > 0 ? (
              <>
                <h3 className="mt-7 font-semibold text-indigo-100">Fix these next</h3>
                <ol className="mt-3 list-decimal space-y-2.5 pl-5 text-indigo-100 marker:text-cyan-300">
                  {gaps.slice(0, 3).map((item) => (
                    <li key={item.label}>{item.gap}</li>
                  ))}
                </ol>
              </>
            ) : (
              <p className="mt-7 text-indigo-100">
                The basics are covered. An audit can look for issues a checklist cannot see, such as code and permission flaws.
              </p>
            )}
            <a
              href={whatsappUrl(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-bold text-indigo-950 transition-colors hover:bg-indigo-50"
            >
              Discuss My Results <ArrowRight size={18} aria-hidden="true" />
            </a>
            <p className="mt-4 text-sm text-indigo-200">This is general guidance and does not replace a security audit.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
