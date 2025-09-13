// src/features/catalog/category/api/index.ts
import { ApiResponse } from "../../../../services/api/types";
import apiUtils from "../../../../services/api/apiUtils";
import type { Category } from "../../types";

// ✅ CREATE
export const createCategory = async (
  data: Category
): Promise<Category | null> => {
  try {
    const response = await apiUtils.post<Category>("/categories", data);
    return response.data;
  } catch (error) {
    console.error("❌ Error creating category:", error);
    return null;
  }
};

// ✅ UPDATE
export const updateCategory = async (
  id: number | string,
  data: Category
): Promise<Category | null> => {
  try {
    const response = await apiUtils.put<Category>(`/categories/${id}`, data);
    return response.data;
  } catch (error) {
    console.error(`❌ Error updating category with ID ${id}:`, error);
    return null;
  }
};

// ✅ READ ALL
export const getCategories = () => apiUtils.get<Category[]>("/categories");

// ✅ READ ONE
export const getCategoryById = async (
  id: number | string
): Promise<Category | null> => {
  try {
    const response = await apiUtils.get<Category>(`/categories/${id}`);
    if (response.success) return response.data;
  } catch (error) {
    console.error(`❌ Error fetching category with ID ${id}:`, error);
  }
  return null;
};

// ✅ DELETE
export const deleteCategory = async (id: number | string): Promise<boolean> => {
  try {
    await apiUtils.delete(`/categories/${id}`);
    return true;
  } catch (error) {
    console.error(`❌ Error deleting category with ID ${id}:`, error);
    return false;
  }
};
