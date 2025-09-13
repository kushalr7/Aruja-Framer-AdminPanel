import React from "react";

interface SubCategory {
  id: number;
  name: string;
  slug: string;
  category: string;
  status: string;
}

const dummySubCategories: SubCategory[] = [
  { id: 1, name: "Smartphones", slug: "smartphones", category: "Electronics", status: "Active" },
  { id: 2, name: "Laptops", slug: "laptops", category: "Electronics", status: "Inactive" },
  { id: 3, name: "Men's Shirts", slug: "mens-shirts", category: "Clothing", status: "Active" },
];

const SubCategoryTable = () => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse border border-gray-300 dark:border-gray-700">
        <thead>
          <tr className="bg-gray-100 dark:bg-gray-800">
            <th className="border p-2">#</th>
            <th className="border p-2">SubCategory Name</th>
            <th className="border p-2">Slug</th>
            <th className="border p-2">Category</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {dummySubCategories.map((subCat) => (
            <tr key={subCat.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
              <td className="border p-2">{subCat.id}</td>
              <td className="border p-2">{subCat.name}</td>
              <td className="border p-2">{subCat.slug}</td>
              <td className="border p-2">{subCat.category}</td>
              <td className="border p-2">
                <span
                  className={`px-2 py-1 rounded text-white ${
                    subCat.status === "Active" ? "bg-green-500" : "bg-red-500"
                  }`}
                >
                  {subCat.status}
                </span>
              </td>
              <td className="border p-2 flex gap-2">
                <button className="text-blue-600 hover:underline">Edit</button>
                <button className="text-red-600 hover:underline">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SubCategoryTable;
