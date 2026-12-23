import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaWhatsapp } from "react-icons/fa";
import ConsultationForm from "../components/ConsultationForm";
import { siteConfig, whatsappUrl } from "../lib/site";
import CopyButton from "./CopyButton";

const nextSteps = [
  { title: "You send the message", description: "The form opens WhatsApp with everything filled in." },
  { title: "We ask a few questions", description: "Goals, budget, and timing, so we quote the right thing." },
  { title: "You get a clear plan", description: "Scope, price, and next steps in writing." },
];

export default function ContactPageContent() {
  const { address, social } = siteConfig;
  const channels = [
    { icon: Mail, title: "Email", href: `mailto:${siteConfig.email}`, text: siteConfig.email, color: "bg-blue-600" },
    { icon: Phone, title: "Phone", href: siteConfig.phoneHref, text: siteConfig.phoneDisplay, color: "bg-violet-600" },
  ];

  return (
    <main className="relative overflow-hidden bg-linear-to-b from-blue-50 via-white to-indigo-50 px-4 pb-16 pt-28 sm:px-6 sm:pb-24 sm:pt-36">
      <div aria-hidden="true" className="absolute -left-20 top-10 h-96 w-96 rounded-full bg-blue-300/25 blur-3xl" />
      <div aria-hidden="true" className="absolute -right-20 top-1/2 h-96 w-96 rounded-full bg-violet-300/25 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <div className="animate-fade-up">
            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
              Let&apos;s Talk About{" "}
              <span className="bg-linear-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">Your Project</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-600">
              A sentence or two is enough to begin. Choose whichever way of reaching us is easiest.
            </p>
          </div>

          <a
            href={whatsappUrl("Hello Raddsoft LLC, I have a question.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 flex items-center gap-4 rounded-3xl bg-linear-to-r from-emerald-600 to-teal-700 p-5 text-white shadow-xl shadow-emerald-200 transition-transform hover:-translate-y-0.5"
          >
            <span className="grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-white/20"><FaWhatsapp size={28} aria-hidden="true" /></span>
            <span>
              <span className="block text-lg font-bold">Chat on WhatsApp</span>
              <span className="block text-emerald-50">Usually the simplest way to start</span>
            </span>
          </a>

          <ul className="mt-4 space-y-3">
            {channels.map(({ icon: Icon, title, href, text, color }) => (
              <li key={title} className="flex items-center gap-4 rounded-2xl border border-white bg-white/80 p-3 pl-4 shadow-sm backdrop-blur">
                <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white ${color}`}><Icon size={20} aria-hidden="true" /></span>
                <a href={href} className="min-w-0 flex-1 py-1 hover:text-indigo-700">
                  <span className="block text-sm text-slate-600">{title}</span>
                  <span className="block break-words font-semibold text-slate-900">{text}</span>
                </a>
                <CopyButton value={text} label={`Copy ${title.toLowerCase()}`} />
              </li>
            ))}
          </ul>

          <div className="mt-6 grid gap-5 text-slate-700 sm:grid-cols-2">
            <div className="flex gap-3">
              <MapPin size={20} className="mt-0.5 shrink-0 text-indigo-600" aria-hidden="true" />
              <address className="not-italic">
                {address.street}
                <br />
                {address.city}, {address.region} {address.postalCode}
              </address>
            </div>
            <div className="flex gap-3">
              <Clock size={20} className="mt-0.5 shrink-0 text-indigo-600" aria-hidden="true" />
              <p>
                Monday - Friday
                <br />
                9:00 AM - 6:00 PM
              </p>
            </div>
            {social.facebook && (
              <a href={social.facebook} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-3 font-semibold text-indigo-700 hover:text-indigo-900">
                <FaFacebookF size={18} aria-hidden="true" /> Visit our Facebook page
              </a>
            )}
          </div>
        </div>

        <div className="relative self-start rounded-3xl border border-white bg-white p-5 shadow-2xl shadow-indigo-200/70 sm:p-10">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">Send Us a Message</h2>
          <p className="mb-7 mt-2 text-slate-600">It opens in WhatsApp, ready for you to send.</p>
          <ConsultationForm />
        </div>
      </div>

      <section className="relative mx-auto mt-16 max-w-7xl rounded-3xl bg-linear-to-br from-slate-900 via-indigo-950 to-slate-950 p-7 text-white sm:mt-24 sm:p-12">
        <h2 className="text-2xl font-extrabold sm:text-3xl">What Happens Next</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {nextSteps.map((step, index) => (
            <li key={step.title} className="border-l-2 border-cyan-300 pl-5">
              <h3 className="text-lg font-bold"><span className="text-cyan-300">{index + 1}.</span> {step.title}</h3>
              <p className="mt-1.5 text-indigo-100">{step.description}</p>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
