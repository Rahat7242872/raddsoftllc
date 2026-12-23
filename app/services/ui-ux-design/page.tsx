import type { Metadata } from "next";
import BrandPlayground from "../../components/service/BrandPlayground";
import DesignSlider from "../../components/service/DesignSlider";
import ServicePage, { serviceMetadata } from "../../components/service/ServicePage";
import { uiux } from "../../lib/service-content";

export const metadata: Metadata = serviceMetadata(uiux);

export default function UiUxDesignPage() {
  return (
    <ServicePage content={uiux} visual={<DesignSlider />}>
      <BrandPlayground />
    </ServicePage>
  );
}
