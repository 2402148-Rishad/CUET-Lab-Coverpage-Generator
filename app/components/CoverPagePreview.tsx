"use client";

import { useEffect, useRef, useState } from "react";
import type { CoverPageFormData } from "../types";

// A4 at 96 DPI (210mm x 297mm)
const PAGE_W = 794;
const PAGE_H = 1123;

interface CoverPagePreviewProps {
  data: CoverPageFormData;
}

function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  const date = new Date(dateStr + "T00:00:00");
  if (isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[10.5rem_0.75rem_1fr] items-start gap-y-0.5 text-[18px] leading-snug">
      <span className="font-normal">{label}</span>
      <span>:</span>
      <span className="whitespace-pre-wrap font-medium">{value || "\u00A0"}</span>
    </div>
  );
}

export default function CoverPagePreview({ data }: CoverPagePreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      const style = getComputedStyle(el);
      const inner =
        el.clientWidth -
        parseFloat(style.paddingLeft) -
        parseFloat(style.paddingRight);
      setScale(Math.min(1, inner / PAGE_W));
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const upperFields = [
    { label: "Department", value: data.department },
    { label: "Course Title", value: data.courseTitle },
    { label: "Course No", value: data.courseNo },
    { label: "Exp. No", value: data.experimentNo },
    { label: "Date of Experiment", value: formatDate(data.dateOfExperiment) },
    { label: "Date of Submission", value: formatDate(data.dateOfSubmission) },
    { label: "Name of Experiment", value: data.experimentName },
  ];

  return (
    <div
      ref={containerRef}
      className="flex h-full flex-col items-center justify-start overflow-y-auto bg-gray-100 px-4 py-8 print:m-0 print:h-auto print:min-h-0 print:overflow-visible print:bg-white print:p-0"
    >
      <div
        className="shrink-0 print:!h-[297mm] print:!w-[210mm]"
        style={{ width: PAGE_W * scale, height: PAGE_H * scale }}
      >
      <article
        id="cover-page"
        className="relative flex h-[297mm] w-[210mm] origin-top-left flex-col bg-white text-black shadow-lg print:m-0 print:!transform-none print:shadow-none"
        style={{
          transform: `scale(${scale})`,
          fontFamily: '"Times New Roman", Times, serif',
        }}
      >
        <div className="flex h-full flex-col px-[18mm] py-[15mm] print:px-[18mm] print:py-[15mm]">
          {/* Header */}
          <header className="w-full text-center">
            <h2 className="text-[24px] font-bold leading-tight tracking-normal whitespace-nowrap">
              Chittagong University of Engineering and Technology
            </h2>
          </header>

          {/* Logo */}
          <div className="mt-9 flex justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.png"
              alt="CUET Logo"
              className="h-[170px] w-auto object-contain"
            />
          </div>

          {/* Subheader */}
          <h3 className="mt-20 text-center text-[20px] font-bold underline decoration-1 underline-offset-4">
            Lab Report
          </h3>

          {/* Upper Block */}
          <div className="mt-12 space-y-2 pl-2">
            {upperFields.map(({ label, value }) => (
              <InfoRow key={label} label={label} value={value} />
            ))}
          </div>

          {/* Spacer pushes lower block to bottom */}
          <div className="flex-1" />

          {/* Lower Block */}
          <div className="mt-8 mb-12 grid grid-cols-2 gap-8 text-[18px] leading-snug">
            {/* Left column */}
            <div>
              <p className="mb-0 font-bold underline decoration-1 underline-offset-2">
                Submitted to
              </p>
              
              {/* Faculty Name */}
              <p className="mt-1 text-[18px] font-normal leading-snug whitespace-pre-wrap">
                {data.submittedTo || "\u00A0"}
              </p>

              {/* Faculty Designation */}
              <p className="text-[16px] font-normal leading-snug whitespace-pre-wrap text-gray-800">
                {data.submittedToDesignation || "\u00A0"}
              </p>

              <p className="mb-0 mt-6 font-bold underline decoration-1 underline-offset-2">
                Remarks:
              </p>
              <div className="min-h-[3rem]" />
            </div>

            {/* Right column */}
            <div>
              <p className="mb-0 font-bold underline decoration-1 underline-offset-2">
                Submitted by
              </p>
              <div className="mt-1 space-y-1 text-[18px]">
                <p>Name: <span className="font-medium">{data.submittedByName || "\u00A0"}</span></p>
                <p>Student ID: <span className="font-medium">{data.studentId || "\u00A0"}</span></p>
                <p>Section: <span className="font-medium">{data.section || "\u00A0"}</span></p>
                <p>Level: <span className="font-medium">{data.level || "\u00A0"}</span></p>
                <p>Term: <span className="font-medium">{data.term || "\u00A0"}</span></p>
              </div>
            </div>
          </div>
        </div>
      </article>
      </div>
    </div>
  );
}