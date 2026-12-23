export type VisualKind = "marketing" | "automation" | "security" | "mobile" | "agent" | "commerce" | "design" | "cloud";

const flow = "animate-dash [stroke-dasharray:4_6]";

function Marketing() {
  return (
    <>
      <rect x="24" y="30" width="152" height="140" rx="18" fill="#fff" stroke="#c7d2fe" strokeWidth="2" />
      <rect x="38" y="46" width="124" height="24" rx="12" fill="#eef2ff" />
      <circle cx="52" cy="58" r="5" fill="none" stroke="#4f46e5" strokeWidth="2.5" />
      <path d="m56 62 4 4" stroke="#4f46e5" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="66" y="55" width="54" height="6" rx="3" fill="#a5b4fc" />
      <rect x="44" y="124" width="18" height="30" rx="5" fill="#bfdbfe" />
      <rect x="72" y="110" width="18" height="44" rx="5" fill="#93c5fd" />
      <rect x="100" y="98" width="18" height="56" rx="5" fill="#6366f1" />
      <rect x="128" y="84" width="18" height="70" rx="5" fill="#4338ca" />
      <path d="M48 112c24-4 40-14 56-24 12-7 20-10 34-14" fill="none" stroke="#06b6d4" strokeWidth="3" strokeLinecap="round" className={flow} />
      <g className="animate-float">
        <circle cx="166" cy="42" r="20" fill="#7c3aed" />
        <path d="M166 30c1.6 7.4 4.6 10.4 12 12-7.400 1.600-10.400 4.600-12 12-1.600-7.400-4.600-10.400-12-12 7.400-1.600 10.400-4.600 12-12Z" fill="#fff" />
      </g>
    </>
  );
}

function Automation() {
  return (
    <>
      <g fill="none" stroke="#4f46e5" strokeWidth="3" strokeLinecap="round" className={flow}>
        <path d="M58 52c22 0 16 48 42 48" />
        <path d="M58 148c22 0 16-48 42-48" />
        <path d="M100 100c28 0 20-48 44-48" />
        <path d="M100 100c28 0 20 48 44 48" />
      </g>
      <g strokeWidth="2">
        <rect x="20" y="32" width="42" height="40" rx="12" fill="#fff" stroke="#bfdbfe" />
        <rect x="20" y="128" width="42" height="40" rx="12" fill="#fff" stroke="#a7f3d0" />
        <rect x="140" y="32" width="42" height="40" rx="12" fill="#fff" stroke="#ddd6fe" />
        <rect x="140" y="128" width="42" height="40" rx="12" fill="#fff" stroke="#a5f3fc" />
      </g>
      <path d="M31 46h20M31 52h20M31 58h12" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
      <path d="M31 141h20v12H41l-6 5v-5h-4z" fill="#10b981" />
      <path d="M151 45h20v14h-20zM151 45l10 8 10-8" fill="none" stroke="#7c3aed" strokeWidth="2.500" strokeLinejoin="round" />
      <path d="m152 148 6 6 12-12" fill="none" stroke="#0891b2" strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round" />
      <g className="animate-float">
        <rect x="74" y="74" width="52" height="52" rx="17" fill="#4338ca" />
        <rect x="86" y="90" width="28" height="21" rx="7" fill="#fff" />
        <circle cx="95" cy="100" r="2.800" fill="#4338ca" />
        <circle cx="105" cy="100" r="2.800" fill="#4338ca" />
        <path d="M100 90v-6" stroke="#fff" strokeWidth="2.500" strokeLinecap="round" />
        <circle cx="100" cy="82" r="2.500" fill="#67e8f9" />
      </g>
    </>
  );
}

function Security() {
  return (
    <>
      <circle cx="100" cy="100" r="80" fill="#eef2ff" />
      <g className="origin-center animate-orbit">
        <circle cx="100" cy="100" r="80" fill="none" stroke="#a5b4fc" strokeWidth="2" strokeDasharray="6 10" />
        <circle cx="100" cy="20" r="7" fill="#06b6d4" />
        <circle cx="169" cy="140" r="6" fill="#7c3aed" />
        <circle cx="31" cy="140" r="6" fill="#2563eb" />
      </g>
      <circle cx="100" cy="100" r="60" fill="#e0e7ff" />
      <g className="animate-float">
        <path d="M100 52c12 9 25 13 38 14 3 36-10 66-38 84-28-18-41-48-38-84 13-1 26-5 38-14Z" fill="#4338ca" />
        <path d="M100 52c12 9 25 13 38 14 3 36-10 66-38 84Z" fill="#2563eb" />
        <path d="m83 101 12 12 23-25" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  );
}

