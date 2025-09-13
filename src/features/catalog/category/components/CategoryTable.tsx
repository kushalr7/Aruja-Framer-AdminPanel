// src/features/catalog/components/CategoryTable.tsx

import React, { useState, useEffect } from "react";
import type { Category } from "../../types";
import DataTable, { Column } from "../../../../components/list/table/DataTable";
import Pagination from "../../../../components/list/table/Pagination";
import Menu from "../../../../components/common/Menu";
import { Field } from "../../../../components/list/modal/EditModal";
import { ViewModal, ConfirmationModal } from "../../../../components/list/modal";
import {
  EllipsisVerticalIcon,
  PencilSquareIcon,
  TrashIcon,
  EyeIcon,
} from "@heroicons/react/24/solid";

interface CategoryTableProps {
  categories: Category[];
  onEdit: (category: Category) => Promise<void>;
  onDelete: (categoryId: number) => Promise<void>;
}

const CategoryTable: React.FC<CategoryTableProps> = ({
  categories,
  onEdit,
  onDelete,
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;
  const [actionMenuOpen, setActionMenuOpen] = useState<number | null>(null);

  // View modal
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [viewRow, setViewRow] = useState<Category | null>(null);

  // Edit modal (inline simple)
  const [editRow, setEditRow] = useState<Category | null>(null);

  // Delete confirmation
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const totalPages = Math.ceil(categories.length / rowsPerPage);
  const paginatedData = categories.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const handleEdit = (row: Category) => {
    setEditRow(row);
  };

  const handleSave = async (values: Category) => {
    await onEdit(values);
    setEditRow(null);
  };

  const handleCancel = () => {
    setEditRow(null);
  };

  const handleView = (row: Category) => {
    setViewRow(row);
    setViewModalOpen(true);
  };

  const handleRequestDelete = (id: number) => {
    setDeleteId(id);
    setConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (deleteId !== null) {
      await onDelete(deleteId);
      setDeleteId(null);
      setConfirmOpen(false);
    }
  };

  const handleCancelDelete = () => {
    setDeleteId(null);
    setConfirmOpen(false);
  };

  // Table columns
  const columns: Column<Category>[] = [
    {
      header: "S.No.",
      accessor: "serial",
      className: "w-12",
      cell: (_value, _row) =>
        (currentPage - 1) * rowsPerPage +
        paginatedData.findIndex((c) => c === _row) +
        1,
    },
    { header: "Category Name", accessor: "name" },
    { header: "Slug", accessor: "slug" },
    { header: "Description", accessor: "description" },
    { header: "Status", accessor: "status" },
    {
      header: "Action",
      accessor: "action",
      className: "w-16",
      cell: (_value, row: Category) => (
        <div className="relative flex justify-center items-center">
          <button
            className="p-1 rounded hover:bg-gray-200"
            onClick={() =>
              setActionMenuOpen(actionMenuOpen === row.id ? null : row.id)
            }
          >
            <EllipsisVerticalIcon className="w-5 h-5 text-gray-500" />
          </button>
          <Menu
            open={actionMenuOpen === row.id}
            onClose={() => setActionMenuOpen(null)}
          >
            <button
              className="flex items-center gap-2 px-4 py-2 w-full hover:bg-gray-100 text-gray-700"
              onClick={() => {
                handleView(row);
                setActionMenuOpen(null);
              }}
            >
              <EyeIcon className="w-4 h-4 text-blue-500" /> View
            </button>
            <button
              className="flex items-center gap-2 px-4 py-2 w-full hover:bg-gray-100 text-gray-700"
              onClick={() => {
                handleEdit(row);
                setActionMenuOpen(null);
              }}
            >
              <PencilSquareIcon className="w-4 h-4 text-green-500" /> Edit
            </button>
            <button
              className="flex items-center gap-2 px-4 py-2 w-full hover:bg-gray-100 text-gray-700"
              onClick={() => {
                handleRequestDelete(row.id);
                setActionMenuOpen(null);
              }}
            >
              <TrashIcon className="w-4 h-4 text-red-500" /> Delete
            </button>
          </Menu>
        </div>
      ),
    },
  ];

  // Close action menu on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest(".relative")) {
        setActionMenuOpen(null);
      }
    };
    if (actionMenuOpen !== null) {
      document.addEventListener("mousedown", handleClick);
    }
    return () => document.removeEventListener("mousedown", handleClick);
  }, [actionMenuOpen]);

  // Fields for view/edit modals
  const fields: Field[] = [
    { name: "name", label: "Category Name", required: true },
    { name: "slug", label: "Slug" },
    { name: "description", label: "Description" },
    {
      name: "status",
      label: "Status",
      type: "select",
      options: [
        { value: "Active", label: "Active" },
        { value: "Inactive", label: "Inactive" },
      ],
    },
  ];

  return (
    <div className="space-y-4 dark:bg-gray-900 p-4 dark:shadow-lg transition-colors">
      <DataTable<Category> columns={columns} data={paginatedData} />
      <div className="pt-2">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>

      {/* Edit Modal */}
      {editRow && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg max-w-lg w-full p-4 relative">
            <h2 className="text-lg font-bold mb-4">Edit Category</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSave(editRow);
              }}
              className="space-y-3"
            >
              <div>
                <label className="block text-sm font-medium">Category Name</label>
                <input
                  type="text"
                  value={editRow.name}
                  onChange={(e) =>
                    setEditRow({ ...editRow, name: e.target.value })
                  }
                  className="w-full border rounded p-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Slug</label>
                <input
                  type="text"
                  value={editRow.slug}
                  onChange={(e) =>
                    setEditRow({ ...editRow, slug: e.target.value })
                  }
                  className="w-full border rounded p-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Status</label>
                <select
                  value={editRow.isActive ? "Active" : "Inactive"}
                  onChange={(e) =>
                    setEditRow({
                      ...editRow,
                      isActive: e.target.value === "Active",
                    })
                  }
                  className="w-full border rounded p-2"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Modal */}
      {viewRow && (
        <ViewModal<Category>
          open={viewModalOpen}
          title="View Category"
          fields={fields}
          values={viewRow}
          onClose={() => {
            setViewRow(null);
            setViewModalOpen(false);
          }}
        />
      )}

      {/* Delete Confirmation */}
      <ConfirmationModal
        open={confirmOpen}
        title="Delete Category"
        message="Are you sure you want to delete this category? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </div>
  );
};

export default CategoryTable;
