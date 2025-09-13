// src/features/catalog/utils/categoryFormConfig.ts

export const categoryFormOptions = [
  {
    label: "Category Name",
    name: "categoryName",
    type: "text",
    placeholder: "Enter Category Name (e.g., Electronics, Clothing)",
    required: true,
  },
  {
    label: "Slug",
    name: "slug",
    type: "text",
    placeholder: "Unique identifier (e.g., electronics, clothing)",
    required: true,
  },
  {
    label: "Status",
    name: "status",
    type: "select",
    options: ["Active", "Inactive"],
    placeholder: "Select Status",
    required: true,
  },
  {
    label: "Description",
    name: "description",
    type: "textarea",
    placeholder: "Enter some details about the category...",
    required: false,
  },
  {
    label: "Note",
    name: "note",
    type: "textarea",
    placeholder: "Any additional notes...",
    required: false,
  },
];

export const groupedCategoryFields = [
  {
    label: "Slug",
    docName: "slug",
  },
  {
    label: "Status",
    docName: "status",
  },
];
