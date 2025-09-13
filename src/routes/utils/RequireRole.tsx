// src/routes/RequireRole.tsx
import { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAppSelector } from '../../store/hooks';

interface RequireRoleProps {
  allowedRoles: string[];
  children: ReactNode;
}

const RequireRole = ({ allowedRoles, children }: RequireRoleProps) => {
  const { isLoggedIn, role, rehydrated } = useAppSelector((state) => state.auth);

  if (!rehydrated) {
    return <div className="text-center mt-10 text-lg">Checking permissions...</div>;
  }

  if (!isLoggedIn) return <Navigate to="/login" replace />;
  if (!allowedRoles.includes(role || '')) return <Navigate to="/unauthorized" replace />;

  return <>{children}</>;
};


export default RequireRole;
