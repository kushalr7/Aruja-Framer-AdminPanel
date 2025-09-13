import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "../store";
import { FaUserCircle } from "react-icons/fa";

const Profile: React.FC = () => {
  const user = useSelector((state: RootState) => state.auth.user);

  return (
    <div className="max-w-4xl mx-auto p-6 mt-10 bg-white dark:bg-zinc-900 rounded-2xl shadow-lg border border-gray-200 dark:border-zinc-700 transition">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-8">
        <div className="text-7xl text-blue-500 dark:text-blue-400">
          <FaUserCircle />
        </div>
        <div className="text-center sm:text-left">
          <h2 className="text-3xl font-bold text-zinc-800 dark:text-white">
            {user?.name || "No Name"}
          </h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400 capitalize">
            Role: {user?.role || "User"}
          </p>
        </div>
      </div>

      <hr className="border-t border-gray-200 dark:border-zinc-700 mb-6" />

      {/* Details Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <ProfileField label="Full Name" value={user?.name} />
        <ProfileField label="Role" value={user?.role} capitalize />

        {/* Optional: Add more user details */}
        <ProfileField label="Email" value={user?.email} />
        <ProfileField label="Phone" value={user?.phone || "Not Provided"} />
      </div>
    </div>
  );
};

interface FieldProps {
  label: string;
  value?: string;
  capitalize?: boolean;
}

const ProfileField: React.FC<FieldProps> = ({ label, value, capitalize = false }) => (
  <div>
    <label className="block text-sm text-gray-600 dark:text-gray-300 mb-1">{label}</label>
    <div
      className={`p-3 rounded-lg bg-gray-100 dark:bg-zinc-800 text-gray-800 dark:text-white border dark:border-zinc-700 ${
        capitalize ? "capitalize" : ""
      }`}
    >
      {value || "N/A"}
    </div>
  </div>
);

export default Profile;
