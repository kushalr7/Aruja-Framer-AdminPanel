// src/features/catalog/subcategory/api/index.ts
import { ApiResponse } from "../../../../services/api/types";
import apiUtils from "../../../../services/api/apiUtils";
import type { Subcategory } from "../../types";

// ✅ CREATE
export const createSubcategory = async (
  data: Subcategory
): Promise<Subcategory | null> => {
  try {
    const response = await apiUtils.post<Subcategory>("/subcategories", data);
    return response.data;
  } catch (error) {
    console.error("❌ Error creating subcategory:", error);
    return null;
  }
};

// ✅ UPDATE
export const updateSubcategory = async (
  id: number | string,
  data: Subcategory
): Promise<Subcategory | null> => {
  try {
    const response = await apiUtils.put<Subcategory>(
      `/subcategories/${id}`,
      data
    );
    return response.data;
  } catch (error) {
    console.error(`❌ Error updating subcategory with ID ${id}:`, error);
    return null;
  }
};

// ✅ READ ALL
export const getSubcategories = () =>
  apiUtils.get<Subcategory[]>("/subcategories");

// ✅ READ ONE
export const getSubcategoryById = async (
  id: number | string
): Promise<Subcategory | null> => {
  try {
    const response = await apiUtils.get<Subcategory>(`/subcategories/${id}`);
    if (response.success) return response.data;
  } catch (error) {
    console.error(`❌ Error fetching subcategory with ID ${id}:`, error);
  }
  return null;
};

// ✅ Category-wise fetch
export const getSubcategoriesByCategory = (
  categoryId: number | string
) => apiUtils.get<Subcategory[]>(`/subcategories/category/${categoryId}`);

// ✅ DELETE
export const deleteSubcategory = async (
  id: number | string
): Promise<boolean> => {
  try {
    await apiUtils.delete(`/subcategories/${id}`);
    return true;
  } catch (error) {
    console.error(`❌ Error deleting subcategory with ID ${id}:`, error);
    return false;
  }
};
