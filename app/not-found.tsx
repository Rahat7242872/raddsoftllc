import type { Metadata } from "next";
import Link from "next/link";
import ServiceVisual from "./components/service/ServiceVisual";
import { serviceLinks } from "./lib/site";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="flex min-h-[80vh] flex-col items-center justify-center bg-linear-to-br from-blue-50 via-white to-indigo-50 px-6 pb-16 pt-28 text-center">
      <div aria-hidden="true" className="flex items-center text-8xl font-extrabold text-indigo-700 sm:text-9xl">
        4<div className="w-32 sm:w-44"><ServiceVisual kind="core" /></div>4
      </div>
      <h1 className="mt-4 text-2xl font-bold text-slate-900 sm:text-3xl">This page could not be found</h1>
      <p className="mt-3 max-w-md text-slate-600">
        The link may be out of date. Try the home page, or jump straight to a service.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-7 py-3 font-semibold text-white shadow-md"
        >
          Back to Home
        </Link>
        <Link
          href="/contact"
          className="rounded-xl border border-slate-300 bg-white px-7 py-3 font-semibold text-slate-800 hover:bg-slate-50"
        >
          Contact Us
        </Link>
      </div>
      <ul className="mt-10 flex max-w-2xl flex-wrap justify-center gap-2">
        {serviceLinks.map((service) => (
          <li key={service.href}>
            <Link href={service.href} className="inline-flex min-h-11 items-center rounded-xl bg-white px-4 text-sm font-semibold text-indigo-700 shadow-sm hover:bg-indigo-600 hover:text-white">
              {service.title}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
