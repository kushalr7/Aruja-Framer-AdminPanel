// src/features/catalog/subcategory/hooks/index.ts
import { useState } from "react";
import { toast } from "react-hot-toast";
import type { Subcategory } from "../../types";
import { 
  createSubcategory, 
  updateSubcategory, 
  deleteSubcategory, 
  getSubcategories, 
  getSubcategoryById,
  getSubcategoriesByCategory 
} from "../api";
import { useCatalogList } from "../../brand/hooks";

// Subcategory-specific API hook
export const useSubcategoryApi = () => {
  const [loading, setLoading] = useState(false);

  const handleCreate = async (data: Omit<Subcategory, 'id'>): Promise<Subcategory | null> => {
    setLoading(true);
    try {
      const newSubcategory = await createSubcategory(data as Subcategory);
      if (newSubcategory) {
        toast.success("Subcategory created successfully!");
        return newSubcategory;
      } else {
        toast.error("Failed to create subcategory.");
        return null;
      }
    } catch (error) {
      toast.error("Error creating subcategory.");
      console.error("Error creating subcategory:", error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (id: number | string, data: Subcategory): Promise<Subcategory | null> => {
    setLoading(true);
    try {
      const updatedSubcategory = await updateSubcategory(id, data);
      if (updatedSubcategory) {
        toast.success("Subcategory updated successfully!");
        return updatedSubcategory;
      } else {
        toast.error("Failed to update subcategory.");
        return null;
      }
    } catch (error) {
      toast.error("Error updating subcategory.");
      console.error("Error updating subcategory:", error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number | string): Promise<boolean> => {
    setLoading(true);
    try {
      const success = await deleteSubcategory(id);
      if (success) {
        toast.success("Subcategory deleted successfully!");
        return true;
      } else {
        toast.error("Failed to delete subcategory.");
        return false;
      }
    } catch (error) {
      toast.error("Error deleting subcategory.");
      console.error("Error deleting subcategory:", error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleGetById = async (id: number | string): Promise<Subcategory | null> => {
    setLoading(true);
    try {
      const subcategory = await getSubcategoryById(id);
      return subcategory;
    } catch (error) {
      toast.error("Error fetching subcategory.");
      console.error("Error fetching subcategory:", error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const handleGetByCategory = async (categoryId: number | string): Promise<Subcategory[]> => {
    setLoading(true);
    try {
      const response = await getSubcategoriesByCategory(categoryId);
      return response.data;
    } catch (error) {
      toast.error("Error fetching subcategories by category.");
      console.error("Error fetching subcategories by category:", error);
      return [];
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    createSubcategory: handleCreate,
    updateSubcategory: handleUpdate,
    deleteSubcategory: handleDelete,
    getSubcategory: handleGetById,
    getSubcategoriesByCategory: handleGetByCategory,
  };
};

// Subcategory-specific list hook
export const useSubcategoryList = () => {
  const { items, setItems, filteredItems, searchTerm, setSearchTerm, selectedStatus, setSelectedStatus, loading } = 
    useCatalogList<Subcategory>(getSubcategories, "subcategories");

  const { updateSubcategory, deleteSubcategory } = useSubcategoryApi();

  const handleEdit = async (updated: Subcategory) => {
    try {
      const result = await updateSubcategory(updated.id, updated);
      if (result) {
        setItems((prev) =>
          prev.map((s) => (s.id === updated.id ? { ...s, ...updated } : s))
        );
      }
    } catch (error) {
      console.error("Error editing subcategory:", error);
    }
  };

  const handleDelete = async (subcategoryId: number) => {
    try {
      const success = await deleteSubcategory(subcategoryId);
      if (success) {
        setItems((prev) => prev.filter((s) => s.id !== subcategoryId));
      }
    } catch (error) {
      console.error("Error deleting subcategory:", error);
    }
  };

  return {
    subcategories: items,
    filteredSubcategories: filteredItems,
    searchTerm,
    setSearchTerm,
    selectedStatus,
    setSelectedStatus,
    loading,
    handleEdit,
    handleDelete,
  };
};
