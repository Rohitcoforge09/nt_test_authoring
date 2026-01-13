import React, { useEffect } from 'react';
import { useAuth } from '../auth/AuthProvider';

const Login: React.FC<{ logout?: boolean }> = ({ logout }) => {
  const { keycloak, authenticated } = useAuth();
  useEffect(() => {
    if (logout) keycloak.logout();
    else if (!authenticated) keycloak.login();
  }, [logout, authenticated, keycloak]);
  return (
    <div className="flex items-center justify-center h-screen">
      <span className="text-lg">Redirecting to login...</span>
    </div>
  );
};
export default Login;
