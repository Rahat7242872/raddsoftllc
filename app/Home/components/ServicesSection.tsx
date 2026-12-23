"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Tilt from "../../components/Tilt";
import ChoiceGroup from "../../components/service/ChoiceGroup";
import ServiceVisual, { type VisualKind } from "../../components/service/ServiceVisual";
import { serviceGroups } from "../../lib/site";

type Service = { title: string; description: string; visual: VisualKind; bgColor: string; link: string };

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
    visual: "business",
    bgColor: "bg-blue-50 hover:border-blue-300",
    link: "/services/business-setup",
  },
  {
    title: "Web Design & Development",
    description:
      "Fast, responsive websites built with React, Next.js, and Tailwind CSS to grow your brand.",
    visual: "web",
    bgColor: "bg-rose-50 hover:border-rose-300",
    link: "/services/web-development",
  },
  {
    title: "Software Development",
    description:
      "Scalable, secure web and mobile applications tailored to your business goals.",
    visual: "software",
    bgColor: "bg-amber-50 hover:border-amber-300",
    link: "/services/software-development",
  },
  {
    title: "Digital Marketing",
    description:
      "ROI-focused SEO, social media, and paid campaigns that drive leads and revenue.",
    visual: "social",
    bgColor: "bg-violet-50 hover:border-violet-300",
    link: "/services/digital-marketing",
  },
];

const filters = [{ value: "all", label: "All" }, ...serviceGroups.map((group) => ({ value: group.title as string, label: group.title as string }))];

export default function ServicesSection() {
  const [filter, setFilter] = useState("all");
  const group = serviceGroups.find((item) => item.title === filter);
  const visible = group ? services.filter((service) => group.links.some((link) => link.href === service.link)) : services;

  return (
    <section id="services" className="bg-white px-4 py-16 text-slate-900 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">Our Services</h2>
            <p className="mt-4 text-slate-600 sm:text-lg">
              One team to automate your work, protect your systems, build your product, and bring in customers.
            </p>
          </div>
          <ChoiceGroup label="Filter services" options={filters} value={filter} onChange={setFilter} />
        </div>

        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((service) => (
              <motion.li
                key={service.link}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35 }}
              >
                <Tilt className="h-full">
                  <Link
                    href={service.link}
                    className={`group flex h-full items-center gap-4 rounded-2xl border border-transparent p-4 shadow-sm transition-shadow duration-300 hover:shadow-xl sm:flex-col sm:rounded-3xl sm:p-8 sm:text-center ${service.bgColor}`}
                  >
                    <div className="w-20 shrink-0 sm:mb-2 sm:w-40">
                      <ServiceVisual kind={service.visual} />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <h3 className="font-bold sm:text-xl">{service.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-700 sm:mt-2 sm:text-base">{service.description}</p>
                      <span className="mt-auto hidden items-center justify-center gap-2 pt-6 font-semibold text-indigo-700 sm:inline-flex">
                        Learn More
                        <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </div>
                    <ArrowRight size={18} className="shrink-0 text-indigo-700 sm:hidden" aria-hidden="true" />
                  </Link>
                </Tilt>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </section>
  );
}
