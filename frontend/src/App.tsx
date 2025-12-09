import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Login from '@/pages/Login';
import ProtectedRoute from '@/components/ProtectedRoute';
import Layout from '@/components/layout/Layout';
import Dashboard from '@/pages/Dashboard';
import Automation from '@/pages/Automation'; // Will implement next
import Properties from '@/pages/Properties';
import Messages from '@/pages/Messages';
import Followups from '@/pages/Followups';
import Owners from '@/pages/Owners';
import Settings from '@/pages/Settings';
import Reports from '@/pages/Reports';

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route path="/" element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="automation" element={<Automation />} />
          <Route path="properties" element={<Properties />} />
          <Route path="messages" element={<Messages />} />
          <Route path="followups" element={<Followups />} />
          <Route path="owners" element={<Owners />} />
          <Route path="settings" element={<Settings />} />
          <Route path="reports" element={<Reports />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
