"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button type="button" onClick={copy} aria-label={copied ? "Copied" : label} className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-slate-600 transition-colors hover:bg-indigo-50 hover:text-indigo-700">
      {copied ? <Check size={18} className="text-emerald-600" aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
    </button>
  );
}
