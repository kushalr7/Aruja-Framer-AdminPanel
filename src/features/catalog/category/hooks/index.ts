// src/features/catalog/category/hooks/index.ts
import { useState } from "react";
import { toast } from "react-hot-toast";
import type { Category } from "../../types";
import { createCategory, updateCategory, deleteCategory, getCategories, getCategoryById } from "../api";
import { useCatalogList } from "../../brand/hooks";

// Category-specific API hook
export const useCategoryApi = () => {
  const [loading, setLoading] = useState(false);

  const handleCreate = async (data: Omit<Category, 'id'>): Promise<Category | null> => {
    setLoading(true);
    try {
      const newCategory = await createCategory(data as Category);
      if (newCategory) {
        toast.success("Category created successfully!");
        return newCategory;
      } else {
        toast.error("Failed to create category.");
        return null;
      }
    } catch (error) {
      toast.error("Error creating category.");
      console.error("Error creating category:", error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (id: number | string, data: Category): Promise<Category | null> => {
    setLoading(true);
    try {
      const updatedCategory = await updateCategory(id, data);
      if (updatedCategory) {
        toast.success("Category updated successfully!");
        return updatedCategory;
      } else {
        toast.error("Failed to update category.");
        return null;
      }
    } catch (error) {
      toast.error("Error updating category.");
      console.error("Error updating category:", error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number | string): Promise<boolean> => {
    setLoading(true);
    try {
      const success = await deleteCategory(id);
      if (success) {
        toast.success("Category deleted successfully!");
        return true;
      } else {
        toast.error("Failed to delete category.");
        return false;
      }
    } catch (error) {
      toast.error("Error deleting category.");
      console.error("Error deleting category:", error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleGetById = async (id: number | string): Promise<Category | null> => {
    setLoading(true);
    try {
      const category = await getCategoryById(id);
      return category;
    } catch (error) {
      toast.error("Error fetching category.");
      console.error("Error fetching category:", error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    createCategory: handleCreate,
    updateCategory: handleUpdate,
    deleteCategory: handleDelete,
    getCategory: handleGetById,
  };
};

// Category-specific list hook
export const useCategoryList = () => {
  const { items, setItems, filteredItems, searchTerm, setSearchTerm, selectedStatus, setSelectedStatus, loading } = 
    useCatalogList<Category>(getCategories, "categories");

  const { updateCategory, deleteCategory } = useCategoryApi();

  const handleEdit = async (updated: Category) => {
    try {
      const result = await updateCategory(updated.id, updated);
      if (result) {
        setItems((prev) =>
          prev.map((c) => (c.id === updated.id ? { ...c, ...updated } : c))
        );
      }
    } catch (error) {
      console.error("Error editing category:", error);
    }
  };

  const handleDelete = async (categoryId: number) => {
    try {
      const success = await deleteCategory(categoryId);
      if (success) {
        setItems((prev) => prev.filter((c) => c.id !== categoryId));
      }
    } catch (error) {
      console.error("Error deleting category:", error);
    }
  };

  return {
    categories: items,
    filteredCategories: filteredItems,
    searchTerm,
    setSearchTerm,
    selectedStatus,
    setSelectedStatus,
    loading,
    handleEdit,
    handleDelete,
  };
};
