// src/features/vehicles/types.ts


export interface VehicleDocument {
  id: number;
  type: string; // e.g., "RC", "Insurance", "PUC"
  fileUrl: string;
  expiryDate?: string; // optional, if applicable
  documentNo?: string; // optional, if applicable
}

export interface Vehicle {
  documents: boolean;
  id: number;
  vehicleNo: string;
  rcNo: string;
  insuranceNo: string;
  pucNo: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}


export interface VehicleFormData {
  vehicleNo: string;
  tyreCount: number;
  rcNo: string;
  permitMpNo: string;
  permitNpNo: string;
  fitnessNo: string;
  insuranceNo: string;
  roadTaxNo: string;
  pucNo: string;
}

export interface VehicleFormOptions {
  label: string;
  name: keyof VehicleFormData;
  type: string;
  placeholder: string;
  required: boolean;
}

// Example of how to use the VehicleFormData interface
//import { Vehicle } from '@/features/vehicles/types';
