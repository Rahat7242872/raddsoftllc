"use client";

import { useState } from "react";
import RangeField from "./RangeField";

const number = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export default function StoreCalculator() {
  const [visitors, setVisitors] = useState(10000);
  const [rate, setRate] = useState(1.5);
  const [order, setOrder] = useState(45);
  const [lift, setLift] = useState(0.5);

  const current = (visitors * rate * order) / 100;
  const improved = (visitors * (rate + lift) * order) / 100;
  const bars = [
    { label: "Today", value: current, orders: (visitors * rate) / 100, color: "from-blue-300 to-blue-400" },
    { label: "With the improvement", value: improved, orders: (visitors * (rate + lift)) / 100, color: "from-indigo-500 to-violet-600" },
  ];

  return (
    <section className="border-t border-slate-200/60 bg-slate-50 px-5 py-20 md:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">What Is a Smoother Checkout Worth?</h2>
          <p className="mt-4 text-lg text-slate-600">Move the sliders to match your store and see how a small change in conversion adds up.</p>
        </div>
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="space-y-8 rounded-3xl border border-slate-200 bg-white p-6 text-slate-900 shadow-sm sm:p-10">
            <RangeField id="visitors" label="Monthly visitors" display={number.format(visitors)} value={visitors} min={1000} max={100000} step={1000} onChange={setVisitors} />
            <RangeField id="rate" label="Visitors who buy" display={`${rate.toFixed(1)}%`} value={rate} min={0.1} max={6} step={0.1} onChange={setRate} />
            <RangeField id="order" label="Average order" display={money.format(order)} value={order} min={5} max={300} step={5} onChange={setOrder} />
            <RangeField id="lift" label="Improvement to test" display={`+${lift.toFixed(1)} points`} value={lift} min={0.1} max={2} step={0.1} onChange={setLift} />
          </div>
          <div className="flex flex-col rounded-3xl bg-linear-to-br from-slate-900 via-indigo-950 to-slate-950 p-6 text-white sm:p-10">
            <p className="text-indigo-200">Difference per month</p>
            <p aria-live="polite" className="mt-1 text-4xl font-extrabold tabular-nums text-cyan-300 sm:text-5xl">+{money.format(improved - current)}</p>
            <div className="mt-8 grid flex-1 grid-cols-2 items-end gap-6">
              {bars.map((bar) => (
                <div key={bar.label} className="text-center">
                  <p className="text-lg font-bold tabular-nums">{money.format(bar.value)}</p>
                  <p className="text-sm text-indigo-200">{number.format(bar.orders)} orders</p>
                  <div className="mt-3 flex h-48 items-end">
                    <div
                      className={`h-full w-full origin-bottom rounded-t-2xl bg-linear-to-t ${bar.color} transition-transform duration-500 ease-out`}
                      style={{ transform: `scaleY(${bar.value / improved})` }}
                    />
                  </div>
                  <p className="mt-3 font-semibold">{bar.label}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-indigo-200">Simple arithmetic on your numbers, not a forecast or a promise of results.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
