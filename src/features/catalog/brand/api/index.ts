// src/features/catalog/brand/api/index.ts
import { ApiResponse } from "../../../../services/api/types";
import apiUtils from "../../../../services/api/apiUtils";
import type { Brand } from "../../types";

// ✅ CREATE
export const createBrand = async (data: Brand): Promise<Brand | null> => {
  try {
    const response = await apiUtils.post<Brand>("/brands", data);
    return response.data;
  } catch (error) {
    console.error("❌ Error creating brand:", error);
    return null;
  }
};

// ✅ UPDATE
export const updateBrand = async (
  id: number | string,
  data: Brand
): Promise<Brand | null> => {
  try {
    const response = await apiUtils.put<Brand>(`/brands/${id}`, data);
    return response.data;
  } catch (error) {
    console.error(`❌ Error updating brand with ID ${id}:`, error);
    return null;
  }
};

// ✅ READ ALL
export const getBrands = () => apiUtils.get<Brand[]>("/brands");

// ✅ READ ONE
export const getBrandById = async (
  id: number | string
): Promise<Brand | null> => {
  try {
    const response = await apiUtils.get<Brand>(`/brands/${id}`);
    if (response.success) return response.data;
  } catch (error) {
    console.error(`❌ Error fetching brand with ID ${id}:`, error);
  }
  return null;
};

// ✅ DELETE
export const deleteBrand = async (id: number | string): Promise<boolean> => {
  try {
    await apiUtils.delete(`/brands/${id}`);
    return true;
  } catch (error) {
    console.error(`❌ Error deleting brand with ID ${id}:`, error);
    return false;
  }
};
