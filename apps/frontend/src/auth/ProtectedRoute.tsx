import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from './AuthProvider';

interface ProtectedRouteProps {
  children: React.ReactNode;
  roles?: string[];
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, roles }) => {
  const { authenticated, roles: userRoles } = useAuth();
  if (!authenticated) return <Navigate to="/login" />;
  if (roles && !roles.some(r => userRoles.includes(r))) return <Navigate to="/403" />;
  return <>{children}</>;
};

export default ProtectedRoute;
