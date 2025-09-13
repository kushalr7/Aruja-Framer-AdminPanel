import React, { useState } from "react";
// import { subCategoryFormOptions } from "";
import { subCategoryFormOptions } from "../utils/subcategoryFormConfig";

const SubCategoryAddForm = () => {
  const [formData, setFormData] = useState<Record<string, any>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type, files } = e.target as any;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "file" ? files?.[0] : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("SubCategory Form Submitted:", formData);
    alert("✅ SubCategory added successfully (Dummy for now)");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {subCategoryFormOptions.map((field) => (
        <div key={field.name} className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {field.label} {field.required && <span className="text-red-500">*</span>}
          </label>

          {field.type === "textarea" ? (
            <textarea
              name={field.name}
              placeholder={field.placeholder}
              required={field.required}
              onChange={handleChange}
              className="border border-gray-300 dark:border-gray-600 rounded-lg p-2 focus:ring focus:ring-blue-400 dark:bg-gray-800 dark:text-gray-200"
            />
          ) : field.type === "select" ? (
            <select
              name={field.name}
              required={field.required}
              onChange={handleChange}
              className="border border-gray-300 dark:border-gray-600 rounded-lg p-2 dark:bg-gray-800 dark:text-gray-200"
            >
              <option value="">Select {field.label}</option>
              {field.options?.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          ) : (
            <input
              type={field.type}
              name={field.name}
              placeholder={field.placeholder}
              required={field.required}
              onChange={handleChange}
              className="border border-gray-300 dark:border-gray-600 rounded-lg p-2 focus:ring focus:ring-blue-400 dark:bg-gray-800 dark:text-gray-200"
            />
          )}
        </div>
      ))}

      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-md transition"
      >
        Add SubCategory
      </button>
    </form>
  );
};

export default SubCategoryAddForm;
