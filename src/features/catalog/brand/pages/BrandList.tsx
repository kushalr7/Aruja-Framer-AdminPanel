import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import type { Brand } from "../../types";
import BrandTable from "../components/BrandTable";
import SearchInput from "../../../../components/common/SearchInput";
import FilterSelect from "../../../../components/common/FilterSelect";
import Loader from "../../../../components/common/Loader";

const BrandList = () => {
    const [brands, setBrands] = useState<Brand[]>([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedStatus, setSelectedStatus] = useState("");
    const [loading, setLoading] = useState(true);

    // Dummy data for now (replace with API later)
    const dummyBrands: Brand[] = [
        { id: 1, name: "Hyundai", description: "Hyundai Motors", slug: "hyundai", status: true },
        { id: 2, name: "Tata", description: "Tata Motors", slug: "tata", status: false },
        { id: 3, name: "Mahindra", description: "Mahindra Automobiles", slug: "mahindra", status: true },
    ];

    useEffect(() => {
        (async () => {
            setLoading(true);
            await new Promise((resolve) => setTimeout(resolve, 500)); // simulate API delay
            try {
                setBrands(dummyBrands);
            } catch (error) {
                toast.error("Failed to load brands.");
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    // Filter brands by search and status
    const filteredBrands = brands.filter((b) => {
        const matchSearch = b.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchStatus = selectedStatus
            ? b.status === (selectedStatus.toLowerCase() === "active")
            : true;
        return matchSearch && matchStatus;
    });

    // Handler to edit brand
    const handleEdit = async (updated: Brand) => {
        try {
            setBrands((prev) =>
                prev.map((b) => (b.id === updated.id ? { ...b, ...updated } : b))
            );
            toast.success("Brand updated successfully.");
        } catch (error) {
            toast.error("Failed to update brand.");
        }
    };

    // Handler to delete brand
    const handleDelete = async (brandId: number) => {
        try {
            setBrands((prev) => prev.filter((b) => b.id !== brandId));
            toast.success("Brand deleted successfully.");
        } catch (error) {
            toast.error("Failed to delete brand.");
        }
    };

    return (
        <div className="overflow-x-auto bg-white dark:bg-zinc-900 rounded-xl shadow p-4 text-dark dark:text-light">
            <h2 className="text-lg font-bold mb-3">All Brands List</h2>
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
                <BrandTable
                    brands={filteredBrands}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
            )}
        </div>
    );
};

export default BrandList;
