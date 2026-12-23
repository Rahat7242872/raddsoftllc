"use client";

import { useState } from "react";
import { Lock } from "lucide-react";
import ChoiceGroup from "./ChoiceGroup";

type Role = "owner" | "manager" | "staff";

const roles = [
  { value: "owner", label: "Owner" },
  { value: "manager", label: "Manager" },
  { value: "staff", label: "Staff" },
] as const;

const panels: { title: string; value: string; detail: string; allowed: Role[]; bars?: number[] }[] = [
  { title: "Revenue this week", value: "$18,240", detail: "Across three branches", allowed: ["owner"], bars: [35, 52, 44, 70, 62, 88, 76] },
  { title: "Orders to pack", value: "14", detail: "Four due before noon", allowed: ["owner", "manager", "staff"] },
  { title: "Low stock", value: "6 items", detail: "Reorder draft is ready", allowed: ["owner", "manager"] },
  { title: "Staff on shift", value: "9", detail: "Two people on break", allowed: ["owner", "manager"] },
  { title: "Payroll", value: "$7,900", detail: "Waiting for approval", allowed: ["owner"] },
  { title: "My tasks", value: "3 left", detail: "Next: count shelf B", allowed: ["owner", "manager", "staff"] },
];

export default function RoleDashboard() {
  const [role, setRole] = useState<Role>("owner");
  const visible = panels.filter((panel) => panel.allowed.includes(role)).length;

  return (
    <section className="bg-linear-to-br from-slate-900 via-indigo-950 to-slate-950 px-5 py-20 text-white md:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Same System, the Right View for Each Person</h2>
            <p className="mt-4 text-lg text-indigo-100">Sign in as someone else and watch what they are allowed to see.</p>
          </div>
          <ChoiceGroup dark label="Choose a role" options={roles} value={role} onChange={setRole} />
        </div>
        <p aria-live="polite" className="sr-only">{`${role} can see ${visible} of ${panels.length} panels`}</p>

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {panels.map((panel) => {
            const allowed = panel.allowed.includes(role);
            return (
              <li
                key={panel.title}
                className={`relative min-h-36 overflow-hidden rounded-3xl border p-4 last:col-span-2 sm:min-h-40 sm:p-6 transition-all duration-500 ${panel.bars ? "col-span-2" : ""} ${
                  allowed ? "border-white/20 bg-white/10" : "scale-[0.97] border-white/10 bg-white/[0.03]"
                }`}
              >
                <h3 className="font-semibold text-indigo-100">{panel.title}</h3>
                {allowed ? (
                  <div className="animate-fade-in">
                    <p className="mt-2 text-2xl sm:text-3xl font-extrabold tabular-nums">{panel.value}</p>
                    <p className="mt-1 text-sm text-indigo-200">{panel.detail}</p>
                    {panel.bars && (
                      <div aria-hidden="true" className="absolute bottom-0 right-6 flex h-24 w-2/5 items-end gap-2">
                        {panel.bars.map((height, i) => (
                          <div key={i} className="flex-1 rounded-t-md bg-linear-to-t from-blue-500 to-cyan-300" style={{ height: `${height}%` }} />
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="mt-6 flex items-center gap-2 text-sm text-indigo-200">
                    <Lock size={16} aria-hidden="true" /> Hidden for this role
                  </p>
                )}
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-sm text-indigo-200">Example dashboard with sample data.</p>
      </div>
    </section>
  );
}
