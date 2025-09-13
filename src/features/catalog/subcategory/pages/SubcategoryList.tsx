import React from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "../../../../components/common/Card";
// import SubCategoryTable from "../components/SubCategoryTable";
import SubCategoryTable from "../components/SubcategoryTable";

const SubCategoryList = () => {
  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto">
      <Card className="shadow-md rounded-2xl border border-gray-200 dark:border-gray-700">
        <CardHeader className="pb-2 flex justify-between items-center">
          <CardTitle className="text-xl font-semibold text-gray-800 dark:text-gray-100">
            📂 Sub Categories
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <SubCategoryTable />
        </CardContent>
      </Card>
    </div>
  );
};

export default SubCategoryList;
