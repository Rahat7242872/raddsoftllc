import type { Metadata } from "next";
import BudgetPlanner from "../../components/service/BudgetPlanner";
import VisualCard from "../../components/service/VisualCard";
import ServicePage, { serviceMetadata } from "../../components/service/ServicePage";
import { digitalMarketing } from "../../lib/core-services";

export const metadata: Metadata = serviceMetadata(digitalMarketing);

export default function DigitalMarketingPage() {
  return (
    <ServicePage content={digitalMarketing} visual={<VisualCard kind="social" />}>
      <BudgetPlanner />
    </ServicePage>
  );
}
