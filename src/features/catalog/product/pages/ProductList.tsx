import React, { useState } from "react";
import ProductTable from "../components/ProductTable";

const ProductList = () => {
  const [products] = useState([
    {
      id: 1,
      name: "iPhone 15 Pro",
      brand: "Apple",
      category: "Electronics",
      subCategory: "Smartphone",
      price: 129999,
      stock: 12,
      status: "active",
    },
    {
      id: 2,
      name: "Samsung Galaxy S24",
      brand: "Samsung",
      category: "Electronics",
      subCategory: "Smartphone",
      price: 99999,
      stock: 5,
      status: "inactive",
    },
  ]);

  return (
    <div className="p-6">
      <div className="max-w-6xl mx-auto bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
            📦 Product List
          </h1>
          <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg shadow-md transition">
            ➕ Add Product
          </button>
        </div>

        <ProductTable products={products} />
      </div>
    </div>
  );
};

export default ProductList;
