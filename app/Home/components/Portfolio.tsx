import ProjectCard from "../../components/service/ProjectCard";
import Reveal from "../../components/Reveal";
import { projects } from "../../lib/projects";

export default function Portfolio() {
  return (
    <section id="portfolio" className="border-t border-slate-100 bg-slate-50 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">Featured Projects</h2>
          <p className="mt-4 text-slate-600 sm:text-lg">Real products from our team, from fintech to online retail.</p>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {Object.values(projects).map((project, index) => (
            <Reveal key={project.name} delay={index * 0.1}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
