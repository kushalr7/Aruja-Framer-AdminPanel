import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { getVehicles, updateVehicleEntry, deleteVehicle } from "../api";
import type { Vehicle } from "../types";
import VehicleTable from "../components/VehicleTable";
import SearchInput from "../../../components/common/SearchInput";
import FilterSelect from "../../../components/common/FilterSelect";
import Loader from "../../../components/common/Loader";

export default function VehicleList() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 30));
      try {
        const data = await getVehicles();
        if (data) setVehicles(data.data as Vehicle[]);
      } catch (error) {
        toast.error("Failed to load vehicles.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filteredVehicles = vehicles.filter((v) => {
    const matchSearch =
      v.vehicleNo?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.rcNo?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchStatus = selectedStatus
      ? v.status?.toLowerCase() === selectedStatus.toLowerCase()
      : true;

    return matchSearch && matchStatus;
  });

// Handler to update vehicle with FormData
const handleEdit = async (updated: Vehicle & { documents?: Record<string, File | null> }) => {
  try {
    const payload = new FormData();

    // Append text fields (only non-empty)
    Object.entries(updated).forEach(([key, value]) => {
      if (
        key !== "documents" && // skip files here
        value !== undefined &&
        value !== null &&
        value !== ""
      ) {
        payload.append(key, value as string);
      }
    });

    // Append files, if any
    if (updated.documents) {
      Object.entries(updated.documents).forEach(([key, file]) => {
        if (file) {
          payload.append(key, file);
        }
      });
    }

    await updateVehicleEntry(updated.id, payload); // Call your API with FormData
    setVehicles((prev) =>
      prev.map((v) => (v.id === updated.id ? { ...v, ...updated } : v))
    );
    toast.success("Vehicle updated successfully.");
  } catch (error) {
    toast.error("Failed to update vehicle.");
  }
};

  // Handler to delete vehicle
  const handleDelete = async (vehicleId: number) => {
    try {
      await deleteVehicle(vehicleId); // Call your API
      setVehicles((prev) => prev.filter((v) => v.id !== vehicleId));
      toast.success("Vehicle deleted successfully.");
    } catch (error) {
      toast.error("Failed to delete vehicle.");
    }
  };

  return (
    <div className="overflow-x-auto bg-white dark:bg-zinc-900 rounded-xl shadow p-4 text-dark dark:text-light">
      <h2 className="text-lg font-bold mb-3">All Registered Vehicles List</h2>
      <div className="flex flex-wrap gap-4 -mt-12 items-end justify-end px-6">
        <SearchInput value={searchTerm} onChange={setSearchTerm} />
        <FilterSelect
          label="Status"
          value={selectedStatus}
          onChange={setSelectedStatus}
          options={["Active", "Inactive", "Expired"]}
        />
      </div>
      {loading ? (
        <Loader />
      ) : (
        <VehicleTable
          vehicles={filteredVehicles}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}