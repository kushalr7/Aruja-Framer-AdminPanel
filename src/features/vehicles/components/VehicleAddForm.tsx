// src/features/vehicles/components/AddVehicle.tsx
import React, { useEffect, useState } from "react";
import { Input } from "../../../components/common/Input";
import { Button } from "../../../components/common/Button";
import { Label } from "../../../components/common/Label";
import Select from "../../../components/common/Select";
import { toast } from "react-hot-toast";
import {
  vehicleFormOptions,
  groupedVehicleFields,
} from "../utils/vehicleFormConfig";
import { vehicleDocumentFields } from "../utils/vehicleDocumentFields";
import { createVehicleEntry } from "../api";

type VehicleFormData = Record<string, string>;
type VehicleDocuments = Record<string, File | null>;

const AddVehicle: React.FC = () => {
  const [transporters, setTransporters] = useState<any[]>([]);
  const [formKey, setFormKey] = useState(0);

  const [formData, setFormData] = useState<VehicleFormData>(() => {
    const initial: VehicleFormData = {
      transporterId: "",
    };
    vehicleFormOptions.forEach((field) => {
      initial[field.name] = "";
    });
    return initial;
  });

  const [documents, setDocuments] = useState<VehicleDocuments>(() => {
    const initialDocs: VehicleDocuments = {};
    vehicleDocumentFields.forEach((doc) => {
      initialDocs[doc.name] = null;
    });
    return initialDocs;
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLSelectElement>
  ) => {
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

  const payload = new FormData();

  // Add form fields
  Object.entries(formData).forEach(([key, value]) => {
    payload.append(key, value);
  });

  // Add documents
  Object.entries(documents).forEach(([key, file]) => {
    if (file) {
      payload.append(key, file);
    }
  });

  try {
    await createVehicleEntry(payload);
    toast.success("✅ Vehicle added successfully");

    // Reset form data
    const resetForm: VehicleFormData = { transporterId: "" };
    vehicleFormOptions.forEach((field) => {
      resetForm[field.name] = "";
    });
    setFormData(resetForm);

    // Reset document data
    const resetDocs: VehicleDocuments = {};
    vehicleDocumentFields.forEach((field) => {
      resetDocs[field.name] = null;
    });
    setDocuments(resetDocs);

    // 🔁 Remount form to reset file inputs
    setFormKey((prev) => prev + 1);
  } catch (err) {
    console.error("API Error:", err);
    toast.error("❌ Failed to add vehicle");
  } finally {
    setIsSubmitting(false);
  }
};


  return (
    <form
      key={formKey}
      onSubmit={handleSubmit}
      className="space-y-6 max-w-5xl mx-auto"
    >
      <div className="grid md:grid-cols-3 gap-4">
        {groupedVehicleFields.map((field) => (
          <div key={field.numberName} className="space-y-2">
            <div>
              <Label className="text-sm">{field.label} Number</Label>
              <Input
                type="text"
                name={field.numberName}
                placeholder={field.numberPlaceholder}
                value={formData[field.numberName] || ""}
                onChange={handleChange}
                required
                className="text-sm"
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
              <Label className="text-sm">{field.label} Document (.pdf)</Label>
              <Input
                type="file"
                name={field.docName}
                accept=".pdf"
                onChange={handleFileChange}
                className="text-sm"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Transporter Select */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label className="text-sm">Select Transporter</Label>
          <Select
            name="transporterId"
            value={formData.transporterId || ""}
            onChange={(value: string) =>
              setFormData((prev) => ({
                ...prev,
                transporterId: value,
              }))
            }
            required
            className="text-sm w-full border rounded-md px-3 py-2"
          >
            <option value="">-- Select Transporter --</option>
            {transporters.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </Select>
        </div>
      </div>

      {/* Extra Fields */}
      {vehicleFormOptions.length > 0 && (() => {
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
          disabled={isSubmitting}
          className="px-6 py-2 rounded-md shadow-sm text-sm"
        >
          🚚 {isSubmitting ? "Adding..." : "Add Vehicle"}
        </Button>
      </div>
    </form>
  );
};

export default AddVehicle;
