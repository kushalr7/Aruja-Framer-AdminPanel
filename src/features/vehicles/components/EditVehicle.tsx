// src/features/vehicles/components/EditVehicle.tsx
import React, { useState, useEffect } from "react";
import { Input } from "../../../components/common/Input";
import { Button } from "../../../components/common/Button";
import { Label } from "../../../components/common/Label";
import { toast } from "react-hot-toast";
import {
  vehicleFormOptions,
  groupedVehicleFields,
} from "../utils/vehicleFormConfig";
import { vehicleDocumentFields } from "../utils/vehicleDocumentFields";
import { updateVehicleEntry, getVehicleById } from "../api"; // You need to implement/get these
import Loader from "../../../components/common/Loader";

type VehicleFormData = Record<string, string>;
type VehicleDocuments = Record<string, File | null>;

interface EditVehicleProps {
  vehicleId: string;
  onSuccess?: () => void;
}

const EditVehicle: React.FC<EditVehicleProps> = ({ vehicleId, onSuccess }) => {
  const [formData, setFormData] = useState<VehicleFormData>({});
  const [documents, setDocuments] = useState<VehicleDocuments>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true); // <-- Add loading state

  // 1. Fetch vehicle details on mount
  useEffect(() => {
    async function fetchVehicle() {
      setLoading(true); // Start loading
      const data = await getVehicleById(vehicleId);
      console.log("Fetched vehicle data:", data);
      if (data) {
        const initial: VehicleFormData = {};
        vehicleFormOptions.forEach((field) => {
          initial[field.name] = data[field.name] || "";
        });
        setFormData(initial);

        // Initialize document fields as null (user uploads to replace)
        const initialDocs: VehicleDocuments = {};
        vehicleDocumentFields.forEach((doc) => {
          // Try to find a matching document in data.documents
          const found = Array.isArray(data.documents)
            ? data.documents.find((d) => d.type === doc.name)
            : null;
          initialDocs[doc.name] = found ? found : null;
        });
        setDocuments(initialDocs);
      }
      setLoading(false); // End loading
    }
    fetchVehicle();
  }, [vehicleId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, files } = e.target;
    if (files && files.length > 0) {
      setDocuments((prev) => ({ ...prev, [name]: files[0] }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Create FormData for both text fields and files
    const payload = new FormData();

    // Append all non-empty text fields
    Object.entries(formData).forEach(([key, value]) => {
      if (value !== "" && value !== undefined && value !== null) {
        payload.append(key, value);
      }
    });

    // Append files (documents)
    Object.entries(documents).forEach(([key, file]) => {
      if (file) {
        payload.append(key, file);
      }
    });

    try {
      await updateVehicleEntry(vehicleId, payload); // <-- FormData goes here!
      toast.success("✅ Vehicle updated successfully");
      if (onSuccess) onSuccess();
    } catch (err) {
      console.error("API Error:", err);
      toast.error("❌ Failed to update vehicle");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 max-w-5xl mx-auto bg-white dark:bg-gray-900 p-8 rounded-xl shadow-md text-gray-900 dark:text-gray-100"
    >
      <div className="grid md:grid-cols-3 gap-4">
        {groupedVehicleFields.map((field) => (
          <div key={field.numberName} className="space-y-2">
            <div>
              <Label className="text-sm text-gray-800 dark:text-gray-200">
                {field.label} Number
              </Label>
              <Input
                type="text"
                name={field.numberName}
                placeholder={field.numberPlaceholder}
                value={formData[field.numberName] || ""}
                onChange={handleChange}
                required
                className="text-sm bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100"
              />
            </div>

            {field.expireName && (
              <div>
                <Label className="text-sm">{field.label} Expiry</Label>
                <Input
                  type="date"
                  name={field.expireName}
                  value={formData[field.expireName] || ""}
                  onChange={handleChange}
                  className="text-sm"
                />
              </div>
            )}

            <div>
              <Label className="text-sm text-gray-800 dark:text-gray-200">
                {field.label} Document (.pdf)
              </Label>
              <Input
                type="file"
                name={field.docName}
                accept=".pdf"
                onChange={handleFileChange}
                className="text-sm bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100"
              />
              {/* Optionally show old file link here */}
            </div>
          </div>
        ))}
      </div>

      {/* Optional extra fields */}
      {vehicleFormOptions.length > 0 &&
        (() => {
          // Collect all grouped field names (numberName, expireName, docName)
          const groupedFieldNames = new Set<string>();
          groupedVehicleFields.forEach((field) => {
            if (field.numberName) groupedFieldNames.add(field.numberName);
            if (field.expireName) groupedFieldNames.add(field.expireName);
            if (field.docName) groupedFieldNames.add(field.docName);
          });
          return (
            <div className="grid md:grid-cols-3 gap-4 pt-0">
              {vehicleFormOptions
                .filter((field) => !groupedFieldNames.has(field.name))
                .map((field) => (
                  <div key={field.name} className="space-y-2">
                    <Label className="text-sm">{field.label}</Label>
                    <Input
                      type="text"
                      name={field.name}
                      placeholder={field.placeholder}
                      value={formData[field.name] || ""}
                      onChange={handleChange}
                      className="text-sm"
                    />
                  </div>
                ))}
            </div>
          );
        })()}

      <div className="flex justify-end pt-0">
        <Button
          type="submit"
          className="px-6 py-2 rounded-md shadow-sm text-sm bg-primary-600 dark:bg-primary-500 text-white dark:text-gray-900"
          disabled={isSubmitting}
        >
          ✏️ Update Vehicle
        </Button>
      </div>
    </form>
  );
};

export default EditVehicle;
