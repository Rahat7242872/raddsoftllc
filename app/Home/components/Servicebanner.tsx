import { CheckCircle2, FileSignature, MessageSquare } from "lucide-react";
import ServiceVisual, { type VisualKind } from "../../components/service/ServiceVisual";
import { whatsappUrl } from "../../lib/site";

type Offer = {
  id: string;
  visual: VisualKind;
  tag: string;
  title: string;
  description: string;
  originalPrice: string;
  promoPrice: string;
  features: string[];
};

const offers: Offer[] = [
  {
    id: "llc",
    visual: "business",
    tag: "Popular",
    title: "US LLC Setup & Business Formation",
    description: "US company formation with an EIN, help opening a bank account, and a legal address.",
    originalPrice: "$499",
    promoPrice: "$299",
    features: ["EIN & State Filing Included", "Registered Agent for 1 Year", "US Bank Account Setup Help", "Tax Consultation"],
  },
  {
    id: "ecom",
    visual: "commerce",
    tag: "For Retail",
    title: "Premium E-Commerce Store",
    description: "A single or multi-vendor online store built with Next.js, with secure payment gateways.",
    originalPrice: "$1599",
    promoPrice: "$999",
    features: ["Next.js & Tailwind CSS", "Advanced Admin Dashboard", "Automated Invoice & SMS", "SEO Optimized Architecture"],
  },
  {
    id: "food",
    visual: "mobile",
    tag: "Full System",
    title: "Food Delivery Complete Ecosystem",
    description: "Mobile apps for customers, riders, and restaurants, run from one admin panel.",
    originalPrice: "$1999",
    promoPrice: "$1299",
    features: ["React Native iOS & Android Apps", "Real-time Live GPS Tracking", "Restaurant Order Manager", "Multi-payment Gateway"],
  },
  {
    id: "digital",
    visual: "social",
    tag: "For Growth",
    title: "Digital Marketing Launch",
    description: "SEO work plus Google and Meta ad campaigns, set up and tracked properly.",
    originalPrice: "$1,200",
    promoPrice: "$499",
    features: ["Advanced Keyword Research", "Google and Meta Ad Setup", "GA4 & Pixel Integration", "Weekly Performance Reports"],
  },
];

/** Swipeable on phones, a two-column grid from tablets up. */
export default function PromoOffers() {
  return (
    <section className="overflow-hidden border-t border-slate-100 bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl sm:px-6">
        <div className="mb-10 max-w-3xl px-4 sm:px-0">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">Packages With the Price Up Front</h2>
          <p className="mt-4 text-slate-600 sm:text-lg">Four ready-made starting points. Need something different? Message us and we will adjust the scope.</p>
        </div>

        <ul
          tabIndex={0}
          aria-label="Packages"
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-6 [scrollbar-width:thin] md:grid md:grid-cols-2 md:gap-8 md:overflow-visible md:px-0"
        >
          {offers.map((offer, index) => {
            const dark = index % 3 === 0;
            return (
              <li key={offer.id} className="w-[85%] shrink-0 snap-center md:w-auto">
                <article
                  className={`group relative flex h-full flex-col overflow-hidden rounded-3xl p-6 sm:p-9 ${
                    dark ? "bg-linear-to-br from-slate-900 via-indigo-950 to-indigo-900 text-white shadow-xl" : "border border-slate-200 bg-white text-slate-900 shadow-lg shadow-slate-200/50"
                  }`}
                >
                  <div aria-hidden="true" className="absolute -right-6 -top-6 w-36 opacity-90 transition-transform duration-500 group-hover:-translate-x-2 group-hover:translate-y-2 sm:w-48">
                    <ServiceVisual kind={offer.visual} />
                  </div>
                  <p className={`text-sm font-bold ${dark ? "text-cyan-300" : "text-indigo-700"}`}>{offer.tag}</p>
                  <p className="mt-6 flex items-baseline gap-3">
                    <span className="text-4xl font-extrabold tracking-tight sm:text-5xl">{offer.promoPrice}</span>
                    <s className={dark ? "text-indigo-300" : "text-slate-500"}><span className="sr-only">Regular price </span>{offer.originalPrice}</s>
                  </p>
                  <h3 className="mt-6 text-xl font-bold sm:text-2xl">{offer.title}</h3>
                  <p className={`mt-2 leading-relaxed ${dark ? "text-indigo-100" : "text-slate-600"}`}>{offer.description}</p>
                  <ul className="my-6 grid gap-3">
                    {offer.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <CheckCircle2 size={19} className={`mt-0.5 shrink-0 ${dark ? "text-cyan-300" : "text-emerald-600"}`} aria-hidden="true" /> {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
                    <a
                      href={whatsappUrl(`Hello Raddsoft LLC, I am interested in the "${offer.title}" package at ${offer.promoPrice}. Let's discuss details.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl px-6 font-bold transition-colors sm:flex-none ${dark ? "bg-white text-indigo-950 hover:bg-cyan-200" : "bg-indigo-600 text-white hover:bg-indigo-700"}`}
                    >
                      <MessageSquare size={18} aria-hidden="true" /> Ask About This
                    </a>
                    <p className={`flex items-center gap-2 text-sm ${dark ? "text-indigo-200" : "text-slate-600"}`}>
                      <FileSignature size={16} aria-hidden="true" /> Written agreement
                    </p>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
