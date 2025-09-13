// src/features/catalog/product/hooks/index.ts
import { useState } from "react";
import { toast } from "react-hot-toast";
import type { Product } from "../../types";
import { 
  createProduct, 
  updateProduct, 
  deleteProduct, 
  getProducts, 
  getProductById 
} from "../api";
import { useCatalogList } from "../../brand/hooks";

// Product-specific API hook
export const useProductApi = () => {
  const [loading, setLoading] = useState(false);

  const handleCreate = async (data: FormData): Promise<Product | null> => {
    setLoading(true);
    try {
      const newProduct = await createProduct(data);
      if (newProduct) {
        toast.success("Product created successfully!");
        return newProduct;
      } else {
        toast.error("Failed to create product.");
        return null;
      }
    } catch (error) {
      toast.error("Error creating product.");
      console.error("Error creating product:", error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (id: number | string, data: FormData): Promise<Product | null> => {
    setLoading(true);
    try {
      const updatedProduct = await updateProduct(id, data);
      if (updatedProduct) {
        toast.success("Product updated successfully!");
        return updatedProduct;
      } else {
        toast.error("Failed to update product.");
        return null;
      }
    } catch (error) {
      toast.error("Error updating product.");
      console.error("Error updating product:", error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number | string): Promise<boolean> => {
    setLoading(true);
    try {
      const success = await deleteProduct(id);
      if (success) {
        toast.success("Product deleted successfully!");
        return true;
      } else {
        toast.error("Failed to delete product.");
        return false;
      }
    } catch (error) {
      toast.error("Error deleting product.");
      console.error("Error deleting product:", error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleGetById = async (id: number | string): Promise<Product | null> => {
    setLoading(true);
    try {
      const product = await getProductById(id);
      return product;
    } catch (error) {
      toast.error("Error fetching product.");
      console.error("Error fetching product:", error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    createProduct: handleCreate,
    updateProduct: handleUpdate,
    deleteProduct: handleDelete,
    getProduct: handleGetById,
  };
};

// Product-specific list hook
export const useProductList = () => {
  const { items, setItems, filteredItems, searchTerm, setSearchTerm, selectedStatus, setSelectedStatus, loading } = 
    useCatalogList<Product>(getProducts, "products");

  const { updateProduct, deleteProduct } = useProductApi();

  const handleEdit = async (id: number | string, data: FormData) => {
    try {
      const result = await updateProduct(id, data);
      if (result) {
        setItems((prev) =>
          prev.map((p) => (p.id === result.id ? { ...p, ...result } : p))
        );
      }
    } catch (error) {
      console.error("Error editing product:", error);
    }
  };

  const handleDelete = async (productId: number | string) => {
    try {
      const success = await deleteProduct(productId);
      if (success) {
        setItems((prev) => prev.filter((p) => p.id !== productId));
      }
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  return {
    products: items,
    filteredProducts: filteredItems,
    searchTerm,
    setSearchTerm,
    selectedStatus,
    setSelectedStatus,
    loading,
    handleEdit,
    handleDelete,
  };
};
