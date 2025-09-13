// src/features/catalog/product/api/index.ts
import { ApiResponse } from "../../../../services/api/types";
import apiUtils from "../../../../services/api/apiUtils";
import type { Product } from "../../types";

// ✅ CREATE (FormData because product images)
export const createProduct = async (
  data: FormData
): Promise<Product | null> => {
  try {
    const response = await apiUtils.postFormData<Product>("/products", data);
    return response.data;
  } catch (error) {
    console.error("❌ Error creating product:", error);
    return null;
  }
};

// ✅ UPDATE
export const updateProduct = async (
  id: number | string,
  data: FormData
): Promise<Product | null> => {
  try {
    const response = await apiUtils.putFormData<Product>(
      `/products/${id}`,
      data
    );
    return response.data;
  } catch (error) {
    console.error(`❌ Error updating product with ID ${id}:`, error);
    return null;
  }
};

// ✅ READ ALL
export const getProducts = () => apiUtils.get<Product[]>("/products");

// ✅ READ ONE
export const getProductById = async (
  id: number | string
): Promise<Product | null> => {
  try {
    const response = await apiUtils.get<Product>(`/products/${id}`);
    if (response.success) return response.data;
  } catch (error) {
    console.error(`❌ Error fetching product with ID ${id}:`, error);
  }
  return null;
};

// ✅ DELETE
export const deleteProduct = async (id: number | string): Promise<boolean> => {
  try {
    await apiUtils.delete(`/products/${id}`);
    return true;
  } catch (error) {
    console.error(`❌ Error deleting product with ID ${id}:`, error);
    return false;
  }
};
