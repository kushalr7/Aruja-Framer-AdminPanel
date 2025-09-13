// src/components/common/SearchableSelect.tsx
import React, { useState, useRef, useEffect } from "react";

// Option type
interface Option {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SearchableSelectProps {
  id: string;
  value: string;
  options: Option[];
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  error?: boolean;
}

const SearchableSelect: React.FC<SearchableSelectProps> = ({
  id,
  value,
  options,
  onChange,
  placeholder,
  disabled,
  error,
}) => {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filtered = q
    ? options.filter((o) =>
        o.label.toLowerCase().includes(q.toLowerCase())
      )
    : options;

  const selected = options.find((o) => o.value === value);

  return (
    <div className="relative" ref={wrapperRef}>
      <button
        type="button"
        id={id}
        disabled={disabled}
        className={`
          w-full text-left border px-3 py-2 rounded-lg bg-white dark:bg-gray-800
          ${error ? "border-red-400" : "border-gray-300 dark:border-gray-700"}
          focus:outline-none focus:ring-2 focus:ring-primary-500
          transition-colors
        `}
        onClick={() => setOpen((v) => !v)}
      >
        {selected?.label || <span className="text-gray-400">{placeholder || "Select..."}</span>}
      </button>
      {open && (
        <div
          className="absolute z-20 mt-1 w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg shadow-lg max-h-60 overflow-auto animate-fade-in"
        >
          <input
            type="text"
            className="w-full px-3 py-2 border-b dark:bg-gray-900 bg-white dark:border-gray-800 border-gray-200 focus:outline-none"
            placeholder="Type to search..." //

            value={q}
            onChange={(e) => setQ(e.target.value)}
            autoFocus
          />
          {filtered.length === 0 ? (
            <div className="p-3 text-gray-500 text-sm">No results</div>
          ) : (
            filtered.map((opt) => (
              <div
                key={opt.value}
                className={`
                  px-3 py-2 cursor-pointer hover:bg-primary-50 dark:hover:bg-primary-900
                  ${value === opt.value ? "bg-primary-100 dark:bg-primary-800 font-semibold" : ""}
                `}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                  setQ("");
                }}
              >
                {opt.label}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default SearchableSelect;