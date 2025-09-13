// src/features/catalog/utils/productFormConfig.ts

import { Brand, Category, Subcategory } from "../../types";

export interface ProductFormField {
    name: string;
    label: string;
    type: "text" | "number" | "select" | "textarea" | "file" | "checkbox";
    placeholder?: string;
    options?: { value: string | number; label: string }[];
    required?: boolean;
}

// Dummy data updated to match types.ts
export const dummyBrands: Brand[] = [
    { id: 1, name: "Nike", description: "Nike Brand", slug: "nike", status: true },
    { id: 2, name: "Adidas", description: "Adidas Brand", slug: "adidas", status: true },
];

export const dummyCategories: Category[] = [
    { id: 1, name: "Clothing", slug: "clothing", isActive: true },
    { id: 2, name: "Electronics", slug: "electronics", isActive: true },
];

export const dummySubCategories: Subcategory[] = [
    { id: 1, name: "Shoes", categoryId: 1, isActive: true },
    { id: 2, name: "T-Shirts", categoryId: 1, isActive: true },
    { id: 3, name: "Mobiles", categoryId: 2, isActive: true },
];

export const productFormConfig: ProductFormField[] = [
    { name: "name", label: "Product Name", type: "text", placeholder: "Enter product name", required: true },
    { name: "sku", label: "SKU Code", type: "text", placeholder: "Unique SKU", required: true },

    {
        name: "brandId",
        label: "Brand",
        type: "select",
        options: dummyBrands.map((b) => ({ value: b.id, label: b.name })),
        required: true,
    },
    {
        name: "categoryId",
        label: "Category",
        type: "select",
        options: dummyCategories.map((c) => ({ value: c.id, label: c.name })),
        required: true,
    },
    {
        name: "subCategoryId",
        label: "Sub Category",
        type: "select",
        options: dummySubCategories.map((s) => ({ value: s.id, label: s.name })),
        required: true,
    },

    { name: "price", label: "Price (₹)", type: "number", placeholder: "Enter price", required: true },
    { name: "discount", label: "Discount (%)", type: "number", placeholder: "Enter discount" },
    { name: "tax", label: "Tax (%)", type: "number", placeholder: "Enter tax percentage" },
    { name: "stock", label: "Stock Quantity", type: "number", placeholder: "Enter stock qty", required: true },

    { name: "images", label: "Product Images", type: "file" },
    { name: "description", label: "Description", type: "textarea", placeholder: "Enter detailed description" },

    { name: "isReturnable", label: "Returnable", type: "checkbox" },
    { name: "isCancellable", label: "Cancellable", type: "checkbox" },

    {
        name: "status",
        label: "Status",
        type: "select",
        options: [
            { value: "active", label: "Active" },
            { value: "inactive", label: "Inactive" },
            { value: "draft", label: "Draft" },
        ],
        required: true,
    },
];
