"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import type { IconType } from "react-icons";
import {
  SiCloudflare, SiDocker, SiGoogleads, SiGoogleanalytics, SiHubspot, SiMeta, SiMongodb, SiN8N, SiNextdotjs,
  SiNodedotjs, SiPostgresql, SiReact, SiShopify, SiStripe, SiTailwindcss, SiTypescript, SiWhatsapp, SiWordpress,
} from "react-icons/si";

const tools: { name: string; icon: IconType }[] = [
  { name: "Next.js", icon: SiNextdotjs },
  { name: "React", icon: SiReact },
  { name: "n8n", icon: SiN8N },
  { name: "Cloudflare", icon: SiCloudflare },
  { name: "Google Ads", icon: SiGoogleads },
  { name: "WhatsApp", icon: SiWhatsapp },
  { name: "TypeScript", icon: SiTypescript },
  { name: "WordPress", icon: SiWordpress },
  { name: "Meta Ads", icon: SiMeta },
  { name: "Stripe", icon: SiStripe },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "HubSpot", icon: SiHubspot },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Google Analytics", icon: SiGoogleanalytics },
  { name: "Shopify", icon: SiShopify },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "MongoDB", icon: SiMongodb },
  { name: "Docker", icon: SiDocker },
];

export default function TechEcosystem() {
  const [paused, setPaused] = useState(false);

  return (
    <section aria-labelledby="ecosystem-title" className="border-y border-slate-100 bg-white py-10">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-6">
        <h2 id="ecosystem-title" className="font-semibold text-slate-700">Technologies and platforms we work with</h2>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? "Play the scrolling list" : "Pause the scrolling list"}
          className="rounded-lg p-3.5 text-slate-500 hover:bg-slate-100 hover:text-indigo-700 motion-reduce:hidden"
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      </div>
      <div className="mt-6 overflow-hidden mask-x-from-90% motion-reduce:mask-none">
        <div
          className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:w-auto"
          style={paused ? { animationPlayState: "paused" } : undefined}
        >
          {[false, true].map((copy) => (
            <ul
              key={String(copy)}
              aria-hidden={copy || undefined}
              className={`flex shrink-0 gap-4 pr-4 motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:px-5 ${copy ? "motion-reduce:hidden" : ""}`}
            >
              {tools.map(({ name, icon: Icon }) => (
                <li key={name} className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-slate-50 px-5 py-3 font-semibold text-slate-700">
                  <Icon size={22} className="text-indigo-600" aria-hidden="true" /> {name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
