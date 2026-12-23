import type { ReactNode } from "react";
import type { Metadata } from "next";
import { ArrowRight, MessageCircle, ShieldAlert, Sparkles } from "lucide-react";
import { breadcrumbSchema, createMetadata, serviceSchema } from "../../lib/seo";
import type { ServicePageContent } from "../../lib/service-content";
import { whatsappUrl } from "../../lib/site";
import JsonLd from "../JsonLd";
import Reveal from "../Reveal";
import { pastels } from "./palette";
import ServiceExtras from "./ServiceExtras";

type ServicePageProps = {
  content: ServicePageContent;
  /** Right side of the hero. */
  visual: ReactNode;
  /** A section only this service has. */
  children: ReactNode;
};

export const serviceMetadata = ({ seo, path }: ServicePageContent): Metadata => createMetadata({ ...seo, path });

export default function ServicePage({ content, visual, children }: ServicePageProps) {
  const { name, path, seo, heading, notice, capabilities, benefits } = content;

  return (
    <>
      <JsonLd data={serviceSchema(name, seo.description, path)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name, path }])} />

      <main className="overflow-clip bg-[#f8fafc] text-slate-800">
        <section className="relative bg-linear-to-b from-indigo-50/80 via-slate-50/50 to-[#f8fafc] px-5 pb-16 pt-28 sm:pb-20 sm:pt-32 md:px-20 lg:pt-36">
          <div aria-hidden="true" className="absolute left-10 top-10 h-72 w-72 rounded-full bg-indigo-200/30 blur-[120px] md:h-96 md:w-96" />
          <div aria-hidden="true" className="absolute bottom-5 right-10 h-72 w-72 rounded-full bg-blue-200/30 blur-[120px] md:h-96 md:w-96" />

          <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
            <div className="space-y-6">
              <p className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/80 bg-indigo-100/60 px-3 py-1.5 text-xs font-semibold tracking-wide text-indigo-700 shadow-sm">
                <Sparkles size={14} aria-hidden="true" /> {content.badge}
              </p>
              <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
                {heading.lead}{" "}
                <span className="bg-linear-to-r from-indigo-600 via-violet-600 to-sky-600 bg-clip-text text-transparent">
                  {heading.accent}
                </span>
              </h1>
              <p className="max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">{content.intro}</p>
              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:gap-4">
                <a
                  href="#quote"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-indigo-600 to-violet-600 px-8 py-4 font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all duration-300 hover:-translate-y-0.5"
                >
                  {content.primaryCta} <ArrowRight size={18} aria-hidden="true" />
                </a>
                <a
                  href={whatsappUrl(`Hello Raddsoft LLC, I would like a free consultation about ${name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-200/80 bg-emerald-50 px-6 py-4 font-semibold text-emerald-800 transition-colors duration-300 hover:bg-emerald-100/70"
                >
                  <MessageCircle size={18} className="fill-emerald-600 text-emerald-600" aria-hidden="true" />
                  Free Consultation
                </a>
              </div>
            </div>
            <div className="mx-auto w-full max-w-lg">{visual}</div>
          </div>
        </section>

        {notice && (
          <section className="px-5 pb-16 md:px-20">
            <div className="mx-auto flex max-w-5xl gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-6 text-amber-950">
              <ShieldAlert className="mt-0.5 shrink-0 text-amber-700" aria-hidden="true" />
              <div>
                <h2 className="font-bold">{notice.title}</h2>
                <p className="mt-1 text-sm leading-relaxed sm:text-base">{notice.description}</p>
              </div>
            </div>
          </section>
        )}

        <section className="bg-linear-to-b from-white via-slate-50/50 to-slate-100/50 px-6 py-20 md:px-20">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-14 max-w-3xl space-y-3 text-center">
              <p className="inline-block rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                {capabilities.eyebrow}
              </p>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">{capabilities.title}</h2>
              <p className="text-slate-600">{capabilities.description}</p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {capabilities.items.map(({ icon: Icon, title, description }, index) => {
                const color = pastels[index % pastels.length];
                return (
                  <li key={title}>
                    <Reveal delay={(index % 3) * 0.06} className="h-full">
                      <div className={`flex h-full gap-4 rounded-2xl border p-5 shadow-sm sm:block sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${color.card}`}>
                        <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl shadow-sm ${color.icon}`}>
                          <Icon size={24} aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-slate-800 sm:mt-5 sm:text-xl">{title}</h3>
                          <p className="mt-1 leading-relaxed text-slate-600 sm:mt-2">{description}</p>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {children}

        <section className="border-t border-slate-200/60 bg-white px-6 py-20 md:px-20">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">{benefits.title}</h2>
              <p className="mt-4 text-lg text-slate-600">{benefits.description}</p>
            </div>
            <ul className="divide-y divide-slate-200">
              {benefits.items.map((item) => (
                <li key={item.title} className="py-6 first:pt-0 last:pb-0">
                  <h3 className="text-xl font-bold text-indigo-700">{item.title}</h3>
                  <p className="mt-1.5 text-slate-600">{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <ServiceExtras content={content} />
      </main>
    </>
  );
}
