import type { Metadata } from "next";
import AutomationDemo from "../../components/service/AutomationDemo";
import ServicePage, { serviceMetadata } from "../../components/service/ServicePage";
import VisualCard from "../../components/service/VisualCard";
import { aiAutomation } from "../../lib/service-content";

export const metadata: Metadata = serviceMetadata(aiAutomation);

export default function AiAutomationPage() {
  return (
    <ServicePage
      content={aiAutomation}
      visual={<VisualCard kind="automation" />}
    >
      <section className="bg-linear-to-br from-slate-900 via-indigo-950 to-slate-950 px-5 py-20 text-white md:px-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight md:text-4xl">See What a Workflow Does, Step by Step</h2>
          <p className="mb-10 mt-4 max-w-2xl text-lg text-indigo-100">Pick a situation your team handles every week.</p>
          <AutomationDemo />
        </div>
      </section>
    </ServicePage>
  );
}
