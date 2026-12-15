"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";

// Assembled only on click, so the address never sits in the HTML as text or a plain mailto link.
const parts = ["YmFuZXJqZWVzd2Fy", "bmVuZHU2QGdtYWlsLmNvbQ=="];
const address = () => atob(parts.join(""));

export function MailButton() {
  const [copied, setCopied] = useState(false);

  const open = () => {
    window.location.href = `mailto:${address()}?subject=${encodeURIComponent("Hello from your portfolio")}`;
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      open();
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        onClick={open}
        data-cursor="Mail"
        className="group inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 font-semibold text-bg transition-transform hover:scale-[1.03]"
      >
        Talk to me
        <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </button>
      <button
        onClick={copy}
        className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-4 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
      >
        {copied ? <Check size={16} className="text-accent" /> : <Copy size={16} />}
        {copied ? "Copied to clipboard" : "Copy email"}
      </button>
    </div>
  );
}
