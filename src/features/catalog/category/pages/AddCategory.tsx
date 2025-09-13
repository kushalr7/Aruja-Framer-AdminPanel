// src/features/catalog/pages/AddCategory.tsx

import React from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "../../../../components/common/Card";
import CategoryForm from "../components/CategoryForm";

const AddCategory = () => {
  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto">
      <Card className="shadow-md rounded-2xl border border-gray-200 dark:border-gray-700">
        <CardHeader className="pb-2">
          <CardTitle className="text-xl font-semibold text-gray-800 dark:text-gray-100">
            📂 Add New Category
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <CategoryForm />
        </CardContent>
      </Card>
    </div>
  );
};

export default AddCategory;