function Mobile() {
  return (
    <>
      <circle cx="100" cy="100" r="78" fill="#cffafe" opacity=".6" />
      <rect x="62" y="22" width="76" height="156" rx="16" fill="#1e1b4b" />
      <rect x="68" y="29" width="64" height="142" rx="11" fill="#fff" />
      <rect x="90" y="33" width="20" height="5" rx="2.500" fill="#1e1b4b" />
      <rect x="75" y="46" width="50" height="34" rx="8" fill="#4f46e5" />
      <path d="M82 70c8-14 14 2 20-8s10-4 16-8" fill="none" stroke="#67e8f9" strokeWidth="3" strokeLinecap="round" />
      <rect x="75" y="87" width="23" height="26" rx="7" fill="#dbeafe" />
      <rect x="102" y="87" width="23" height="26" rx="7" fill="#ede9fe" />
      <rect x="75" y="121" width="50" height="6" rx="3" fill="#cbd5e1" />
      <rect x="75" y="132" width="34" height="6" rx="3" fill="#e2e8f0" />
      <rect x="75" y="147" width="50" height="15" rx="7.500" fill="#2563eb" />
      <g className="animate-float">
        <rect x="122" y="60" width="58" height="28" rx="12" fill="#fff" stroke="#bae6fd" strokeWidth="2" />
        <circle cx="137" cy="74" r="6" fill="#10b981" />
        <rect x="148" y="70" width="22" height="7" rx="3.500" fill="#cbd5e1" />
      </g>
    </>
  );
}

function Agent() {
  return (
    <>
      <circle cx="100" cy="104" r="74" fill="#ede9fe" />
      <g className="origin-center animate-orbit">
        <circle cx="100" cy="100" r="84" fill="none" stroke="#c4b5fd" strokeWidth="2" strokeDasharray="4 9" />
        <circle cx="100" cy="16" r="7" fill="#7c3aed" />
        <circle cx="100" cy="184" r="5" fill="#06b6d4" />
      </g>
      <rect x="56" y="74" width="88" height="72" rx="26" fill="#4338ca" />
      <rect x="66" y="86" width="68" height="40" rx="18" fill="#1e1b4b" />
      <g className="animate-blink" style={{ transformOrigin: "100px 106px" }}>
        <rect x="80" y="98" width="9" height="16" rx="4.5" fill="#67e8f9" />
        <rect x="111" y="98" width="9" height="16" rx="4.5" fill="#67e8f9" />
      </g>
      <path d="M100 74V60" stroke="#4338ca" strokeWidth="5" strokeLinecap="round" />
      <circle cx="100" cy="55" r="7" fill="#06b6d4" />
      <path d="M92 136h16" stroke="#a5b4fc" strokeWidth="4" strokeLinecap="round" />
      <g className="animate-float">
        <path d="M128 32h44a10 10 0 0 1 10 10v18a10 10 0 0 1-10 10h-26l-11 10V70h-7a10 10 0 0 1-10-10V42a10 10 0 0 1 10-10Z" fill="#fff" stroke="#c4b5fd" strokeWidth="2" />
        <circle cx="137" cy="51" r="4" fill="#7c3aed" />
        <circle cx="150" cy="51" r="4" fill="#4f46e5" />
        <circle cx="163" cy="51" r="4" fill="#06b6d4" />
      </g>
    </>
  );
}

