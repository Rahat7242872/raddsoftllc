import type { Metadata } from "next";
import IndustryExplorer from "../../components/service/IndustryExplorer";
import LayerStack from "../../components/service/LayerStack";
import RoleDashboard from "../../components/service/RoleDashboard";
import ServicePage, { serviceMetadata } from "../../components/service/ServicePage";
import { softwareDevelopment } from "../../lib/core-services";

export const metadata: Metadata = serviceMetadata(softwareDevelopment);

export default function SoftwareDevelopmentPage() {
  return (
    <ServicePage content={softwareDevelopment} visual={<LayerStack kind="software" />}>
      <RoleDashboard />
      <IndustryExplorer />
    </ServicePage>
  );
}
