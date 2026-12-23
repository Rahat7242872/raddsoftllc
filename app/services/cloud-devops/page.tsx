import type { Metadata } from "next";
import ScalingDemo from "../../components/service/ScalingDemo";
import ServicePage, { serviceMetadata } from "../../components/service/ServicePage";
import VisualCard from "../../components/service/VisualCard";
import { cloudDevops } from "../../lib/service-content";

export const metadata: Metadata = serviceMetadata(cloudDevops);

export default function CloudDevopsPage() {
  return (
    <ServicePage content={cloudDevops} visual={<VisualCard kind="cloud" />}>
      <ScalingDemo />
    </ServicePage>
  );
}
