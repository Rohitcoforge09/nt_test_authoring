import React from 'react';
import { useAuth } from '../auth/AuthProvider';

const Dashboard: React.FC = () => {
  const { user, roles } = useAuth();
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-2">Dashboard</h1>
      <p>Welcome, {user?.preferred_username}!</p>
      <p>Your roles: {roles.join(', ')}</p>
      {/* Render role-specific dashboard widgets here */}
    </div>
  );
};
export default Dashboard;
