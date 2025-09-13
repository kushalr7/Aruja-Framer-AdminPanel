// src/features/vehicles/utils/vehicleFormConfig.ts

export const vehicleFormOptions = [
  {
    label: "Vehicle Number",
    name: "vehicleNo",
    type: "text",
    placeholder: "MP09 AB 1234",
    required: true,
  },
  //tyreCount
  {
    label: "Tyre Count",
    name: "tyreCount",
    type: "number",
    placeholder: "Enter number of tyres",
    required: true,
  },
  {
    label: "RC Number",
    name: "rcNo",
    type: "text",
    placeholder: "RC123456",
    required: true,
  },
  {
    label: "Permit MP Number",
    name: "mpPermitNo",
    type: "text",
    placeholder: "MP Permit Number",
    required: true,
  },
  {
    label: "Permit MP Expiry",
    name: "mpPermitExpiry",
    type: "date",
    placeholder: "Select Expiry Date",
    required: false,
  },
  {
    label: "Permit NP Number",
    name: "npPermitNo",
    type: "text",
    placeholder: "NP Permit Number",
    required: true,
  },
  {
    label: "Permit NP Expiry",
    name: "npPermitExpiry",
    type: "date",
    placeholder: "Select Expiry Date",
    required: false,
  },
  {
    label: "Fitness Certificate Number",
    name: "fitnessNo",
    type: "text",
    placeholder: "FIT123456",
    required: true,
  },
  {
    label: "Fitness Expiry",
    name: "fitnessExpiry",
    type: "date",
    placeholder: "Select Expiry Date",
    required: false,
  },
  {
    label: "Insurance Number",
    name: "insuranceNo",
    type: "text",
    placeholder: "INS123456",
    required: true,
  },
  {
    label: "Insurance Expiry",
    name: "insuranceExpiry",
    type: "date",
    placeholder: "Select Expiry Date",
    required: false,
  },
  {
    label: "Road Tax Number",
    name: "roadTaxNo",
    type: "text",
    placeholder: "RT123456",
    required: true,
  },
  {
    label: "Road Tax Expiry",
    name: "roadTaxExpiry",
    type: "date",
    placeholder: "Select Expiry Date",
    required: false,
  },
  {
    label: "PUC Number",
    name: "pucNo",
    type: "text",
    placeholder: "PUC123456",
    required: true,
  },
  {
    label: "PUC Expiry",
    name: "pucExpiry",
    type: "date",
    placeholder: "Select Expiry Date",
    required: false,
  },
  {
    label: "Note",
    name: "note",
    type: "textarea",
    placeholder: "Enter any additional notes...",
    required: false,
  },
];

export const groupedVehicleFields = [

  {
    label: "Insurance",
    numberName: "insuranceNo",
    numberPlaceholder: "INS123456",
    docName: "insuranceDocument",
    expireName: "insuranceExpiry",
  },
  {
    label: "Permit MP",
    numberName: "mpPermitNo", // mpPermitNo
    numberPlaceholder: "MP Permit No",
    docName: "mpPermitDocument",
    expireName: "mpPermitExpiry",
  },
  {
    label: "Permit NP",
    numberName: "npPermitNo", // npPermitNo
    numberPlaceholder: "NP Permit No",
    docName: "npPermitDocument",
    expireName: "npPermitExpiry",
  },
  {
    label: "Fitness Certificate",
    numberName: "fitnessNo",
    numberPlaceholder: "FIT123456",
    docName: "fitnessDocument",
    expireName: "fitnessExpiry"
  },
  {
    label: "Road Tax",
    numberName: "roadTaxNo",
    numberPlaceholder: "RT123456",
    docName: "roadTaxDocument",
    expireName: "roadTaxExpiry"
  },
  {
    label: "PUC",
    numberName: "pucNo",
    numberPlaceholder: "PUC123456",
    docName: "pucDocument",
    expireName: "pucExpiry"
  },
  {
    label: "RC",
    numberName: "rcNo",
    numberPlaceholder: "RC123456",
    docName: "rcDocument",
  }
];

