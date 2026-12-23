import type { Metadata } from "next";
import LaunchChecklist from "../../components/service/LaunchChecklist";
import PackageFinder from "../../components/service/PackageFinder";
import PriceBuilder from "../../components/service/PriceBuilder";
import ServicePage, { serviceMetadata } from "../../components/service/ServicePage";
import { businessSetup } from "../../lib/core-services";

export const metadata: Metadata = serviceMetadata(businessSetup);

export default function BusinessSetupPage() {
  return (
    <ServicePage content={businessSetup} visual={<LaunchChecklist />}>
      <PackageFinder />
      <PriceBuilder />
    </ServicePage>
  );
}
