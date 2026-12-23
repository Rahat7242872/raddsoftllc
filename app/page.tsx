import Hero from "./Home/components/Hero";
import ServicesSection from "./Home/components/ServicesSection";
import ServiceBanners from "./Home/components/Servicebanner";
import Process from "./Home/components/Process";
import TechEcosystem from "./Home/components/TechEcosystem";
import AutomationSection from "./Home/components/AutomationSection";
import Industries from "./Home/components/Industries";
import Portfolio from "./Home/components/Portfolio";
import Testimonials from "./Home/components/Testimonials";
import About from "./Home/components/About";
import CtaBanner from "./Home/components/CtaBanner";
import type { Metadata } from "next";
import JsonLd from "./components/JsonLd";
import { createMetadata, portfolioSchema } from "./lib/seo";

export const metadata: Metadata = createMetadata({
  title: "AI Automation, Cybersecurity & USA LLC Formation | Raddsoft LLC",
  absoluteTitle: true,
  description:
    "AI agents and automation, digital marketing, cybersecurity, web and app development, and USA LLC formation with EIN support, all from one team.",
  path: "/",
  keywords: [
    "AI automation agency",
    "cybersecurity services",
    "AI digital marketing",
    "AI agent development",
    "ecommerce website development",
    "mobile app development",
    "UI/UX design services",
    "cloud and DevOps services",
    "USA LLC formation",
    "EIN registration",
    "US company for non-residents",
    "web development company",
    "software development",
    "digital marketing agency",
    "Raddsoft LLC",
  ],
});

export default function HomePage() {
  return (
    <main>
      <JsonLd data={portfolioSchema} />
      <Hero />
      <TechEcosystem />
      <ServicesSection />
      <AutomationSection />
      <About />
      <ServiceBanners />
      <Industries />
      <Portfolio />
      <Process />
      <Testimonials />
      <CtaBanner />
    </main>
  );
}
