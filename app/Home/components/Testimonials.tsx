import { testimonials } from "../../lib/testimonials";

/** Renders nothing until verified customer feedback is added in lib/testimonials.ts. */
export default function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">What Clients Say</h2>
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <li key={`${item.name}-${item.role}`}>
              <figure className="flex h-full flex-col rounded-3xl border border-slate-200 bg-slate-50 p-8">
                <blockquote className="text-lg leading-relaxed text-slate-700">{item.quote}</blockquote>
                <figcaption className="mt-auto pt-6">
                  <span className="block font-bold text-slate-900">{item.name}</span>
                  <span className="text-sm text-slate-600">{item.role}</span>
                  {item.sourceUrl && (
                    <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-1 block text-sm font-semibold text-indigo-700">
                      View original review
                    </a>
                  )}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
