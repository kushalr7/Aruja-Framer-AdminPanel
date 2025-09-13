export const subCategoryFormOptions = [
  {
    label: "SubCategory Name",
    name: "subCategoryName",
    type: "text",
    placeholder: "Enter SubCategory Name (e.g., Smartphones, Jeans)",
    required: true,
  },
  {
    label: "Slug",
    name: "slug",
    type: "text",
    placeholder: "Unique identifier (e.g., smartphones, jeans)",
    required: true,
  },
  {
    label: "Parent Category",
    name: "category",
    type: "select",
    options: ["Electronics", "Clothing", "Home Appliances"], // later fetch dynamically
    required: true,
  },
  {
    label: "Status",
    name: "status",
    type: "select",
    options: ["Active", "Inactive"],
    required: true,
  },
  {
    label: "Description",
    name: "description",
    type: "textarea",
    placeholder: "Enter some details about the subcategory...",
    required: false,
  },
];
