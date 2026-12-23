import { Briefcase, Building2, GraduationCap, HeartPulse, ShoppingCart, Truck, Utensils, Wallet } from "lucide-react";
import Reveal from "../../components/Reveal";
import { pastels } from "../../components/service/palette";

const industries = [
  { icon: ShoppingCart, title: "E-commerce", text: "Online stores, marketplaces, cart recovery, and paid shopping campaigns." },
  { icon: HeartPulse, title: "Healthcare", text: "Appointment booking, patient portals, and privacy-focused systems." },
  { icon: Building2, title: "Real Estate", text: "Property portals, map search, and automated lead follow-up." },
  { icon: Wallet, title: "Finance", text: "Wallets, payment flows, dashboards, and API security reviews." },
  { icon: Utensils, title: "Food & Delivery", text: "Customer, rider, and restaurant apps with live order tracking." },
  { icon: Truck, title: "Logistics", text: "Dispatch panels, parcel tracking, and driver apps." },
  { icon: GraduationCap, title: "Education", text: "Course platforms, exam portals, and school management systems." },
  { icon: Briefcase, title: "Professional Services", text: "CRM setup, scheduling, client onboarding, and local SEO." },
];

export default function Industries() {
  return (
    <section id="industries" className="bg-white px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">Solutions for Your Industry</h2>
          <p className="mt-4 text-slate-600 sm:text-lg">The same skills, shaped around how your sector sells, serves, and protects data.</p>
        </div>
        <ul className="grid gap-3 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map(({ icon: Icon, title, text }, index) => {
            const color = pastels[index % pastels.length];
            return (
              <li key={title}>
                <Reveal delay={(index % 4) * 0.06} className="h-full">
                  <div className={`flex h-full gap-4 rounded-2xl border p-4 sm:block sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${color.card}`}>
                    <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${color.icon}`}>
                      <Icon size={22} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 sm:mt-5">{title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600 sm:mt-1.5">{text}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
