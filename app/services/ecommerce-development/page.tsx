import type { Metadata } from "next";
import ServicePage, { serviceMetadata } from "../../components/service/ServicePage";
import StoreCalculator from "../../components/service/StoreCalculator";
import VisualCard from "../../components/service/VisualCard";
import { ecommerce } from "../../lib/service-content";

export const metadata: Metadata = serviceMetadata(ecommerce);

export default function EcommerceDevelopmentPage() {
  return (
    <ServicePage content={ecommerce} visual={<VisualCard kind="commerce" />}>
      <StoreCalculator />
    </ServicePage>
  );
}
