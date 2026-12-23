import Image from "next/image";
import { FileSignature, MessageCircle } from "lucide-react";
import Reveal from "../../components/Reveal";

const orbit = ["AI", "Web", "Apps", "Ads", "Security", "Cloud"];

/** Services circling the Raddsoft mark. Labels counter-rotate so they stay upright. */
function OrbitVisual() {
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-64 sm:max-w-80">
      <div className="absolute inset-[9%] rounded-full border border-white/25" />
      <div className="absolute inset-[26%] rounded-full border border-dashed border-white/25" />
      <div className="absolute inset-[36%] grid animate-float place-items-center rounded-3xl bg-white shadow-2xl">
        <Image src="/logo/raddsoftllc.png" alt="" width={72} height={72} className="h-4/5 w-4/5 object-contain" />
      </div>
      <div className="absolute inset-0 animate-[orbit_36s_linear_infinite]">
        {orbit.map((label, index) => {
          const angle = (index / orbit.length) * Math.PI * 2;
          return (
            <span
              key={label}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${(50 + Math.cos(angle) * 41).toFixed(2)}%`, top: `${(50 + Math.sin(angle) * 41).toFixed(2)}%` }}
            >
              <span className="block animate-[orbit_36s_linear_infinite_reverse] rounded-xl bg-cyan-300 px-3 py-1.5 text-sm font-bold text-slate-950 shadow-lg">{label}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}

export default function WhyRaddsoft() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">Why Choose Raddsoft</h2>

        <div className="mt-10 grid gap-4 sm:gap-6 lg:grid-cols-3">
          <Reveal className="lg:col-span-2 lg:row-span-2">
            <div className="grid h-full items-center gap-8 overflow-hidden rounded-3xl bg-linear-to-br from-blue-600 via-indigo-700 to-violet-800 p-7 text-white sm:p-10 md:grid-cols-2">
              <div>
                <h3 className="text-2xl font-extrabold sm:text-3xl">One team for the whole job</h3>
                <p className="mt-4 text-lg leading-relaxed text-indigo-100">
                  Your website, automations, ads, and security are planned together, so nothing falls between two suppliers.
                </p>
              </div>
              <OrbitVisual />
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex h-full flex-col justify-between gap-6 rounded-3xl bg-emerald-50 p-7">
              <div aria-hidden="true" className="space-y-2.5 text-sm font-medium">
                <p className="w-fit rounded-2xl rounded-bl-sm bg-white px-4 py-2.5 text-slate-700 shadow-sm">Can we add a booking page?</p>
                <p className="ml-auto flex w-fit animate-float items-center gap-2 rounded-2xl rounded-br-sm bg-emerald-600 px-4 py-2.5 text-white shadow-sm">
                  <MessageCircle size={16} /> Yes, here is the plan
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Real people on WhatsApp</h3>
                <p className="mt-1.5 text-slate-600">Ask a question where you already chat.</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="flex h-full flex-col justify-between gap-6 rounded-3xl bg-violet-50 p-7">
              <div aria-hidden="true" className="rounded-2xl bg-white p-4 shadow-sm">
                <div className="flex items-center gap-2 text-sm font-semibold text-violet-800"><FileSignature size={17} /> Service agreement</div>
                <svg viewBox="0 0 220 44" className="mt-2 w-full">
                  <path d="M14 32c14-28 24-28 20-8s10 12 18-4 14-10 11 3 12 6 18-3 12 7 20 3 14-13 20-3 14 4 26 0" fill="none" stroke="#6d28d9" strokeWidth="3" strokeLinecap="round" pathLength="1" className="animate-sign" />
                  <path d="M8 41h204" stroke="#ddd6fe" strokeWidth="2" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Agreed in writing</h3>
                <p className="mt-1.5 text-slate-600">Scope and price are clear before work starts.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
