import type { Metadata } from "next";
import SecurityCheck from "../../components/service/SecurityCheck";
import ServicePage, { serviceMetadata } from "../../components/service/ServicePage";
import ServiceVisual from "../../components/service/ServiceVisual";
import SceneFrame from "../../components/three/SceneFrame";
import { cybersecurity } from "../../lib/service-content";

export const metadata: Metadata = serviceMetadata(cybersecurity);

export default function CybersecurityPage() {
  return (
    <ServicePage
      content={cybersecurity}
      visual={
        <SceneFrame
          scene="globe"
          label="A 3D globe behind a shield. Harmful traffic is stopped at a barrier while safe traffic passes through."
          fallback={<ServiceVisual kind="security" />}
        />
      }
    >
      <SecurityCheck />
    </ServicePage>
  );
}
