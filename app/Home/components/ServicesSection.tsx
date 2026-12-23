"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import LottiePlayer from "../../components/LottiePlayer";
import Tilt from "../../components/Tilt";
import ServiceVisual, { type VisualKind } from "../../components/service/ServiceVisual";

type Service = {
  title: string;
  description: string;
  bgColor: string;
  link: string;
} & ({ animation: string } | { visual: VisualKind });

const services: Service[] = [
  {
    title: "AI Digital Marketing",
    description:
      "SEO, AI search visibility, content, and paid ads planned and measured together.",
    visual: "marketing",
    bgColor: "bg-indigo-50 hover:border-indigo-300",
    link: "/services/ai-digital-marketing",
  },
  {
    title: "AI Automation",
    description:
      "n8n workflows, chatbots, and CRM connections that take repetitive work off your team.",
    visual: "automation",
    bgColor: "bg-emerald-50 hover:border-emerald-300",
    link: "/services/ai-automation",
  },
  {
    title: "Cybersecurity",
    description:
      "Audits, hardening, malware cleanup, and authorized testing for sites, servers, and APIs.",
    visual: "security",
    bgColor: "bg-sky-50 hover:border-sky-300",
    link: "/services/cybersecurity",
  },
  {
    title: "Mobile App Development",
    description:
      "iOS and Android apps with the backend, admin panel, and store launch included.",
    visual: "mobile",
    bgColor: "bg-cyan-50 hover:border-cyan-300",
    link: "/services/mobile-app-development",
  },
  {
    title: "AI Agents & Assistants",
    description:
      "Assistants that answer from your documents and take approved actions in your tools.",
    visual: "agent",
    bgColor: "bg-purple-50 hover:border-purple-300",
    link: "/services/ai-agents",
  },
  {
    title: "E-commerce Development",
    description:
      "Online stores with quick checkout, local payments, and simple order management.",
    visual: "commerce",
    bgColor: "bg-blue-50 hover:border-blue-300",
    link: "/services/ecommerce-development",
  },
  {
    title: "UI/UX Design",
    description:
      "Research, prototypes, and polished interfaces that people understand right away.",
    visual: "design",
    bgColor: "bg-pink-50 hover:border-pink-300",
    link: "/services/ui-ux-design",
  },
  {
    title: "Cloud & DevOps",
    description:
      "Hosting, automatic deployments, and monitoring that keep your product running.",
    visual: "cloud",
    bgColor: "bg-indigo-50 hover:border-indigo-300",
    link: "/services/cloud-devops",
  },
  {
    title: "USA Business Setup",
    description:
      "LLC formation, EIN, registered agent, and bank account support to set up your US company properly.",
    animation: "/animation/business.json",
    bgColor: "bg-blue-50 hover:border-blue-300",
    link: "/services/business-setup",
  },
  {
    title: "Web Design & Development",
    description:
      "Fast, responsive websites built with React, Next.js, and Tailwind CSS to grow your brand.",
    animation: "/animation/webdev.json",
    bgColor: "bg-rose-50 hover:border-rose-300",
    link: "/services/web-development",
  },
  {
    title: "Software Development",
    description:
      "Scalable, secure web and mobile applications tailored to your business goals.",
    animation: "/animation/software.json",
    bgColor: "bg-amber-50 hover:border-amber-300",
    link: "/services/software-development",
  },
  {
    title: "Digital Marketing",
    description:
      "ROI-focused SEO, social media, and paid campaigns that drive leads and revenue.",
    animation: "/animation/marketing.json",
    bgColor: "bg-violet-50 hover:border-violet-300",
    link: "/services/digital-marketing",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="bg-white px-4 py-16 text-slate-900 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-indigo-600">
            What We Do
          </span>
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">Our Services</h2>
          <p className="mt-4 text-slate-600 sm:text-lg">
            One team to automate your work, protect your systems, build your product, and bring in customers.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (index % 4) * 0.08 }}
            >
              <Tilt className="h-full">
              <Link
                href={service.link}
                className={`group flex h-full flex-col items-center rounded-3xl border border-transparent p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl sm:p-8 ${service.bgColor}`}
              >
                <div className="mb-4 w-36 sm:w-40">
                  {"visual" in service ? <ServiceVisual kind={service.visual} /> : <LottiePlayer src={service.animation} />}
                </div>
                <h3 className="mb-2 text-lg font-bold sm:text-xl">{service.title}</h3>
                <p className="mb-6 text-sm leading-relaxed text-slate-700 sm:text-base">{service.description}</p>
                <span className="mt-auto inline-flex items-center gap-2 font-semibold text-indigo-700">
                  Learn More
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
