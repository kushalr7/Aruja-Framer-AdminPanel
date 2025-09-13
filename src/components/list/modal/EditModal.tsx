import React, { useState, useEffect } from "react";
import { Input } from "../../common/Input";
import { Label } from "../../common/Label";
import { Textarea } from "../../common/Textarea";
import { Button } from "../../common/Button";

type Field = {
  name: string;
  label: string;
  placeholder?: string;
  value?: string | number | boolean;
  defaultValue?: string | number | boolean;
  className?: string;
  onChange?: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => void;
  onBlur?: (
    e: React.FocusEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => void;
  onFocus?: (
    e: React.FocusEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => void;
  autoFocus?: boolean;
  fields?: Field[]; // for nested fields

  type?: "text" | "number" | "date" | "textarea" | "select" | "file";
  options?: { value: string; label: string }[]; // for select type
  required?: boolean;
  disabled?: boolean;
  accept?: string; // for file type
  multiple?: boolean; // for file type
};

type EditModalProps<T extends object> = {
  open: boolean;
  title?: string;
  fields: Field[];
  initialValues: Partial<T>;
  onSave: (values: T) => void;
  onCancel: () => void;
  loading?: boolean;
};

function EditModal<T extends object>({
  open,
  title = "Edit",
  fields,
  initialValues,
  onSave,
  onCancel,
  loading = false,
}: EditModalProps<T>) {
  // State for normal fields
  const [values, setValues] = useState<Partial<T>>(initialValues);
  // State for file fields
  const [fileValues, setFileValues] = useState<
    Record<string, File | FileList | null>
  >({});

  useEffect(() => {
    setValues(initialValues);
    setFileValues({});
  }, [initialValues, open]);

  if (!open) return null;

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target;
    if (type === "file") {
      const files = (e.target as HTMLInputElement).files;
      setFileValues((f) => ({
        ...f,
        [name]: files?.length
          ? fields.find((field) => field.name === name)?.multiple
            ? files
            : files[0]
          : null,
      }));
    } else {
      setValues((v) => ({
        ...v,
        [name]: type === "number" ? Number(value) : value,
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Combine normal values and file values
    const combined = {
      ...values,
      ...fileValues,
    };
    onSave(combined as T);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 transition-colors">
      <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl w-full max-w-lg relative animate-fadeIn">
        {/* Close Button */}
        <button
          aria-label="Close modal"
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors text-2xl font-bold"
          onClick={onCancel}
          type="button"
          tabIndex={0}
        >
          &times;
        </button>
        {/* Scrollable Form */}
        <div className="flex flex-col max-h-[80vh] overflow-y-auto p-8">
          <h3 className="text-2xl font-bold mb-6 text-center text-primary-700 dark:text-primary-300">
            {title}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-5">
            {(() => {
              const rows = [];
              let i = 0;

              while (i < fields.length) {
                // Group next 2 file fields if found
                if (
                  fields[i].type === "file" &&
                  fields[i + 1]?.type === "file"
                ) {
                  rows.push(
                    <div key={`row-${i}`} className="flex flex-wrap gap-4">
                      {[fields[i], fields[i + 1]].map((field) => (
                        <div
                          key={field.name}
                          className="flex flex-col gap-1 flex-1 min-w-[200px]"
                        >
                          <Label htmlFor={field.name}>
                            {field.label}
                            {field.required && (
                              <span className="text-red-500 ml-1">*</span>
                            )}
                          </Label>
                          <input
                            id={field.name}
                            name={field.name}
                            type="file"
                            accept={field.accept}
                            multiple={field.multiple}
                            required={field.required}
                            disabled={field.disabled}
                            onChange={handleChange}
                            className="block w-full text-sm text-zinc-900 dark:text-white
                  file:mr-4 file:py-2 file:px-4
                  file:rounded-md file:border-0
                  file:text-sm file:font-semibold
                  file:bg-primary file:text-white
                  hover:file:bg-primary/90
                  file:transition-colors file:duration-200
                  border-0 bg-white dark:bg-zinc-900
                  focus:outline-none focus:ring-2 focus:ring-primary
                  disabled:opacity-50 disabled:cursor-not-allowed"
                          />
                        </div>
                      ))}
                    </div>
                  );
                  i += 2; // skip next, already added
                } else {
                  const field = fields[i];
                  rows.push(
                    <div key={field.name} className="flex flex-col gap-1">
                      <Label htmlFor={field.name}>
                        {field.label}
                        {field.required && (
                          <span className="text-red-500 ml-1">*</span>
                        )}
                      </Label>

                      {field.type === "textarea" ? (
                        <Textarea
                          id={field.name}
                          name={field.name}
                          value={(values[field.name as keyof T] as any) || ""}
                          onChange={handleChange}
                          required={field.required}
                          disabled={field.disabled}
                          className="resize-none min-h-[96px] focus-visible:ring-2 focus-visible:ring-primary"
                          placeholder={
                            field.placeholder ||
                            `Enter ${field.label.toLowerCase()}...`
                          }
                        />
                      ) : field.type === "select" && field.options ? (
                        <select
                          id={field.name}
                          name={field.name}
                          value={(values[field.name as keyof T] as any) || ""}
                          onChange={handleChange}
                          required={field.required}
                          disabled={field.disabled}
                          className="border rounded-md px-3 py-2 bg-gray-50 dark:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-primary transition"
                        >
                          <option value="">Select</option>
                          {field.options.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      ) : field.type === "file" ? (
                        <input
                          id={field.name}
                          name={field.name}
                          type="file"
                          accept={field.accept}
                          multiple={field.multiple}
                          required={field.required}
                          disabled={field.disabled}
                          onChange={handleChange}
                          className="block w-full text-sm text-zinc-900 dark:text-white
                file:mr-4 file:py-2 file:px-4
                file:rounded-md file:border-0
                file:text-sm file:font-semibold
                file:bg-primary file:text-white
                hover:file:bg-primary/90
                file:transition-colors file:duration-200
                border-0 bg-white dark:bg-zinc-900
                focus:outline-none focus:ring-2 focus:ring-primary
                disabled:opacity-50 disabled:cursor-not-allowed"
                        />
                      ) : (
                        <Input
                          id={field.name}
                          name={field.name}
                          type={field.type || "text"}
                          value={(values[field.name as keyof T] as any) || ""}
                          onChange={handleChange}
                          required={field.required}
                          disabled={field.disabled}
                          className="focus-visible:ring-2 focus-visible:ring-primary"
                          placeholder={
                            field.placeholder ||
                            `Enter ${field.label.toLowerCase()}...`
                          }
                        />
                      )}
                    </div>
                  );
                  i += 1;
                }
              }

              return rows;
            })()}

            <div className="flex gap-4 justify-end pt-3">
              <Button
                type="button"
                variant="secondary"
                onClick={onCancel}
                disabled={loading}
                className="min-w-[100px]"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={loading}
                className="min-w-[100px]"
              >
                {loading ? (
                  <span>
                    <svg
                      className="inline mr-1 animate-spin h-4 w-4 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                      />
                    </svg>
                    Saving...
                  </span>
                ) : (
                  "Save"
                )}
              </Button>
            </div>
          </form>
        </div>
      </div>
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.97);}
            to { opacity: 1; transform: scale(1);}
          }
          .animate-fadeIn {
            animation: fadeIn 0.18s cubic-bezier(.21,1.02,.73,1.01);
          }
        `}
      </style>
    </div>
  );
}

export type { Field, EditModalProps };
export default EditModal;
