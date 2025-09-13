import React from "react";
import AdminLayout from "../../components/layouts/AdminLayout";
import ProtectedRoute from "../utils/ProtectedRoute";
import RequireRole from "../utils/RequireRole";
import AdminDashboard  from "../../features/admin/AdminDashboard";
import RegisterUserForm from "../../features/admin/RegisterUserForm";
import UserList from "../../features/admin/UserList";
import { AddVehicle, VehicleList } from "../../features/vehicles/pages";

// Catalog imports from new structure
import { AddBrand, BrandList } from "../../features/catalog/brand/pages";
import { AddCategory, CategoryList } from "../../features/catalog/category/pages";
import { AddSubcategory, SubcategoryList } from "../../features/catalog/subcategory/pages";
import { AddProduct, ProductList } from "../../features/catalog/product/pages";

import {Home, Profile, Settings, FCIReport } from "../../pages";


export const Admin = [

  // Home
  {
    path: "/admin/home",
    element: (
      <ProtectedRoute>
        <RequireRole allowedRoles={["admin"]}>
          <AdminLayout>
            <Home />
          </AdminLayout>
        </RequireRole>
      </ProtectedRoute>
    ),
  },

  // FCI Report
  {
    path: "/admin/fci-report",
    element: (
      <ProtectedRoute>
        <RequireRole allowedRoles={["admin"]}>
          <AdminLayout>
            <FCIReport />
          </AdminLayout>
        </RequireRole>
      </ProtectedRoute>
    ),
  },

  

  // Profile
  {
    path: "/admin/profile",
    element: (
      <ProtectedRoute>
        <RequireRole allowedRoles={["admin"]}>
          <AdminLayout>
            <Profile />
          </AdminLayout>
        </RequireRole>
      </ProtectedRoute>
    ),
  },

  // Settings
  {
    path: "/admin/settings",
    element: (
      <ProtectedRoute>
        <RequireRole allowedRoles={["admin"]}>
          <AdminLayout>
            <Settings />
          </AdminLayout>
        </RequireRole>
      </ProtectedRoute>
    ),
  },

  // FCI Report
  {
    path: "/admin/fci-report",
    element: (
      <ProtectedRoute>
        <RequireRole allowedRoles={["admin"]}>
          <AdminLayout>
            <FCIReport />
          </AdminLayout>
        </RequireRole>
      </ProtectedRoute>
    ),
  },

  {
    // Admin Dashboard
  },
  {
    path: "/admin",
    element: (
      <ProtectedRoute>
        <RequireRole allowedRoles={["admin"]}>
          <AdminLayout>
            <AdminDashboard />
          </AdminLayout>
        </RequireRole>
      </ProtectedRoute>
    ),
  },

  // User Management
  {
    path: "/admin/users/list",
    element: (
      <ProtectedRoute>
        <RequireRole allowedRoles={["admin"]}>
          <AdminLayout>
            <UserList />
          </AdminLayout>
        </RequireRole>
      </ProtectedRoute>
    ),
  },

  // Register New User
  {
    path: "/admin/user/register",
    element: (
      <ProtectedRoute>
        <RequireRole allowedRoles={["admin"]}>
          <AdminLayout>
            <RegisterUserForm />
          </AdminLayout>
        </RequireRole>
      </ProtectedRoute>
    ),
  },

  {
    path: "/admin/vehicle/add",
    element: (
      <ProtectedRoute>
        <AdminLayout>
          <AddVehicle />
        </AdminLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/vehicles/list",
    element: (
      <ProtectedRoute>
        <AdminLayout>
          <VehicleList />
        </AdminLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/brand/add",
    element: (
      <ProtectedRoute>
        <AdminLayout>
          <AddBrand />
        </AdminLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/brand/list",
    element: (
      <ProtectedRoute>
        <AdminLayout>
          <BrandList />
        </AdminLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/category/add",
    element: (
      <ProtectedRoute>
        <AdminLayout>
          <AddCategory />
        </AdminLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/category/list",
    element: (
      <ProtectedRoute>
        <AdminLayout>
          <CategoryList />
        </AdminLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/subcategory/add",
    element: (
      <ProtectedRoute>
        <AdminLayout>
          <AddSubcategory />
        </AdminLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/subcategory/list",
    element: (
      <ProtectedRoute>
        <AdminLayout>
          <SubcategoryList />
        </AdminLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/product/add",
    element: (
      <ProtectedRoute>
        <AdminLayout>
          <AddProduct />
        </AdminLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/product/list",
    element: (
      <ProtectedRoute>
        <AdminLayout>
          <ProductList />
        </AdminLayout>
      </ProtectedRoute>
    ),
  },

];
