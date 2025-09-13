import React from "react";
import ProductForm from "../components/ProductForm";

const AddProduct = () => {
  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">
          ➕ Add New Product
        </h1>
        <ProductForm />
      </div>
    </div>
  );
};

export default AddProduct;
