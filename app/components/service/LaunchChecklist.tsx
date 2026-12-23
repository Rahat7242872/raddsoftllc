import { Check } from "lucide-react";
import ServiceVisual from "./ServiceVisual";

const steps = ["Company name checked", "Formation filed with the state", "EIN application sent", "Operating agreement prepared", "Bank application submitted"];

export default function LaunchChecklist() {
  return (
    <div className="relative pb-6 pt-28 sm:pt-36">
      <div aria-hidden="true" className="absolute right-0 top-0 w-48 sm:w-60">
        <ServiceVisual kind="business" />
      </div>
      <div className="relative rounded-3xl border border-white/80 bg-white/75 p-6 shadow-2xl shadow-indigo-200 backdrop-blur-xl sm:mr-16 sm:p-8">
        <p className="text-xl font-extrabold text-slate-900">Your launch list</p>
        <ol className="mt-6 space-y-5">
          {steps.map((step, index) => (
            <li key={step} className="flex animate-fade-up items-center gap-4 font-semibold text-slate-700" style={{ animationDelay: `${0.4 + index * 0.45}s` }}>
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald-500 text-white shadow-md shadow-emerald-200">
                <Check size={17} strokeWidth={3} aria-hidden="true" />
              </span>
              {step}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
