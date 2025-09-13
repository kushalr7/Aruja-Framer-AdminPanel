import React from "react";
import { Button } from "../../common/Button";
import { ClipboardCopyIcon, XIcon } from "lucide-react";
import { vehicleDocumentFields } from "@/features/vehicles/utils/vehicleDocumentFields";
const apiBaseUrl = process.env.REACT_APP_API_BASE_URL || "";
function cn(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(" ");
}

type ViewField = {
  name: string;
  label: string;
  type?: "text" | "number" | "date" | "textarea" | "select" | "file";
  options?: { value: string; label: string }[]; // for select type (for showing label)
  accept?: string; // for file fields
  render?: (value: any) => React.ReactNode; // 👈 
};


type ViewModalProps<T extends object> = {
  open: boolean;
  title?: string;
  fields: ViewField[];
  values: Partial<T>;
  onClose: () => void;
};

// Set your document base URL
const DOCUMENT_BASE_URL = "/assets/vehicles/"; // Change as needed

/**
 * Helper to get display value for each field type
 */
function getDisplayValue<T extends object>(
  field: ViewField,
  values: Partial<T>
) {
  const value = values[field.name as keyof T];

  // ✅ Custom render support
  if (field.render) {
    return field.render(value);
  }

  // File type
  if (field.type === "file") {
    const documents = (values as any)[field.name];

    if (Array.isArray(documents)) {
      return (
        <ul className="list-disc list-inside space-y-1">
          {documents.map((doc: any, idx: number) => {
            const fileUrl =
              doc.fileUrl || doc.url || doc.path || doc.file || null;

            const label = doc.type || doc.name || `Document ${idx + 1}`;

            return (
              <li key={idx}>
                {fileUrl ? (
                  <a
                    href={fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline dark:text-blue-400"
                  >
                    {label}
                  </a>
                ) : (
                  <span className="text-gray-400">{label}</span>
                )}
              </li>
            );
          })}
        </ul>
      );
    }

    return <span className="text-gray-400">No file</span>;
  }

  // Select type
  if (field.type === "select" && field.options) {
    const option = field.options.find((opt) => opt.value === value);
    return option ? option.label : "-";
  }

  // Date type
  if (field.type === "date" && typeof value === "string") {
    const dateObj = new Date(value);
    if (!isNaN(dateObj.getTime())) {
      return dateObj.toLocaleDateString();
    }
  }

  // Textarea
  if (field.type === "textarea") {
    return value ? String(value) : "";
  }

  // Default
  return value !== undefined && value !== null && value !== ""
    ? String(value)
    : "-";
}


/**
 * ViewModal component with improved UI, scroll, close button, and fade in effect.
 */
function ViewModal<T extends object>({
  open,
  title = "View Details",
  fields,
  values,
  onClose,
}: ViewModalProps<T>) {
  if (!open) return null;

  const handleCopy = (value: string) => {
    navigator.clipboard.writeText(value);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm transition-colors">
      <div className="bg-white/80 dark:bg-zinc-900/90 backdrop-blur-md rounded-2xl shadow-2xl w-full max-w-3xl relative animate-fadeIn">
        {/* Close Button */}
        <button
          aria-label="Close modal"
          className="absolute top-4 right-4 text-zinc-600 dark:text-zinc-300 hover:text-red-500"
          onClick={onClose}
        >
          <XIcon size={24} />
        </button>

        <div className="flex flex-col max-h-[80vh] overflow-y-auto p-6 sm:p-8">
          <h2 className="text-2xl font-semibold text-center text-primary-700 dark:text-primary-300 mb-4">
            {title}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {fields.map((field) => {
              const value = getDisplayValue(field, values);

              return (
                <div key={field.name} className="relative group">
                  <div className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                    {field.label}
                  </div>

                  <div
                    className={cn(
                      "min-h-[36px] text-base px-3 py-2 rounded-md border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 transition-colors",
                      field.type === "textarea"
                        ? "whitespace-pre-line break-words col-span-full"
                        : ""
                    )}
                    style={{ wordBreak: "break-word" }}
                  >
                    {value || "-"}
                  </div>

                  {typeof value === "string" && value && (
                    <button
                      onClick={() => handleCopy(value)}
                      className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity p-1 text-gray-500 hover:text-blue-600"
                      title="Copy to clipboard"
                    >
                      <ClipboardCopyIcon size={16} />
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex justify-end">
            <Button variant="secondary" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </div>

      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.96);}
            to { opacity: 1; transform: scale(1);}
          }
          .animate-fadeIn {
            animation: fadeIn 0.2s ease-out;
          }
        `}
      </style>
    </div>
  );
}

export type { ViewField, ViewModalProps };
export default ViewModal;
