"use client";

import { motion } from "framer-motion";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF } from "react-icons/fa";
import ConsultationForm from "../components/ConsultationForm";
import { siteConfig } from "../lib/site";

export default function ContactClient() {
  const { address } = siteConfig;

  const contactItems = [
    {
      icon: Mail,
      title: "Email",
      content: (
        <a href={`mailto:${siteConfig.email}`} className="break-all hover:text-white">
          {siteConfig.email}
        </a>
      ),
    },
    {
      icon: Phone,
      title: "Phone",
      content: (
        <a href={siteConfig.phoneHref} className="hover:text-white">
          {siteConfig.phoneDisplay}
        </a>
      ),
    },
    ...(siteConfig.social.facebook
      ? [
          {
            icon: FaFacebookF,
            title: "Facebook",
            content: (
              <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                Visit our Facebook page
              </a>
            ),
          },
        ]
      : []),
    {
      icon: MapPin,
      title: "Address",
      content: (
        <address className="not-italic">
          {address.street}
          <br />
          {address.city}, {address.region} {address.postalCode}
        </address>
      ),
    },
    {
      icon: Clock,
      title: "Business Hours",
      content: (
        <>
          Monday - Friday
          <br />
          9:00 AM - 6:00 PM
        </>
      ),
    },
  ];

  return (
    <main className="relative overflow-hidden bg-slate-50 px-4 pb-16 pt-28 sm:px-6 sm:pb-24 sm:pt-36">
      <div aria-hidden="true" className="absolute left-0 top-0 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
      <div aria-hidden="true" className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-indigo-400/20 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-4xl animate-fade-up text-center sm:mb-16">
          <span className="inline-flex rounded-full bg-indigo-100 px-4 py-2 text-xs font-semibold text-indigo-700 sm:text-sm">
            CONTACT RADDSOFT LLC
          </span>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
            Let&apos;s Build Your Next
            <span className="block bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text pb-1 text-transparent">
              Digital Success Story
            </span>
          </h1>
          <p className="mt-5 text-base text-slate-600 sm:text-lg">
            AI automation, digital marketing, cybersecurity, web and mobile development, and USA business setup.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-5 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="h-full rounded-3xl bg-linear-to-br from-blue-600 to-indigo-700 p-6 text-white shadow-2xl sm:p-10">
              <h2 className="mb-3 text-2xl font-bold sm:text-3xl">Get In Touch</h2>
              <p className="mb-8 text-blue-100 sm:mb-10">
                We&apos;re here to help you launch and grow your business globally.
              </p>

              <div className="space-y-6 sm:space-y-8">
                {contactItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex gap-4">
                      <Icon className="h-6 w-6 shrink-0" aria-hidden="true" />
                      <div className="min-w-0">
                        <h3 className="font-semibold">{item.title}</h3>
                        <div className="text-blue-100">{item.content}</div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-10 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white/10 p-4 backdrop-blur sm:p-5">
                  <p className="text-2xl font-bold">{siteConfig.stats.clients}</p>
                  <p className="text-sm text-blue-100">Clients Served</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-4 backdrop-blur sm:p-5">
                  <p className="text-2xl font-bold">{siteConfig.stats.support}</p>
                  <p className="text-sm text-blue-100">WhatsApp Support</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <div className="relative h-full rounded-3xl bg-white p-6 shadow-2xl sm:p-10">
              <h2 className="mb-2 text-2xl font-bold text-slate-900 sm:text-3xl">Send Us A Message</h2>
              <p className="mb-7 text-sm text-slate-600">
                Your message opens in WhatsApp, ready to send to our team.
              </p>

              <ConsultationForm />
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
