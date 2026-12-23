import type { Metadata } from "next";
import AgentChat from "../../components/service/AgentChat";
import ServicePage, { serviceMetadata } from "../../components/service/ServicePage";
import VisualCard from "../../components/service/VisualCard";
import { aiAgents } from "../../lib/service-content";

export const metadata: Metadata = serviceMetadata(aiAgents);

export default function AiAgentsPage() {
  return (
    <ServicePage content={aiAgents} visual={<VisualCard kind="agent" />}>
      <AgentChat />
    </ServicePage>
  );
}
