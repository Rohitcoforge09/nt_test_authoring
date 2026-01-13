import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './auth/AuthProvider';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Accounts from './pages/Accounts';
import PaymentsTransfer from './pages/PaymentsTransfer';
import Approvals from './pages/Approvals';
import Audit from './pages/Audit';
import AdminUsers from './pages/AdminUsers';
import AdminSettings from './pages/AdminSettings';
import Support from './pages/Support';
import NotFound from './pages/NotFound';
import Forbidden from './pages/Forbidden';
import Status from './pages/Status';
import Layout from './components/Layout';
import ProtectedRoute from './auth/ProtectedRoute';

const App: React.FC = () => (
  <AuthProvider>
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/logout" element={<Login logout />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/accounts" element={<ProtectedRoute><Accounts /></ProtectedRoute>} />
        <Route path="/payments/transfer" element={<ProtectedRoute><PaymentsTransfer /></ProtectedRoute>} />
        <Route path="/approvals" element={<ProtectedRoute roles={["RM","Ops"]}><Approvals /></ProtectedRoute>} />
        <Route path="/audit" element={<ProtectedRoute roles={["Ops","Admin"]}><Audit /></ProtectedRoute>} />
        <Route path="/admin/users" element={<ProtectedRoute roles={["Admin"]}><AdminUsers /></ProtectedRoute>} />
        <Route path="/admin/settings" element={<ProtectedRoute roles={["Admin"]}><AdminSettings /></ProtectedRoute>} />
        <Route path="/support" element={<ProtectedRoute><Support /></ProtectedRoute>} />
        <Route path="/status" element={<Status />} />
        <Route path="/403" element={<Forbidden />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  </AuthProvider>
);

export default App;
