import Link from "next/link";
import { ArrowRight, Code2, MessageCircle, Rocket, ShieldCheck } from "lucide-react";
import CtaBanner from "../Home/components/CtaBanner";
import ProjectCard from "../components/service/ProjectCard";
import Reveal from "../components/Reveal";
import { projects } from "../lib/projects";
import { serviceGroups, serviceLinks, siteConfig, whatsappUrl } from "../lib/site";

const stats = [
  { value: siteConfig.stats.satisfaction, label: "Client Satisfaction" },
  { value: siteConfig.stats.projects, label: "Projects Delivered" },
  { value: siteConfig.stats.support, label: "WhatsApp Support" },
  { value: String(serviceLinks.length), label: "Services" },
];

const principles = [
  { title: "Build it properly", description: "Clean code and tested releases, so your product is easy to change later.", icon: Code2, color: "bg-blue-600" },
  { title: "Measure before guessing", description: "Campaigns and designs are judged by what people do, and adjusted when the numbers say so.", icon: Rocket, color: "bg-violet-600" },
  { title: "Protect it from the start", description: "Security and backups are part of the plan, not an extra you hear about after a problem.", icon: ShieldCheck, color: "bg-cyan-700" },
];

export default function AboutClient() {
  return (
    <main className="overflow-clip bg-white text-slate-900">
      <section className="relative bg-linear-to-br from-blue-50 via-white to-indigo-50 px-5 pb-16 pt-28 sm:pb-24 sm:pt-36 md:px-10">
        <div aria-hidden="true" className="absolute -left-20 top-20 h-80 w-80 rounded-full bg-blue-200/40 blur-3xl" />
        <div aria-hidden="true" className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-violet-200/40 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div className="animate-fade-up">
            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl">
              We Build the Digital Side of{" "}
              <span className="bg-linear-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">Growing Businesses</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
              Raddsoft LLC helps companies launch, automate, market, and protect what they do online. We also build and run products of our own, so we know both sides of the work.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/#services" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-indigo-200 transition-transform hover:-translate-y-0.5">
                See Our Services <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a
                href={whatsappUrl("Hello Raddsoft LLC, I would like to know more about your company.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-7 py-3.5 font-semibold text-emerald-800 hover:bg-emerald-100"
              >
                <MessageCircle size={18} aria-hidden="true" /> Talk to Us
              </a>
            </div>
          </div>

          <div className="space-y-4">
            {serviceGroups.map((group, index) => (
              <div
                key={group.title}
                className={`rounded-3xl border border-white bg-white/75 p-5 shadow-xl shadow-indigo-100 backdrop-blur-xl sm:p-6 ${["lg:mr-16", "lg:mx-8", "lg:ml-16"][index]}`}
              >
                <h2 className="font-bold text-indigo-700">{group.title}</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="inline-flex min-h-10 items-center rounded-xl bg-indigo-50 px-3.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-indigo-600 hover:text-white">
                        {link.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-linear-to-r from-slate-900 via-indigo-950 to-slate-900 px-5 py-12 text-white md:px-10">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-indigo-200">{stat.label}</dt>
              <dd className="text-4xl font-extrabold text-cyan-300 sm:text-5xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="px-5 py-16 sm:py-24 md:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.5fr]">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:sticky lg:top-32 lg:self-start">Three Habits Behind Our Work</h2>
          <ul className="space-y-4">
            {principles.map(({ title, description, icon: Icon, color }, index) => (
              <li key={title}>
                <Reveal delay={index * 0.08}>
                  <div className="flex flex-col gap-5 rounded-3xl border border-slate-200 bg-slate-50 p-6 transition-colors hover:border-indigo-300 sm:flex-row sm:items-center sm:p-8">
                    <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-white ${color}`}><Icon size={26} aria-hidden="true" /></span>
                    <div>
                      <h3 className="text-xl font-bold">{title}</h3>
                      <p className="mt-1.5 leading-relaxed text-slate-600">{description}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-slate-200/60 bg-slate-50 px-5 py-16 sm:py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Products From Our Team</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[projects.nezopay, projects.scanner].map((project) => <ProjectCard key={project.name} project={project} />)}
          </div>
        </div>
      </section>

      <div className="pt-16 sm:pt-24">
        <CtaBanner title="Tell Us What You Are Building" description="Share the idea, the problem, or the deadline. We will reply with honest next steps." />
      </div>
    </main>
  );
}
