import Tilt from "../Tilt";
import ServiceVisual, { type VisualKind } from "./ServiceVisual";

/** Hero illustration on a glass card that tilts with the mouse, framed by a slowly turning light. */
export default function VisualCard({ kind }: { kind: VisualKind }) {
  return (
    <Tilt max={10}>
      <div className="relative overflow-hidden rounded-3xl p-0.5 shadow-xl shadow-indigo-200/60">
        <div
          aria-hidden="true"
          className="absolute -inset-1/2 animate-aurora bg-[conic-gradient(from_0deg,transparent_0_55%,var(--color-blue-500),var(--color-violet-500),var(--color-cyan-400),transparent)]"
        />
        <div className="relative rounded-[1.4rem] bg-linear-to-br from-white to-indigo-50 p-6 sm:p-8">
          <ServiceVisual kind={kind} />
        </div>
      </div>
    </Tilt>
  );
}
