"use client";

import { useEffect, useRef, useState } from "react";
import ChoiceGroup from "./ChoiceGroup";

const devices = [
  { value: "desktop", label: "Desktop", width: 1040 },
  { value: "tablet", label: "Tablet", width: 640 },
  { value: "phone", label: "Phone", width: 330 },
] as const;

const rooms = [
  { name: "Garden Room", color: "from-emerald-300 to-teal-500" },
  { name: "Sea View", color: "from-sky-300 to-blue-600" },
  { name: "Sunset Suite", color: "from-amber-200 to-rose-400" },
];

export default function ResponsivePreview() {
  const [device, setDevice] = useState<(typeof devices)[number]["value"]>("desktop");
  const stageRef = useRef<HTMLDivElement>(null);
  const [available, setAvailable] = useState(1040);
  const width = devices.find((item) => item.value === device)!.width;

  // Shrink the frame when the visitor's own screen is narrower than the device being shown.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new ResizeObserver(([entry]) => setAvailable(entry.contentRect.width));
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="border-t border-slate-200/60 bg-slate-50 px-5 py-20 md:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">One Website, Every Screen</h2>
            <p className="mt-4 text-lg text-slate-600">Switch the device. The page below is real code rearranging itself, not three pictures.</p>
          </div>
          <ChoiceGroup label="Choose a screen size" options={devices} value={device} onChange={setDevice} />
        </div>

        <div ref={stageRef} aria-hidden="true" className="mt-10 flex items-center justify-center overflow-hidden sm:min-h-[38rem] rounded-3xl bg-linear-to-br from-blue-100 via-indigo-100 to-violet-100 p-4 sm:p-10">
          <div
            className="@container shrink-0 overflow-hidden rounded-2xl border-[6px] border-slate-950 bg-white shadow-2xl shadow-indigo-300 transition-[width] duration-700 ease-in-out"
            style={{ width, zoom: Math.min(1, available / width) }}
          >
            <div className="flex items-center justify-between px-5 py-4 text-sm">
              <span className="text-base font-extrabold text-teal-700">Harbor Inn</span>
              <span className="hidden gap-6 font-medium text-slate-600 @lg:flex"><span>Rooms</span><span>Dining</span><span>Location</span></span>
              <span className="grid gap-1 @lg:hidden">{[0, 1, 2].map((i) => <span key={i} className="block h-0.5 w-5 bg-slate-800" />)}</span>
            </div>
            <div className="bg-linear-to-br from-teal-700 to-cyan-900 px-5 py-8 text-white @lg:px-8 @3xl:grid @3xl:grid-cols-[1.4fr_1fr] @3xl:items-center @3xl:gap-8 @3xl:py-12">
              <p className="text-2xl font-extrabold leading-tight @lg:text-4xl">Wake up to the sound of the water</p>
              <div className="mt-5 grid gap-2 rounded-2xl bg-white p-3 text-sm text-slate-700 @lg:grid-cols-3 @3xl:mt-0 @3xl:grid-cols-1">
                <span className="rounded-lg bg-slate-100 px-3 py-2">Check in</span>
                <span className="rounded-lg bg-slate-100 px-3 py-2">Check out</span>
                <span className="rounded-lg bg-amber-400 px-3 py-2 text-center font-bold text-slate-900">Find a room</span>
              </div>
            </div>
            <div className="grid gap-4 p-5 @lg:grid-cols-3 @lg:p-8">
              {rooms.map((room) => (
                <div key={room.name} className="flex items-center gap-3 @lg:block">
                  <div className={`h-14 w-20 shrink-0 rounded-xl bg-linear-to-br @lg:h-28 @lg:w-full ${room.color}`} />
                  <div className="@lg:mt-3">
                    <p className="font-bold text-slate-900">{room.name}</p>
                    <p className="text-sm text-slate-600">Two guests, breakfast</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <p className="mt-4 text-sm text-slate-600">Sample layout for a made-up hotel.</p>
      </div>
    </section>
  );
}
