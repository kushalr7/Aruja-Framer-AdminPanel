// src/features/catalog/pages/CategoryList.tsx

import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import type { Category } from "../../types";
import CategoryTable from "../components/CategoryTable";
import SearchInput from "../../../../components/common/SearchInput";
import FilterSelect from "../../../../components/common/FilterSelect";
import Loader from "../../../../components/common/Loader";

const CategoryList = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [loading, setLoading] = useState(true);

// Dummy data for now (replace with API later)
const dummyCategories: Category[] = [
    {
        id: 1,
        name: "Electronics",
        slug: "electronics",
        isActive: true,
    },
    {
        id: 2,
        name: "Clothing",
        slug: "clothing",
        isActive: false,
    },
    {
        id: 3,
        name: "Furniture",
        slug: "furniture",
        isActive: true,
    },
];

  useEffect(() => {
    (async () => {
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 500)); // simulate API delay
      try {
        setCategories(dummyCategories);
      } catch (error) {
        toast.error("Failed to load categories.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Filter categories by search and status
  const filteredCategories = categories.filter((c) => {
    const matchSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = selectedStatus
      ? c.isActive === (selectedStatus.toLowerCase() === "active")
      : true;
    return matchSearch && matchStatus;
  });

  // Handler to edit category
  const handleEdit = async (updated: Category) => {
    try {
      setCategories((prev) =>
        prev.map((c) => (c.id === updated.id ? { ...c, ...updated } : c))
      );
      toast.success("Category updated successfully.");
    } catch (error) {
      toast.error("Failed to update category.");
    }
  };

  // Handler to delete category
  const handleDelete = async (categoryId: number) => {
    try {
      setCategories((prev) => prev.filter((c) => c.id !== categoryId));
      toast.success("Category deleted successfully.");
    } catch (error) {
      toast.error("Failed to delete category.");
    }
  };

  return (
    <div className="overflow-x-auto bg-white dark:bg-zinc-900 rounded-xl shadow p-4 text-dark dark:text-light">
      <h2 className="text-lg font-bold mb-3">All Categories List</h2>
      <div className="flex flex-wrap gap-4 -mt-12 items-end justify-end px-6">
        <SearchInput value={searchTerm} onChange={setSearchTerm} />
        <FilterSelect
          label="Status"
          value={selectedStatus}
          onChange={setSelectedStatus}
          options={["Active", "Inactive"]}
        />
      </div>
      {loading ? (
        <Loader />
      ) : (
        <CategoryTable
          categories={filteredCategories}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
};

export default CategoryList;

export type Category = {
  id: number;
  name: string;
  slug: string;
  status: "Active" | "Inactive";
  description?: string;
};
