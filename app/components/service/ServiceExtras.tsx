import { CheckCircle2, ChevronDown } from "lucide-react";
import { projects } from "../../lib/projects";
import { faqSchema } from "../../lib/seo";
import type { ServiceExtrasContent } from "../../lib/service-content";
import ConsultationForm from "../ConsultationForm";
import JsonLd from "../JsonLd";
import Reveal from "../Reveal";
import ProjectCard from "./ProjectCard";

const headingClass = "text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl";

/** Process, deliverables, related work, FAQ, and quote form for one service. */
export default function ServiceExtras({ content }: { content: ServiceExtrasContent }) {
  const { process, deliverables, project, faqs, quote, formService } = content;

  return (
    <div className="overflow-clip bg-white text-slate-800">
      <JsonLd data={faqSchema(faqs)} />

      <section className="border-t border-slate-200/60 px-4 py-16 sm:px-6 sm:py-20 md:px-20">
        <div className="mx-auto max-w-7xl">
          <h2 className={`${headingClass} text-center`}>{process.title}</h2>
          <ol className="relative mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            <div aria-hidden="true" className="absolute left-[10%] right-[10%] top-6 hidden h-0.5 bg-linear-to-r from-blue-200 via-indigo-300 to-violet-200 lg:block" />
            {process.steps.map((step, index) => (
              <li key={step.title} className="relative">
                <Reveal delay={index * 0.08} className="flex gap-4 lg:flex-col lg:items-center lg:text-center">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-blue-600 to-indigo-600 font-bold text-white shadow-md shadow-indigo-500/20 ring-8 ring-white">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 lg:mt-3">{step.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{step.description}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-slate-200/60 bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 md:px-20">
        <div className={`mx-auto grid gap-8 ${project ? "max-w-6xl lg:grid-cols-2" : "max-w-4xl"}`}>
          <Reveal className="self-start rounded-3xl bg-linear-to-br from-slate-900 via-indigo-950 to-slate-950 p-6 text-white shadow-xl sm:p-10 lg:sticky lg:top-28">
            <h2 className="text-2xl font-extrabold tracking-tight md:text-3xl">{deliverables.title}</h2>
            <ul className={`mt-8 grid gap-4 ${project ? "" : "sm:grid-cols-2"}`}>
              {deliverables.items.map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate-200">
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-cyan-400" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          {project && (
            <Reveal delay={0.1}>
              <ProjectCard project={projects[project]} />
            </Reveal>
          )}
        </div>
      </section>

      <section id="quote" className="border-t border-slate-200/60 px-4 py-16 sm:px-6 sm:py-20 md:px-20">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
          <div>
            <h2 className={headingClass}>Common Questions</h2>
            <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
              {faqs.map((faq) => (
                <details key={faq.question} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold text-slate-900 hover:text-indigo-700 [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <ChevronDown size={18} className="shrink-0 text-indigo-600 transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="pb-5 pr-8 leading-relaxed text-slate-600">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
          <div className="relative rounded-3xl border border-slate-100 bg-white p-5 shadow-2xl shadow-indigo-100 sm:p-10">
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">{quote.title}</h2>
            <p className="mb-7 mt-2 text-sm leading-relaxed text-slate-600">{quote.description}</p>
            <ConsultationForm service={formService} />
          </div>
        </div>
      </section>
    </div>
  );
}
