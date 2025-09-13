import React, { useState } from "react";
import { Switch } from "@headlessui/react";
import { CameraIcon, MoonIcon, SunIcon } from "@heroicons/react/24/outline";

const Settings: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "Nitesh Kumar",
    email: "nitesh@example.com",
    phone: "9876543210",
    password: "",
    theme: "light",
    twoFactorEnabled: false,
  });

  const [profileImage, setProfileImage] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox"
        ? (e.target as HTMLInputElement).checked
        : value,
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Updated Settings:", formData);
  };

  return (
    <div className="p-4 sm:p-6 max-w-3xl mx-auto">
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-zinc-800 p-6 rounded-2xl shadow-xl space-y-8"
      >
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
          Account Settings
        </h2>

        {/* Profile Picture */}
        <div className="flex items-center space-x-4">
          <div className="relative w-20 h-20">
            <img
              src={profileImage || "https://via.placeholder.com/80"}
              alt="Profile"
              className="w-20 h-20 rounded-full object-cover border"
            />
            <label className="absolute bottom-0 right-0 p-1 bg-white rounded-full shadow cursor-pointer">
              <CameraIcon className="w-5 h-5 text-gray-600" />
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageUpload}
              />
            </label>
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-300">Upload a new profile photo</p>
          </div>
        </div>

        {/* Basic Info */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md dark:bg-zinc-700 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md dark:bg-zinc-700 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300">
              Phone
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md dark:bg-zinc-700 dark:text-white"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <h3 className="text-lg font-semibold text-gray-700 dark:text-white mt-6">
            Change Password
          </h3>
          <div className="mt-2">
            <input
              type="password"
              name="password"
              placeholder="New Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md dark:bg-zinc-700 dark:text-white"
            />
          </div>
        </div>

        {/* Theme & 2FA */}
        <div className="grid sm:grid-cols-2 gap-6 mt-6">
          <div>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300">
              Theme
            </label>
            <select
              name="theme"
              value={formData.theme}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md dark:bg-zinc-700 dark:text-white"
            >
              <option value="light">🌞 Light</option>
              <option value="dark">🌙 Dark</option>
              <option value="system">🖥 System Default</option>
            </select>
          </div>

          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-600 dark:text-gray-300">
              Two-Factor Authentication
            </label>
            <Switch
              checked={formData.twoFactorEnabled}
              onChange={(enabled) =>
                setFormData((prev) => ({ ...prev, twoFactorEnabled: enabled }))
              }
              className={`${
                formData.twoFactorEnabled ? "bg-green-500" : "bg-gray-300"
              } relative inline-flex h-6 w-11 items-center rounded-full transition`}
            >
              <span
                className={`${
                  formData.twoFactorEnabled ? "translate-x-6" : "translate-x-1"
                } inline-block h-4 w-4 transform rounded-full bg-white transition`}
              />
            </Switch>
          </div>
        </div>

        {/* Submit */}
        <div className="text-right">
          <button
            type="submit"
            className="bg-primary hover:bg-primary-dark text-white px-6 py-2 rounded-md transition"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default Settings;
