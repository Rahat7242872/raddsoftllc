"use client";

import { useState } from "react";
import { Check, Heart, Star } from "lucide-react";
import RangeField from "./RangeField";

// Every colour keeps white text at a WCAG AA contrast of 4.5:1 or better.
const colors = [
  { name: "Indigo", value: "#4338ca", soft: "#eef2ff" },
  { name: "Ocean", value: "#0369a1", soft: "#f0f9ff" },
  { name: "Forest", value: "#15803d", soft: "#f0fdf4" },
  { name: "Berry", value: "#be123c", soft: "#fff1f2" },
  { name: "Plum", value: "#7e22ce", soft: "#faf5ff" },
];

export default function BrandPlayground() {
  const [color, setColor] = useState(colors[0]);
  const [radius, setRadius] = useState(18);
  const [space, setSpace] = useState(24);
  const round = (scale: number) => ({ borderRadius: radius * scale });

  return (
    <section className="border-t border-slate-200/60 bg-slate-50 px-5 py-20 md:px-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">Three Choices, a Whole New Feel</h2>
          <p className="mt-4 text-lg text-slate-600">A design system stores decisions like these once, then applies them to every screen. Try it.</p>
          <fieldset className="mt-10">
            <legend className="font-semibold text-slate-900">Brand color</legend>
            <div className="mt-3 flex flex-wrap gap-3">
              {colors.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  aria-label={item.name}
                  aria-pressed={item.name === color.name}
                  onClick={() => setColor(item)}
                  className="grid h-12 w-12 place-items-center rounded-full text-white ring-offset-4 ring-offset-slate-50 transition-transform hover:scale-110"
                  style={{ backgroundColor: item.value }}
                >
                  {item.name === color.name && <Check size={22} aria-hidden="true" />}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="mt-8 space-y-7 text-slate-900">
            <RangeField id="radius" label="Corner roundness" display={`${radius}px`} value={radius} min={0} max={32} step={1} onChange={setRadius} />
            <RangeField id="space" label="Breathing room" display={`${space}px`} value={space} min={12} max={36} step={1} onChange={setSpace} />
          </div>
        </div>

        <div aria-hidden="true" className="grid place-items-center p-4 transition-colors duration-500 sm:p-12" style={{ backgroundColor: color.soft, borderRadius: 32 }}>
          <div className="w-full max-w-sm bg-white shadow-2xl shadow-slate-300/60 transition-[border-radius,padding] duration-300" style={{ ...round(1.3), padding: space }}>
            <div className="relative h-44 overflow-hidden transition-colors duration-500" style={{ ...round(1), backgroundColor: color.value }}>
              <div className="absolute -right-8 -top-10 h-44 w-44 rounded-full bg-white/15" />
              <div className="absolute -bottom-16 left-6 h-40 w-40 animate-float rounded-full bg-white/20" />
              <span className="absolute right-3 top-3 grid h-10 w-10 place-items-center bg-white" style={{ ...round(0.6), color: color.value }}>
                <Heart size={18} />
              </span>
            </div>
            <div style={{ marginTop: space }}>
              <div className="flex items-center justify-between">
                <p className="text-xl font-bold text-slate-900">Morning Pour Set</p>
                <p className="flex items-center gap-1 text-sm font-semibold" style={{ color: color.value }}>
                  <Star size={15} fill="currentColor" /> New
                </p>
              </div>
              <p className="mt-1 text-sm text-slate-600">Kettle, dripper, and two cups in a gift box.</p>
              <div className="flex gap-2" style={{ marginTop: space * 0.7 }}>
                {["Small", "Large"].map((size, index) => (
                  <span key={size} className="border-2 px-4 py-2 text-sm font-semibold" style={{ ...round(0.6), borderColor: index ? "#e2e8f0" : color.value, color: index ? "#475569" : color.value }}>
                    {size}
                  </span>
                ))}
              </div>
              <p className="py-3.5 text-center font-semibold text-white transition-colors duration-500" style={{ ...round(0.8), backgroundColor: color.value, marginTop: space }}>
                Add to cart
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
