"use client";

import { useState } from "react";
import { CalendarCheck, Check, MapPin, ShoppingBag, type LucideIcon } from "lucide-react";
import Tilt from "../Tilt";

const screens: { name: string; icon: LucideIcon; color: string; title: string; rows: [string, string][]; action: string }[] = [
  {
    name: "Booking",
    icon: CalendarCheck,
    color: "from-indigo-600 to-violet-600",
    title: "Pick a time",
    rows: [["Tue, 10:00", "Open"], ["Tue, 11:30", "Selected"], ["Wed, 09:00", "Open"]],
    action: "Confirm booking",
  },
  {
    name: "Delivery",
    icon: MapPin,
    color: "from-blue-600 to-cyan-600",
    title: "On the way",
    rows: [["Order packed", "Done"], ["Driver nearby", "Now"], ["Delivered", "Next"]],
    action: "Message driver",
  },
  {
    name: "Shop",
    icon: ShoppingBag,
    color: "from-violet-600 to-indigo-700",
    title: "Your cart",
    rows: [["Desk lamp", "1"], ["Notebook set", "2"], ["Delivery", "Free"]],
    action: "Go to checkout",
  },
];

export default function PhoneShowcase() {
  const [selected, setSelected] = useState(0);
  const { icon: Icon, color, title, rows, action } = screens[selected];

  return (
    <div className="flex flex-col items-center gap-8">
      <Tilt max={14} className="relative w-64 sm:w-72">
        <div className="rounded-[2.75rem] bg-slate-950 p-3 shadow-2xl shadow-indigo-300 ring-1 ring-white/20">
          <div className="relative flex aspect-9/18 flex-col overflow-hidden rounded-[2.1rem] bg-slate-50">
            <div aria-hidden="true" className="absolute left-1/2 top-2.5 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-slate-950" />
            <div key={selected} className="flex flex-1 animate-fade-in flex-col">
              <div className={`bg-linear-to-br ${color} px-5 pb-7 pt-12 text-white transition-colors`}>
                <Icon size={26} aria-hidden="true" />
                <p className="mt-3 text-2xl font-bold">{title}</p>
              </div>
              <ul className="-mt-3 flex-1 space-y-3 px-4">
                {rows.map(([label, value], index) => (
                  <li
                    key={label}
                    className={`flex items-center justify-between rounded-2xl bg-white p-4 text-sm shadow-sm ${index === 1 ? "ring-2 ring-indigo-500" : ""}`}
                  >
                    <span className="font-semibold text-slate-800">{label}</span>
                    <span className="text-slate-600">{value}</span>
                  </li>
                ))}
              </ul>
              <p className={`m-4 flex items-center justify-center gap-2 rounded-2xl bg-linear-to-r ${color} py-3.5 text-sm font-semibold text-white`}>
                <Check size={16} aria-hidden="true" /> {action}
              </p>
            </div>
          </div>
        </div>
      </Tilt>

      <div>
        <div role="group" aria-label="Choose an example app" className="flex justify-center gap-2">
          {screens.map((screen, index) => (
            <button
              key={screen.name}
              type="button"
              aria-pressed={index === selected}
              onClick={() => setSelected(index)}
              className={`min-h-11 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                index === selected ? "bg-indigo-600 text-white" : "border border-slate-200 bg-white text-slate-700 hover:border-indigo-300"
              }`}
            >
              {screen.name}
            </button>
          ))}
        </div>
        <p className="mt-3 text-center text-sm text-slate-500">Example screens for illustration</p>
      </div>
    </div>
  );
}
