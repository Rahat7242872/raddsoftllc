import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { whatsappUrl } from "../../lib/site";

type CtaBannerProps = { title?: string; description?: string };

export default function CtaBanner({
  title = "Ready to Build Smarter?",
  description = "Get a free consultation and a clear plan for your automation, marketing, security, or product.",
}: CtaBannerProps) {
  return (
    <section className="bg-white px-4 pb-16 sm:px-6 sm:pb-24">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-linear-to-br from-blue-700 via-indigo-800 to-slate-950 px-6 py-14 text-white shadow-2xl sm:px-14 sm:py-20">
        <div aria-hidden="true" className="absolute -right-32 top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 opacity-40 sm:-right-10 sm:opacity-100">
          {[0, 15, 30].map((inset, index) => (
            <div
              key={inset}
              className="absolute animate-orbit rounded-full border border-white/20"
              style={{ inset: `${inset}%`, animationDuration: `${14 + index * 8}s`, animationDirection: index % 2 ? "reverse" : "normal" }}
            >
              <span className={`absolute left-1/2 top-0 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full ${["bg-cyan-300", "bg-violet-400", "bg-blue-300"][index]}`} />
            </div>
          ))}
          <div className="absolute inset-[42%] animate-pulse rounded-full bg-cyan-300/70 blur-xl" />
        </div>
        <div className="relative max-w-xl">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">{title}</h2>
          <p className="mt-4 text-indigo-100 sm:text-lg">{description}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Link href="/contact" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-bold text-indigo-900 transition-colors hover:bg-cyan-100">
              Free Consultation <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a
              href={whatsappUrl("Hello Raddsoft LLC, I would like a free consultation.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 font-bold text-slate-950 transition-colors hover:bg-emerald-400"
            >
              <FaWhatsapp size={20} aria-hidden="true" /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
