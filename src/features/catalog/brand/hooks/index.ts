// src/features/catalog/brand/hooks/index.ts
import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import type { Brand } from "../../types";
import { createBrand, updateBrand, deleteBrand, getBrands, getBrandById } from "../api";

// Generic list hook for catalog features
export const useCatalogList = <T extends { id: number | string; name: string; status?: boolean | string | undefined }>(
  fetchItems: () => Promise<{ data: T[] }>,
  entityName: string
) => {
  const [items, setItems] = useState<T[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadItems = async () => {
      setLoading(true);
      try {
        const response = await fetchItems();
        setItems(response.data);
      } catch (error) {
        toast.error(`Failed to load ${entityName}.`);
        console.error(`Failed to load ${entityName}:`, error);
      } finally {
        setLoading(false);
      }
    };

    loadItems();
  }, []);

  // Filter items by search and status
  const filteredItems = items.filter((item) => {
    const matchSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = selectedStatus
      ? typeof item.status === 'boolean' 
        ? item.status === (selectedStatus.toLowerCase() === "active")
        : item.status === selectedStatus.toLowerCase()
      : true;
    return matchSearch && matchStatus;
  });

  return {
    items,
    setItems,
    filteredItems,
    searchTerm,
    setSearchTerm,
    selectedStatus,
    setSelectedStatus,
    loading,
  };
};

// Brand-specific API hook
export const useBrandApi = () => {
  const [loading, setLoading] = useState(false);

  const handleCreate = async (data: Omit<Brand, 'id'>): Promise<Brand | null> => {
    setLoading(true);
    try {
      const newBrand = await createBrand(data as Brand);
      if (newBrand) {
        toast.success("Brand created successfully!");
        return newBrand;
      } else {
        toast.error("Failed to create brand.");
        return null;
      }
    } catch (error) {
      toast.error("Error creating brand.");
      console.error("Error creating brand:", error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (id: number | string, data: Brand): Promise<Brand | null> => {
    setLoading(true);
    try {
      const updatedBrand = await updateBrand(id, data);
      if (updatedBrand) {
        toast.success("Brand updated successfully!");
        return updatedBrand;
      } else {
        toast.error("Failed to update brand.");
        return null;
      }
    } catch (error) {
      toast.error("Error updating brand.");
      console.error("Error updating brand:", error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number | string): Promise<boolean> => {
    setLoading(true);
    try {
      const success = await deleteBrand(id);
      if (success) {
        toast.success("Brand deleted successfully!");
        return true;
      } else {
        toast.error("Failed to delete brand.");
        return false;
      }
    } catch (error) {
      toast.error("Error deleting brand.");
      console.error("Error deleting brand:", error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleGetById = async (id: number | string): Promise<Brand | null> => {
    setLoading(true);
    try {
      const brand = await getBrandById(id);
      return brand;
    } catch (error) {
      toast.error("Error fetching brand.");
      console.error("Error fetching brand:", error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    createBrand: handleCreate,
    updateBrand: handleUpdate,
    deleteBrand: handleDelete,
    getBrand: handleGetById,
  };
};

// Brand-specific list hook
export const useBrandList = () => {
  const { items, setItems, filteredItems, searchTerm, setSearchTerm, selectedStatus, setSelectedStatus, loading } = 
    useCatalogList<Brand>(getBrands, "brands");

  const { updateBrand, deleteBrand } = useBrandApi();

  const handleEdit = async (updated: Brand) => {
    try {
      const result = await updateBrand(updated.id, updated);
      if (result) {
        setItems((prev) =>
          prev.map((b) => (b.id === updated.id ? { ...b, ...updated } : b))
        );
      }
    } catch (error) {
      console.error("Error editing brand:", error);
    }
  };

  const handleDelete = async (brandId: number) => {
    try {
      const success = await deleteBrand(brandId);
      if (success) {
        setItems((prev) => prev.filter((b) => b.id !== brandId));
      }
    } catch (error) {
      console.error("Error deleting brand:", error);
    }
  };

  return {
    brands: items,
    filteredBrands: filteredItems,
    searchTerm,
    setSearchTerm,
    selectedStatus,
    setSelectedStatus,
    loading,
    handleEdit,
    handleDelete,
  };
};
