"use client";

import { useState } from "react";

function Wireframe() {
  return (
    <div className="absolute inset-0 bg-slate-100 p-6">
      <div className="flex items-center justify-between">
        <div className="h-5 w-20 border-2 border-dashed border-slate-400" />
        <div className="h-5 w-28 border-2 border-dashed border-slate-400" />
      </div>
      <div className="mt-6 grid h-[42%] place-items-center border-2 border-dashed border-slate-400 text-sm font-semibold text-slate-600">Photo</div>
      <div className="mt-5 h-6 w-3/4 bg-slate-300" />
      <div className="mt-3 h-3 w-full bg-slate-300" />
      <div className="mt-2 h-3 w-4/5 bg-slate-300" />
      <div className="mt-5 grid h-11 w-40 place-items-center border-2 border-slate-400 text-sm font-semibold text-slate-600">Button</div>
    </div>
  );
}

function Finished() {
  return (
    <div className="absolute inset-0 bg-white p-6">
      <div className="flex items-center justify-between text-sm">
        <span className="text-base font-extrabold text-indigo-700">Wander</span>
        <span className="font-medium text-slate-600">Trips &nbsp; Stays</span>
      </div>
      <div className="relative mt-6 h-[42%] overflow-hidden rounded-2xl bg-linear-to-b from-indigo-500 via-violet-400 to-amber-200">
        <div className="absolute left-[62%] top-[24%] h-14 w-14 rounded-full bg-amber-100 shadow-[0_0_50px_20px] shadow-amber-100/60" />
        <svg viewBox="0 0 400 120" preserveAspectRatio="none" className="absolute bottom-0 h-3/5 w-full" aria-hidden="true">
          <path d="M0 120V70l70-45 60 50 70-60 80 65 50-30 70 40v30Z" fill="#4338ca" opacity=".7" />
          <path d="M0 120V95l90-30 80 30 90-40 140 45v20Z" fill="#1e1b4b" />
        </svg>
      </div>
      <p className="mt-5 text-2xl font-extrabold tracking-tight text-slate-900">Weekend in the hills</p>
      <p className="mt-1 text-sm text-slate-600">Quiet cabins, easy trails, and a view worth waking up for.</p>
      <p className="mt-4 inline-block rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-300">See cabins</p>
    </div>
  );
}

/** Drag the handle to turn a wireframe into the finished design. */
export default function DesignSlider() {
  const [position, setPosition] = useState(45);

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-3xl border border-slate-200 shadow-2xl shadow-indigo-200 has-focus-visible:ring-4 has-focus-visible:ring-indigo-400">
        <div aria-hidden="true">
          <Finished />
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
            <Wireframe />
          </div>
          <div className="absolute inset-y-0 w-1 -translate-x-1/2 bg-indigo-600" style={{ left: `${position}%` }}>
            <span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-white bg-indigo-600 text-lg font-bold text-white shadow-xl">↔</span>
          </div>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label="Compare the wireframe with the finished design"
          aria-valuetext={`${position}% wireframe`}
          className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
        />
      </div>
      <p className="mt-4 text-center text-sm text-slate-600">Drag to compare the wireframe with the finished screen</p>
    </div>
  );
}
