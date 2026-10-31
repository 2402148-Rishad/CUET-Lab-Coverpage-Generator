"use client";

import type { CoverPageFormData } from "../types";

interface CoverPageFormProps {
  data: CoverPageFormData;
  onChange: (data: CoverPageFormData) => void;
}

const fields: {
  key: keyof CoverPageFormData;
  label: string;
  type: "text" | "textarea" | "date" | "select";
  options?: string[];
}[] = [
  { key: "department", label: "Name of Department", type: "text" },
  { key: "courseTitle", label: "Course Title", type: "text" },
  { key: "courseNo", label: "Course No", type: "text" },
  { key: "experimentNo", label: "Experiment No", type: "text" },
  { key: "experimentName", label: "Name of Experiment", type: "textarea" },
  {
    key: "submittedTo",
    label: "Teacher Name",
    type: "text",
  },
  {
    key: "submittedToDesignation",
    label: "Teacher's Designation",
    type: "select",
    options: [
      "Professor",
      "Associate Professor",
      "Assistant Professor",
      "Lecturer",
    ],
  },
  { key: "submittedByName", label: "Submitted by Name", type: "text" },
  { key: "studentId", label: "Student ID", type: "text" },
  { key: "section", label: "Section", type: "text" },
  { key: "level", label: "Level", type: "text" },
  { key: "term", label: "Term", type: "text" },
  { key: "dateOfExperiment", label: "Date of Experiment", type: "date" },
  { key: "dateOfSubmission", label: "Date of Submission", type: "date" },
];

const inputClassName =
  "w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 sm:text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500";

export default function CoverPageForm({ data, onChange }: CoverPageFormProps) {
  const handleChange = (
    key: keyof CoverPageFormData,
    value: string
  ) => {
    onChange({ ...data, [key]: value });
  };

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-gray-200 bg-white px-6 py-5">
        <h1 className="text-xl font-semibold text-gray-900">
          CUET Lab Report Cover Page Generator
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Fill in the details below. The cover page preview updates live on the
          right.
        </p>
        
        {/* Light Gray Credit Tag */}
        <p className="mt-2.5 text-xs text-gray-400 tracking-wide">
          Created by <span className="font-medium text-gray-500">Shahriar Tahsin Rishad</span>
        </p>
      </div>

      <form
        className="flex-1 overflow-y-auto px-6 py-6"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="space-y-5">
          {fields.map(({ key, label, type, options }) => (
            <div key={key}>
              <label
                htmlFor={key}
                className="mb-1.5 block text-sm font-medium text-gray-700"
              >
                {label}
              </label>
              {type === "textarea" ? (
                <textarea
                  id={key}
                  rows={2}
                  value={data[key] || ""}
                  onChange={(e) => handleChange(key, e.target.value)}
                  className={inputClassName}
                />
              ) : type === "select" ? (
                <select
                  id={key}
                  value={data[key] || ""}
                  onChange={(e) => handleChange(key, e.target.value)}
                  className={`${inputClassName} cursor-pointer`}
                >
                  <option value="">-- Select Designation --</option>
                  {options?.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id={key}
                  type={type}
                  value={data[key] || ""}
                  onChange={(e) => handleChange(key, e.target.value)}
                  className={inputClassName}
                />
              )}
            </div>
          ))}
        </div>
      </form>
    </div>
  );
}