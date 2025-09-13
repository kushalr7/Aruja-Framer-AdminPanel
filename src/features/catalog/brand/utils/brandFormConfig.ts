// src/features/brands/utils/brandFormConfig.ts

export const brandFormOptions = [
  {
    label: "Brand Name",
    name: "brandName",
    type: "text",
    placeholder: "Enter Brand Name (e.g., Tata, Mahindra)",
    required: true,
  },
  {
    label: "Country of Origin",
    name: "originCountry",
    type: "text",
    placeholder: "Enter Country (e.g., India, Japan)",
    required: true,
  },
  {
    label: "Established Year",
    name: "establishedYear",
    type: "number",
    placeholder: "e.g., 1945",
    required: false,
  },
  {
    label: "Brand Logo",
    name: "brandLogo",
    type: "file",
    placeholder: "Upload Brand Logo",
    required: false,
  },
  {
    label: "Description",
    name: "description",
    type: "textarea",
    placeholder: "Enter some details about the brand...",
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

export const groupedBrandFields = [
  {
    label: "Logo",
    docName: "brandLogo",
  },
  {
    label: "Establishment",
    numberName: "establishedYear",
    numberPlaceholder: "e.g., 1945",
  },
  {
    label: "Origin",
    numberName: "originCountry",
    numberPlaceholder: "e.g., India",
  }
];
