//src/features/vehicles/api/index.ts
import { ApiResponse } from "../../../services/api/types";
import apiUtils from "../../../services/api/apiUtils";
import type { Vehicle } from "../types"; // path adjust karo as per your structure

// ✅ CREATE
export const createVehicleEntry = async (
  data: FormData
): Promise<Vehicle | null> => {
  try {
    const response = await apiUtils.postFormData<Vehicle>("/vehicles", data);
    return response.data;
  } catch (error) {
    console.error("❌ Error uploading vehicle:", error);
    return null;
  }
};


// ✅ UPDATE with FormData support (for file uploads)
export const updateVehicleEntry = async (
  id: number | string,
  data: FormData
): Promise<Vehicle | null> => {
  try {
    const response = await apiUtils.putFormData<Vehicle>(`/vehicles/${id}`, data);
    return response.data;
  } catch (error) {
    console.error(`❌ Error updating vehicle with ID ${id}:`, error);
    return null;
  }
};

// ✅ READ ALL
export const getVehicles = () =>
  apiUtils.get(`/vehicles`);

// ✅ READ ONE
export const getVehicleById = async (
  id: number | string
): Promise<Vehicle | null> => {
  try {
    const response = await apiUtils.get<Vehicle>(`/vehicles/${id}`);
    if (response.success === true) {
      return response.data;
    }
  } catch (error) {
    console.error(`❌ Error fetching vehicle with ID ${id}:`, error);
    return null;
  }
};

// // ✅ READ ALL with Load Assignment ke liye 
export const getSortedVehicles = () =>
  apiUtils.get(`/vehicles/list/all`);


// ✅ READ ONE
export const getSortedVehicleById = async (
  id: number | string
): Promise<Vehicle | null> => {
  try {
    const response = await apiUtils.get<Vehicle>(`/vehicles/list/${id}`);
    if (response.success === true) {
      return response.data;
    }
  } catch (error) {
    console.error(`❌ Error fetching vehicle with ID ${id}:`, error);
    return null;
  }
};



// ✅ DELETE
export const deleteVehicle = async (id: number | string): Promise<boolean> => {
  try {
    await apiUtils.delete<void>(`/vehicles/${id}`);
    return true;
  } catch (error) {
    console.error(`❌ Error deleting vehicle with ID ${id}:`, error);
    return false;
  }
};