import React from "react";
import SuperAdminLayout from "../../components/layouts/SuperAdminLayout";
import ProtectedRoute from "../utils/ProtectedRoute";
import RequireRole from "../utils/RequireRole";
import SuperAdminDashboard from "../../features/superadmin/SuperAdminDashboard";
import RegisterUserForm from "../../features/admin/RegisterUserForm";
import UserList from "../../features/admin/UserList";

export const SuperAdmin = [
  {
    path: "/superadmin/",
    element: (
      <ProtectedRoute>
        <RequireRole allowedRoles={["superadmin"]}>
          <SuperAdminLayout>
            <SuperAdminDashboard />
          </SuperAdminLayout>
        </RequireRole>
      </ProtectedRoute>
    ),
  },
  {
    path: "/superadmin/usersregister",
    element: (
      <ProtectedRoute>
        <RequireRole allowedRoles={["superadmin"]}>
          <SuperAdminLayout>
            <RegisterUserForm />
          </SuperAdminLayout>
        </RequireRole>
      </ProtectedRoute>
    ),
  },
  {
    path: "/superadmin/userslist",
    element: (
      <ProtectedRoute>
        <RequireRole allowedRoles={["superadmin"]}>
          <SuperAdminLayout>
            <UserList />
          </SuperAdminLayout>
        </RequireRole>
      </ProtectedRoute>
    ),
  },
];
