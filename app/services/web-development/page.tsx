import type { Metadata } from "next";
import LayerStack from "../../components/service/LayerStack";
import ProjectShowcase from "../../components/service/ProjectShowcase";
import ResponsivePreview from "../../components/service/ResponsivePreview";
import ServicePage, { serviceMetadata } from "../../components/service/ServicePage";
import { webDevelopment } from "../../lib/core-services";

export const metadata: Metadata = serviceMetadata(webDevelopment);

export default function WebDevelopmentPage() {
  return (
    <ServicePage content={webDevelopment} visual={<LayerStack kind="web" />}>
      <ResponsivePreview />
      <ProjectShowcase />
    </ServicePage>
  );
}
