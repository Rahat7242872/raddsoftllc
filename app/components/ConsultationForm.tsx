"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { formServices } from "../lib/service-content";
import { siteConfig, whatsappUrl } from "../lib/site";

type Field = "name" | "email" | "service" | "message";
type Errors = Partial<Record<Field | "form", string>>;

const fieldOrder: Field[] = ["name", "email", "service", "message"];
const MESSAGE_LIMIT = 1500;

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-base text-slate-900 outline-none transition-colors placeholder:text-slate-500 focus:border-indigo-500 focus:bg-white focus-visible:ring-2 focus-visible:ring-indigo-200 aria-invalid:border-rose-500";
const labelClass = "mb-1.5 block text-sm font-semibold text-slate-700";

function validate(value: (key: string) => string): Errors {
  const errors: Errors = {};
  if (value("name").length < 2) errors.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value("email"))) {
    errors.email = "Enter a valid email, such as name@company.com.";
  }
  if (!formServices.includes(value("service"))) errors.service = "Choose a service.";
  if (value("message").length < 10) errors.message = "Add a few details about your project (at least 10 characters).";
  return errors;
}

/** Checks the details, then opens WhatsApp with the message ready to send. Nothing is stored on the site. */
export default function ConsultationForm({ service = "" }: { service?: string }) {
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    setSent(false);

    // Hidden field: people never see it, but form-filling bots complete it.
    if (value("fax_number")) {
      setErrors({ form: `This message looked automated. Please email ${siteConfig.email} instead.` });
      return;
    }

    const found = validate(value);
    setErrors(found);
    const firstInvalid = fieldOrder.find((field) => found[field]);
    if (firstInvalid) {
      (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }

    const details = [
      `Name: ${value("name")}`,
      `Email: ${value("email")}`,
      value("company") && `Company: ${value("company")}`,
      `Service: ${value("service")}`,
    ].filter(Boolean);
    const message = [
      "Hello Raddsoft LLC, I would like to discuss a project.",
      details.join("\n"),
      value("message"),
    ].join("\n\n");

    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const fieldProps = (field: Field) => ({
    id: `${id}-${field}`,
    name: field,
    required: true,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${id}-${field}-error` : undefined,
    className: inputClass,
  });

  const errorText = (field: Field) =>
    errors[field] && (
      <p id={`${id}-${field}-error`} className="mt-1.5 text-sm text-rose-700">
        {errors[field]}
      </p>
    );

  return (
    <form className="space-y-5" onSubmit={handleSubmit} noValidate>
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={labelClass}>Full Name</label>
          <input {...fieldProps("name")} type="text" autoComplete="name" maxLength={100} />
          {errorText("name")}
        </div>
        <div>
          <label htmlFor={`${id}-email`} className={labelClass}>Email Address</label>
          <input {...fieldProps("email")} type="email" autoComplete="email" maxLength={150} />
          {errorText("email")}
        </div>
      </div>

      <div>
        <label htmlFor={`${id}-company`} className={labelClass}>Company Name (optional)</label>
        <input id={`${id}-company`} name="company" type="text" autoComplete="organization" maxLength={120} className={inputClass} />
      </div>

      <div>
        <label htmlFor={`${id}-service`} className={labelClass}>Service</label>
        <select {...fieldProps("service")} defaultValue={service}>
          <option value="" disabled>Select a service</option>
          {formServices.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        {errorText("service")}
      </div>

      <div>
        <label htmlFor={`${id}-message`} className={labelClass}>Project Details</label>
        <textarea {...fieldProps("message")} rows={5} maxLength={MESSAGE_LIMIT} placeholder="Tell us about your project..." />
        {errorText("message")}
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${id}-fax`}>Leave this field empty</label>
        <input id={`${id}-fax`} name="fax_number" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-8 py-4 font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:-translate-y-0.5 sm:w-auto"
      >
        Send via WhatsApp
        <ArrowRight size={18} aria-hidden="true" />
      </button>

      <div aria-live="polite">
        {errors.form && <p className="rounded-xl bg-rose-50 p-4 text-sm text-rose-800">{errors.form}</p>}
        {sent && (
          <p className="flex items-start gap-2 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800">
            <CheckCircle2 size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
            <span>
              WhatsApp should now be open with your message. Press send there to reach us. No WhatsApp? Email us at{" "}
              <a href={`mailto:${siteConfig.email}`} className="font-semibold underline">
                {siteConfig.email}
              </a>
              .
            </span>
          </p>
        )}
      </div>
    </form>
  );
}
