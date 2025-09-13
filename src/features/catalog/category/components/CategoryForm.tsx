// src/features/catalog/components/CategoryAddForm.tsx

import React, { useState } from "react";
import { categoryFormOptions } from "../utils/categoryFormConfig";

const CategoryAddForm = () => {
  const [formData, setFormData] = useState<Record<string, any>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type, files } = e.target as any;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "file" ? files?.[0] : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Category Form Submitted:", formData);
    alert("✅ Category added successfully (Dummy for now)");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {categoryFormOptions.map((field) => (
        <div key={field.name} className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {field.label}{" "}
            {field.required && <span className="text-red-500">*</span>}
          </label>

          {field.type === "textarea" ? (
            <textarea
              name={field.name}
              placeholder={field.placeholder}
              required={field.required}
              onChange={handleChange}
              className="border border-gray-300 dark:border-gray-600 rounded-lg p-2 focus:ring focus:ring-blue-400 dark:bg-gray-800 dark:text-gray-200"
            />
          ) : field.type === "file" ? (
            <input
              type="file"
              name={field.name}
              accept="image/*"
              onChange={handleChange}
              className="border border-gray-300 dark:border-gray-600 rounded-lg p-2 dark:bg-gray-800 dark:text-gray-200"
            />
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
        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg shadow-md transition"
      >
        Add Category
      </button>
    </form>
  );
};

export default CategoryAddForm;
