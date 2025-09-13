import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "..//../store"; // ✅ This is correct from your store file
import AdminLayout from "../layouts/AdminLayout";
import SuperAdminLayout from "../layouts/SuperAdminLayout";

interface Props {
  children: React.ReactNode;
}

const RoleBasedLayout: React.FC<Props> = ({ children }) => {
  const user = useSelector((state: RootState) => state.auth.user);

  if (!user) return <div>Loading...</div>;

  if (user.role === "admin") {
    return <AdminLayout>{children}</AdminLayout>;
  }

  if (user.role === "superadmin") {
    return <SuperAdminLayout>{children}</SuperAdminLayout>;
  }

  return <div>Unauthorized</div>;
};

export default RoleBasedLayout;
