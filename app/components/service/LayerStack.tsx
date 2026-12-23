import type { ReactNode } from "react";

const line = "rounded-full bg-current opacity-30";

const stacks: Record<"web" | "software", { name: string; className: string; body: ReactNode }[]> = {
  web: [
    {
      name: "Code",
      className: "bg-slate-950 text-cyan-300",
      body: (
        <div className="space-y-3">
          {["w-1/2", "w-4/5", "w-3/5", "w-2/3", "w-2/5"].map((width, i) => (
            <div key={width} className={`h-2.5 ${line} ${width}`} style={{ marginLeft: (i % 3) * 18 }} />
          ))}
        </div>
      ),
    },
    {
      name: "Structure",
      className: "bg-indigo-100/95 text-indigo-500",
      body: (
        <div className="grid grid-cols-3 gap-3">
          <div className="col-span-3 h-16 rounded-xl border-2 border-dashed border-current" />
          {[0, 1, 2].map((i) => <div key={i} className="h-14 rounded-xl border-2 border-dashed border-current" />)}
        </div>
      ),
    },
    {
      name: "Live site",
      className: "bg-white text-slate-500",
      body: (
        <div className="grid grid-cols-3 gap-3">
          <div className="col-span-3 flex h-16 items-center justify-between rounded-xl bg-linear-to-r from-blue-600 to-violet-600 px-4">
            <div className="h-2.5 w-24 rounded-full bg-white/80" />
            <div className="h-6 w-14 rounded-lg bg-cyan-300" />
          </div>
          {["bg-blue-100", "bg-violet-100", "bg-cyan-100"].map((bg) => <div key={bg} className={`h-14 rounded-xl ${bg}`} />)}
        </div>
      ),
    },
  ],
  software: [
    {
      name: "Data",
      className: "bg-slate-950 text-emerald-300",
      body: (
        <div className="grid grid-cols-4 gap-2.5">
          {Array.from({ length: 16 }, (_, i) => <div key={i} className={`h-5 rounded-md ${i < 4 ? "bg-emerald-400" : "bg-white/15"}`} />)}
        </div>
      ),
    },
    {
      name: "Rules",
      className: "bg-violet-600/95 text-white",
      body: (
        <svg viewBox="0 0 240 110" className="w-full" aria-hidden="true">
          <path d="M40 55h60M130 55c26 0 20-32 46-32M130 55c26 0 20 32 46 32" fill="none" stroke="#ddd6fe" strokeWidth="4" className="animate-dash [stroke-dasharray:4_6]" />
          <circle cx="32" cy="55" r="16" fill="#fff" />
          <rect x="98" y="37" width="36" height="36" rx="10" fill="#67e8f9" transform="rotate(45 116 55)" />
          <circle cx="190" cy="23" r="15" fill="#fff" />
          <circle cx="190" cy="87" r="15" fill="#fff" />
        </svg>
      ),
    },
    {
      name: "Interface",
      className: "bg-white text-slate-500",
      body: (
        <div className="flex h-28 items-end gap-3">
          <div className="h-full w-1/4 rounded-xl bg-indigo-100" />
          {["h-1/3", "h-1/2", "h-2/3", "h-full"].map((height) => (
            <div key={height} className={`flex-1 rounded-t-lg bg-linear-to-t from-blue-600 to-cyan-400 ${height}`} />
          ))}
        </div>
      ),
    },
  ],
};

/** Isometric view of a product pulled apart into layers. Hovering spreads the layers. */
export default function LayerStack({ kind }: { kind: "web" | "software" }) {
  return (
    <div
      role="img"
      aria-label={`Layers of a finished product: ${stacks[kind].map((layer) => layer.name.toLowerCase()).join(", ")}`}
      className="group relative aspect-square w-full [--gap:62px] hover:[--gap:92px] sm:[--gap:84px] sm:hover:[--gap:118px]"
    >
      <div className="absolute inset-[15%] rounded-full bg-linear-to-br from-blue-300/40 to-violet-400/40 blur-3xl" />
      <div className="absolute inset-x-[13%] bottom-[8%] h-[58%] transform-3d [transform:rotateX(56deg)_rotateZ(-40deg)]">
        {stacks[kind].map((layer, index) => (
          <div
            key={layer.name}
            className={`absolute inset-0 flex flex-col rounded-3xl border border-white/60 p-6 shadow-2xl shadow-indigo-900/20 transition-transform duration-700 ease-out ${layer.className}`}
            style={{ transform: `translateZ(calc(var(--gap) * ${index}))` }}
          >
            <p className="mb-4 text-lg font-extrabold">{layer.name}</p>
            {layer.body}
          </div>
        ))}
      </div>
    </div>
  );
}
