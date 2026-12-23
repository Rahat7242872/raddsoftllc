import type { Metadata } from "next";
import AboutClient from "./about";
import JsonLd from "../components/JsonLd";
import { breadcrumbSchema, createMetadata } from "../lib/seo";

export const metadata: Metadata = createMetadata({
  title: "About Us",
  description:
    "Meet Raddsoft LLC, the team behind NezoPay and Lurive. We build AI, software, and secure websites, and help founders set up US companies.",
  path: "/about",
  keywords: ["about Raddsoft LLC", "digital agency", "software development agency", "business setup partner"],
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <AboutClient />
    </>
  );
}
