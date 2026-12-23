import type { Metadata } from "next";
import SearchSurfaces from "../../components/service/SearchSurfaces";
import ServicePage, { serviceMetadata } from "../../components/service/ServicePage";
import VisualCard from "../../components/service/VisualCard";
import { aiMarketing } from "../../lib/service-content";

export const metadata: Metadata = serviceMetadata(aiMarketing);

export default function AiDigitalMarketingPage() {
  return (
    <ServicePage
      content={aiMarketing}
      visual={<VisualCard kind="marketing" />}
    >
      <SearchSurfaces />
    </ServicePage>
  );
}
