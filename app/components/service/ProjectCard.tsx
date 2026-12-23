import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { Project } from "../../lib/projects";
import ServiceVisual from "./ServiceVisual";

export default function ProjectCard({ project }: { project: Project }) {
  const linkClass =
    "mt-auto inline-flex items-center gap-1 pt-6 text-sm font-semibold text-indigo-700 transition-colors hover:text-indigo-900";
  const label = (
    <>
      {project.linkLabel} <ArrowUpRight size={16} aria-hidden="true" />
    </>
  );

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white text-left shadow-sm transition-shadow duration-300 hover:shadow-xl">
      <div className="relative aspect-3/2 overflow-hidden border-b border-slate-200/60 bg-linear-to-br from-cyan-50 via-blue-50 to-indigo-100">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.name} home page`}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="mx-auto flex h-full aspect-square p-4">
            <ServiceVisual kind="mobile" />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <p className="text-xs font-bold uppercase tracking-wide text-indigo-700">{project.category}</p>
        <h3 className="mt-2 text-xl font-bold text-slate-900">{project.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">{project.summary}</p>
        <ul className="mt-5 space-y-2">
          {project.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-sm text-slate-700">
              <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" />
              {feature}
            </li>
          ))}
        </ul>
        {project.external ? (
          <a href={project.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
            {label}
          </a>
        ) : (
          <Link href={project.href} className={linkClass}>
            {label}
          </Link>
        )}
      </div>
    </article>
  );
}
