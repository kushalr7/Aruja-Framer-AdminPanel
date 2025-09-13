import React, { useState } from "react";
import { productFormConfig } from "../utils/productFormConfig";

const getInitialFormData = () => {
    const initial: Record<string, any> = {};
    productFormConfig.forEach((field) => {
        if (field.type === "checkbox") {
            initial[field.name] = false;
        } else if (field.type === "file") {
            initial[field.name] = [];
        } else {
            initial[field.name] = "";
        }
    });
    return initial;
};

const ProductForm = () => {
    const [formData, setFormData] = useState<Record<string, any>>(getInitialFormData());

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, type, value, checked, files, multiple } = e.target as any;
        if (type === "checkbox") {
            setFormData((prev) => ({
                ...prev,
                [name]: checked,
            }));
        } else if (type === "file") {
            setFormData((prev) => ({
                ...prev,
                [name]: multiple ? Array.from(files || []) : files?.[0],
            }));
        } else if (type === "number") {
            setFormData((prev) => ({
                ...prev,
                [name]: value === "" ? "" : Number(value),
            }));
        } else {
            setFormData((prev) => ({
                ...prev,
                [name]: value,
            }));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Product Form Submitted:", formData);
        alert("✅ Product added successfully (Dummy for now)");
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {productFormConfig.map((field) => (
                <div key={field.name} className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {field.label} {field.required && <span className="text-red-500">*</span>}
                    </label>

                    {field.type === "textarea" ? (
                        <textarea
                            name={field.name}
                            placeholder={field.placeholder}
                            required={field.required}
                            value={formData[field.name]}
                            onChange={handleChange}
                            className="border border-gray-300 dark:border-gray-600 rounded-lg p-2 focus:ring focus:ring-blue-400 dark:bg-gray-800 dark:text-gray-200"
                        />
                    ) : field.type === "file" ? (
                        <input
                            type="file"
                            name={field.name}
                            accept="image/*"
                            multiple
                            onChange={handleChange}
                            className="border border-gray-300 dark:border-gray-600 rounded-lg p-2 dark:bg-gray-800 dark:text-gray-200"
                        />
                    ) : field.type === "select" ? (
                        <select
                            name={field.name}
                            required={field.required}
                            value={formData[field.name]}
                            onChange={handleChange}
                            className="border border-gray-300 dark:border-gray-600 rounded-lg p-2 dark:bg-gray-800 dark:text-gray-200"
                        >
                            <option value="">Select {field.label}</option>
                            {field.options?.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                </option>
                            ))}
                        </select>
                    ) : field.type === "checkbox" ? (
                        <input
                            type="checkbox"
                            name={field.name}
                            checked={formData[field.name]}
                            onChange={handleChange}
                            className="w-5 h-5"
                        />
                    ) : (
                        <input
                            type={field.type}
                            name={field.name}
                            placeholder={field.placeholder}
                            required={field.required}
                            value={formData[field.name]}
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
                Add Product
            </button>
        </form>
    );
};

export default ProductForm;
