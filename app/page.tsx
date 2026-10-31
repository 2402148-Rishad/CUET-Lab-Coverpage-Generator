"use client";

import { useState } from "react";
import { downloadCoverPagePdf } from "./components/downloadPdf";
import CoverPageForm from "./components/CoverPageForm";
import CoverPagePreview from "./components/CoverPagePreview";
import { initialFormData, type CoverPageFormData } from "./types";

export default function Home() {
  const [formData, setFormData] = useState<CoverPageFormData>(initialFormData);

  const [busy, setBusy] = useState(false);

  const handleDownload = async () => {
    const el = document.getElementById("cover-page");
    if (!el) return;
    setBusy(true);
    try {
      const name = (formData.courseNo || "lab-report").replace(/[^\w-]+/g, "-");
      await downloadCoverPagePdf(el, `${name}-cover-page.pdf`);
    } catch {
      window.print();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col lg:flex-row print:block print:min-h-0">
      {/* Left: Input Form */}
      <aside className="flex h-auto w-full flex-col border-r border-gray-200 bg-gray-50 lg:h-screen lg:w-1/2 lg:overflow-hidden print:hidden">
        <CoverPageForm data={formData} onChange={setFormData} />
      </aside>

      {/* Right: Live A4 Preview */}
      <main className="w-full lg:h-screen lg:w-1/2 lg:overflow-hidden print:h-auto print:w-full print:overflow-visible">
        <CoverPagePreview data={formData} />
      </main>

      {/* Sticky Download Button */}
      <button
        type="button"
        onClick={handleDownload}
        disabled={busy}
        className="fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] right-[max(1.5rem,env(safe-area-inset-right))] z-50 disabled:opacity-60 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 print:hidden"
      >
        {busy ? "Preparing..." : "Download as PDF"}
      </button>
    </div>
  );
}
