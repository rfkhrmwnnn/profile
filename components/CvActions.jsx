"use client";

import { ArrowDownTrayIcon, EnvelopeIcon } from "@heroicons/react/24/outline";

export default function CvActions() {
  return (
    <div className="flex flex-col sm:flex-row gap-3 print:hidden">
      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-5 py-3 font-semibold text-white shadow-lg shadow-primary/20 hover:brightness-110 transition"
      >
        <ArrowDownTrayIcon className="w-5 h-5" />
        Download / Print CV
      </button>
      <a
        href="mailto:rifki.dev@mail.com?subject=Kolaborasi%20Project%20dengan%20Rifki"
        className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 font-semibold text-white hover:bg-white/10 transition"
      >
        <EnvelopeIcon className="w-5 h-5" />
        Hubungi Saya
      </a>
    </div>
  );
}
