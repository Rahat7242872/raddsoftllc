import type { Metadata } from "next";
import PhoneShowcase from "../../components/service/PhoneShowcase";
import ServicePage, { serviceMetadata } from "../../components/service/ServicePage";
import { mobileApps } from "../../lib/service-content";

export const metadata: Metadata = serviceMetadata(mobileApps);

const approaches = [
  { need: "Best for", cross: "Most business, booking, and delivery apps", native: "Games, heavy graphics, deep hardware use" },
  { need: "Codebase", cross: "One shared by iOS and Android", native: "Separate for each platform" },
  { need: "Cost to build", cross: "Usually lower", native: "Usually higher" },
  { need: "New OS features", cross: "Often available after a short wait", native: "Available right away" },
];

export default function MobileAppDevelopmentPage() {
  return (
    <ServicePage content={mobileApps} visual={<PhoneShowcase />}>
      <section className="border-t border-slate-200/60 bg-slate-50 px-5 py-20 md:px-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">Cross-Platform or Native?</h2>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            This choice shapes your budget more than any other. Here is how the two compare.
          </p>
          <div className="mt-10 overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-sm" tabIndex={0} role="region" aria-label="Comparison of app approaches">
            <table className="w-full min-w-xl text-left">
              <thead className="bg-indigo-50 text-slate-900">
                <tr>
                  <td className="p-5" />
                  <th scope="col" className="p-5 font-bold">Cross-platform</th>
                  <th scope="col" className="p-5 font-bold">Native</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                {approaches.map((row) => (
                  <tr key={row.need}>
                    <th scope="row" className="p-5 font-semibold text-slate-900">{row.need}</th>
                    <td className="p-5">{row.cross}</td>
                    <td className="p-5">{row.native}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </ServicePage>
  );
}
