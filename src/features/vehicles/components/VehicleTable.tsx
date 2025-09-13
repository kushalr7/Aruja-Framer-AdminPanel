import React, { useState } from "react";
import type { Vehicle, VehicleDocument } from "../types";
import DataTable, { Column } from "../../../components/list/table/DataTable";
import Pagination from "../../../components/list/table/Pagination";
import Menu from "../../../components/common/Menu";
import  { Field } from "../../../components/list/modal/EditModal";
import { ViewModal, ConfirmationModal } from "../../../components/list/modal";
import EditVehicle from "../components/EditVehicle";
import {
  EllipsisVerticalIcon,
  PencilSquareIcon,
  TrashIcon,
  EyeIcon,
} from "@heroicons/react/24/solid";
import { vehicleFormOptions } from "../utils/vehicleFormConfig";
import { vehicleDocumentFields } from "../utils/vehicleDocumentFields";

const apiBaseUrl = process.env.REACT_APP_API_BASE_URL || "";

interface VehicleTableProps {
  vehicles: Vehicle[];
  onEdit: (vehicle: Vehicle) => Promise<void>;
  onDelete: (vehicleId: number) => Promise<void>;
}

export default function VehicleTable({
  vehicles,
  onEdit,
  onDelete,
}: VehicleTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;
  const [expandedRowId, setExpandedRowId] = useState<number | null>(null);
  const [actionMenuOpen, setActionMenuOpen] = useState<number | null>(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editRow, setEditRow] = useState<Vehicle | null>(null);
  const allVehicleFields = [...vehicleFormOptions, ...vehicleDocumentFields];

  const [editVehicleId, setEditVehicleId] = useState<number | null>(null);

  // View modal states
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [viewRow, setViewRow] = useState<Vehicle | null>(null);

  // Delete confirmation modal state
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const totalPages = Math.ceil(vehicles.length / rowsPerPage);
  const paginatedData = vehicles.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const fields: Field[] = [
    { name: "vehicleNo", label: "Vehicle No", required: true },
    { name: "rcNo", label: "RC No" },
    { name: "insuranceNo", label: "Insurance No" },
    { name: "pucNo", label: "PUC No" },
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

  // const handleEdit = (id: number) => {
  //   const row = vehicles.find((v) => v.id === id);
  //   if (row) {
  //     setEditRow(row);
  //     setEditModalOpen(true);
  //   }
  // };

  const handleEdit = (id: number) => setEditVehicleId(id);

  const handleSave = async (values: Vehicle) => {
    await onEdit(values); // Call parent handler to update in API
    setEditModalOpen(false);
    setEditRow(null);
  };

  const handleCancel = () => {
    setEditModalOpen(false);
    setEditRow(null);
  };

  // Show confirmation before delete
  const handleRequestDelete = (id: number) => {
    setDeleteId(id);
    setConfirmOpen(true);
  };

  // Confirm deletion
  const handleConfirmDelete = async () => {
    if (deleteId !== null) {
      await onDelete(deleteId);
      setDeleteId(null);
      setConfirmOpen(false);
    }
  };

  // Cancel deletion
  const handleCancelDelete = () => {
    setDeleteId(null);
    setConfirmOpen(false);
  };

  const handleView = (id: number) => {
    const row = vehicles.find((v) => v.id === id);
    if (row) {
      setViewRow(row);
      setViewModalOpen(true);
    }
  };

  const columns: Column<Vehicle>[] = [
    {
      header: "S.No.",
      accessor: "serial",
      className: "w-12",
      cell: (_value, _row) =>
        (currentPage - 1) * rowsPerPage +
        paginatedData.findIndex((v) => v === _row) +
        1,
    },
    { header: "Vehicle No", accessor: "vehicleNo" },
    { header: "RC No", accessor: "rcNo" },
    { header: "Insurance No", accessor: "insuranceNo" },
    { header: "PUC No", accessor: "pucNo" },
    { header: "Status", accessor: "status" },
    {
      header: "Documents",
      accessor: "documents",
      cell: (documents: VehicleDocument[], row: Vehicle) => {
        const isExpanded = expandedRowId === row.id;
        const visibleDocs = isExpanded ? documents : documents.slice(0, 2);

        return Array.isArray(documents) && documents.length > 0 ? (
          <div className="flex flex-col gap-1 max-w-xs">
            <div className="flex flex-wrap gap-1">
              {visibleDocs.map((doc) => {
                const fileName = doc.fileUrl?.split("/").pop() || "document";
                const fileHref = `${apiBaseUrl}/assets/vehicles/${fileName}`;
                const expiry = doc.expiryDate ? new Date(doc.expiryDate) : null;

                const daysLeft = expiry
                  ? Math.floor(
                      (expiry.getTime() - Date.now()) / (1000 * 60 * 60 * 24)
                    )
                  : null;

                let badgeColor = "bg-gray-300 text-gray-800";
                if (daysLeft !== null) {
                  if (daysLeft < 0) badgeColor = "bg-red-500 text-white";
                  else if (daysLeft <= 7)
                    badgeColor = "bg-yellow-400 text-black";
                  else badgeColor = "bg-green-500 text-white";
                }

                return (
                  <div key={doc.id} className="flex items-center gap-1 text-xs">
                    <a
                      href={fileHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                      title={doc.documentNo || fileName}
                      className="px-1.5 py-0.5 rounded border text-blue-600 border-blue-400 hover:bg-blue-100 dark:text-blue-400 dark:border-blue-500 dark:hover:bg-blue-800"
                    >
                      {doc.type}
                    </a>
                    {expiry && (
                      <span
                        title={`Expires on ${expiry.toLocaleDateString(
                          "en-IN"
                        )}`}
                        className={`px-1.5 py-0.5 rounded-full ${badgeColor} text-[10px]`}
                      >
                        {expiry.toLocaleDateString("en-IN")}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
            {documents.length > 2 && (
              <button
                onClick={() => setExpandedRowId(isExpanded ? null : row.id)}
                className="text-xs text-blue-500 hover:underline self-start"
              >
                {isExpanded ? "Show Less" : `+${documents.length - 2} more`}
              </button>
            )}
          </div>
        ) : (
          <span className="text-gray-400 italic dark:text-gray-500">
            No documents
          </span>
        );
      },
    },
    {
      header: "Added On",
      accessor: "createdAt",
      cell: (value) =>
        value ? new Date(value).toLocaleDateString("en-IN") : "",
    },
    {
      header: "Action",
      accessor: "action",
      className: "w-16",
      cell: (_value, row: Vehicle) => (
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
                handleView(row.id);
                setActionMenuOpen(null);
              }}
            >
              <EyeIcon className="w-4 h-4 text-blue-500" /> View
            </button>
            <button
              className="flex items-center gap-2 px-4 py-2 w-full hover:bg-gray-100 text-gray-700"
              onClick={() => {
                handleEdit(row.id);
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

  React.useEffect(() => {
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

  const viewFields: Field[] = [
    { name: "vehicleNo", label: "Vehicle No" },
    { name: "rcNo", label: "RC No" },
    { name: "insuranceNo", label: "Insurance No" },
    { name: "pucNo", label: "PUC No" },
    {
      name: "status",
      label: "Status",
      type: "select",
      options: [
        { value: "Active", label: "Active" },
        { value: "Inactive", label: "Inactive" },
      ],
    },
    {
      name: "createdAt",
      label: "Added On",
      type: "date",
    },
  ];

  return (
    <div className="space-y-4 dark:bg-gray-900 p-4 dark:shadow-lg transition-colors">
      <DataTable<Vehicle> columns={columns} data={paginatedData} />
      <div className="pt-2">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>

      {/* {editRow && (
      <EditModal<Vehicle>
        open={editModalOpen}
        title="Edit Vehicle"
        fields={allVehicleFields}
        initialValues={editRow || {}}
        onSave={handleSave}
        onCancel={handleCancel}
        // If EditModal supports options for dropdowns etc:
        options={vehicleFormOptions}
      />
    )} */}

      {editVehicleId && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-black rounded-lg shadow-lg max-w-2xl w-full p-0.5 relative">
            <EditVehicle
              vehicleId={editVehicleId.toString()}
              onSuccess={() => {
                setEditVehicleId(null);
                // Optionally: refresh parent data here if needed
              }}
            />
            <button
              className="absolute top-2 right-2 text-4xl"
              onClick={() => setEditVehicleId(null)}
              title="Close"
            >
              ×
            </button>
          </div>
        </div>
      )}

      {viewRow && (
        <ViewModal<Vehicle>
          open={viewModalOpen}
          title="View Vehicle"
          fields={allVehicleFields}
          values={viewRow}
          onClose={() => {
            setViewRow(null);
            setViewModalOpen(false);
          }}
          options={vehicleFormOptions}
        />
      )}

      <ConfirmationModal
        open={confirmOpen}
        title="Delete Vehicle"
        message="Are you sure you want to delete this vehicle? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </div>
  );
}
