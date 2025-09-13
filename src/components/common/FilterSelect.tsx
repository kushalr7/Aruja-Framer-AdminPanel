import React from "react";

interface FilterSelectProps {
  label?: string;
  value?: string;
  onChange: (val: string) => void;
  options: string[];
  defaultValue?: string;
}
export default function FilterSelect({
  label,
  value,
  onChange,
  options,
  defaultValue = "",
}: FilterSelectProps) {
  const selectValue =
    value !== undefined && value !== "" ? value : defaultValue;

  return (
    <div className="w-full max-w-xs">
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          {label}
        </label>
      )}
      <select
        value={selectValue}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
      >
        <option value="">All</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}
