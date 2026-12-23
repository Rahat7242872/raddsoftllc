import { projects } from "../../lib/projects";
import Reveal from "../Reveal";
import ProjectCard from "./ProjectCard";

/** The websites we can link to. Shown on the web development page. */
export default function ProjectShowcase() {
  return (
    <section id="projects" className="border-t border-slate-200/60 bg-white px-5 py-20 md:px-20">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">Websites You Can Visit Today</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[projects.nezopay, projects.lurive, projects.fazuha].map((project, index) => (
            <Reveal key={project.name} delay={index * 0.08}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