function Commerce() {
  return (
    <>
      <rect x="26" y="46" width="148" height="112" rx="16" fill="#fff" stroke="#c7d2fe" strokeWidth="2" />
      <path d="M26 74V60a14 14 0 0 1 14-14h120a14 14 0 0 1 14 14v14a12.300 12.300 0 0 1-24.700 0 12.300 12.300 0 0 1-24.600 0 12.300 12.300 0 0 1-24.700 0 12.300 12.300 0 0 1-24.700 0 12.300 12.300 0 0 1-24.600 0A12.300 12.300 0 0 1 26 74Z" fill="#4f46e5" />
      <rect x="40" y="98" width="34" height="46" rx="8" fill="#dbeafe" />
      <rect x="83" y="98" width="34" height="46" rx="8" fill="#ede9fe" />
      <rect x="126" y="98" width="34" height="46" rx="8" fill="#cffafe" />
      <path d="M50 112h14v14H50z" fill="#2563eb" />
      <circle cx="100" cy="119" r="8" fill="#7c3aed" />
      <path d="m143 111 9 16h-18z" fill="#0891b2" />
      <path d="M47 135h20M90 135h20M133 135h20" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      <path d="M22 174h156" stroke="#a5b4fc" strokeWidth="3" strokeLinecap="round" className={flow} />
      <g className="animate-float">
        <circle cx="160" cy="42" r="23" fill="#10b981" />
        <path d="M149 36h22l-2.500 17h-17zM154 36a6 6 0 0 1 12 0" fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
      </g>
    </>
  );
}

function Design() {
  return (
    <>
      <rect x="24" y="36" width="140" height="116" rx="16" fill="#fff" stroke="#fbcfe8" strokeWidth="2" />
      <rect x="36" y="50" width="54" height="42" rx="10" fill="#7c3aed" />
      <path d="M40 88l14-18 10 11 8-8 14 15" fill="none" stroke="#ddd6fe" strokeWidth="3" strokeLinejoin="round" />
      <path d="M102 56h48M102 68h36M102 80h42" stroke="#cbd5e1" strokeWidth="6" strokeLinecap="round" />
      <circle cx="46" cy="116" r="9" fill="#2563eb" />
      <circle cx="70" cy="116" r="9" fill="#06b6d4" />
      <circle cx="94" cy="116" r="9" fill="#f43f5e" />
      <path d="M36 138h70" stroke="#e2e8f0" strokeWidth="6" strokeLinecap="round" />
      <rect x="110" y="102" width="46" height="38" rx="8" fill="none" stroke="#4f46e5" strokeWidth="2.500" className={flow} />
      <g className="animate-float">
        <path d="m142 126 38 15-16 6-7 16z" fill="#1e1b4b" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
      </g>
    </>
  );
}

function CloudVisual() {
  return (
    <>
      <g fill="none" stroke="#4f46e5" strokeWidth="3" strokeLinecap="round" className={flow}>
        <path d="M100 104v36" />
        <path d="M78 104c0 22-36 14-36 36" />
        <path d="M122 104c0 22 36 14 36 36" />
      </g>
      <g className="animate-float">
        <path d="M62 108a30 30 0 0 1-3-59.800A44 44 0 0 1 143 46a31 31 0 0 1-2 62Z" fill="#2563eb" />
        <path d="M62 108a30 30 0 0 1-3-59.800A44 44 0 0 1 100 22v86Z" fill="#3b82f6" />
        <path d="M100 90V56m-15 14 15-15 15 15" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {[42, 100, 158].map((x, i) => (
        <g key={x}>
          <rect x={x - 23} y="140" width="46" height="38" rx="10" fill="#1e1b4b" />
          <path d={`M${x - 3} 152h16M${x - 3} 166h16`} stroke="#818cf8" strokeWidth="4" strokeLinecap="round" />
          <circle cx={x - 12} cy="152" r="3.500" fill="#34d399" className="animate-pulse" style={{ animationDelay: `${i * 300}ms` }} />
          <circle cx={x - 12} cy="166" r="3.500" fill="#67e8f9" />
        </g>
      ))}
    </>
  );
}

const visuals = { marketing: Marketing, automation: Automation, security: Security, mobile: Mobile, agent: Agent, commerce: Commerce, design: Design, cloud: CloudVisual };

/** Decorative animated illustration. Global CSS stops the motion for reduced-motion visitors. */
export default function ServiceVisual({ kind }: { kind: VisualKind }) {
  const Visual = visuals[kind];
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className="aspect-square w-full">
      <Visual />
    </svg>
  );
}
