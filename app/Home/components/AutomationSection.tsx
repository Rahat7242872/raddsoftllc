import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AutomationDemo from "../../components/service/AutomationDemo";

export default function AutomationSection() {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-slate-900 via-indigo-950 to-slate-950 px-4 py-16 text-white sm:px-6 sm:py-24">
      <div aria-hidden="true" className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
      <div aria-hidden="true" className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-10 grid items-end gap-6 lg:grid-cols-[1.5fr_1fr]">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
            Watch AI Handle the Work Between Your Tools
          </h2>
          <div>
            <p className="text-indigo-100 sm:text-lg">
              A lead, a support email, or an abandoned cart can start a workflow that runs on its own and calls in a person when it matters.
            </p>
            <Link href="/services/ai-automation" className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-cyan-300 hover:text-white">
              Explore AI Automation <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <AutomationDemo />
      </div>
    </section>
  );
}
