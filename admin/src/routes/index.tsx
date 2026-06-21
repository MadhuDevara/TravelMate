import { createBrowserRouter, Navigate } from 'react-router-dom';
import {
  AdminLayout,
  AdminLoginPage,
  DashboardPage,
  PlaceholderPage,
} from '@/dashboard/AdminLayout';

export const adminRouter = createBrowserRouter([
  { path: '/login', element: <AdminLoginPage /> },
  {
    path: '/',
    element: <AdminLayout />,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', element: <DashboardPage /> },
      { path: 'products', element: <PlaceholderPage title="Products" /> },
      { path: 'orders', element: <PlaceholderPage title="Orders" /> },
      { path: 'customers', element: <PlaceholderPage title="Customers" /> },
      { path: 'inventory', element: <PlaceholderPage title="Inventory" /> },
      { path: 'analytics', element: <PlaceholderPage title="Analytics" /> },
      { path: 'marketing', element: <PlaceholderPage title="Marketing" /> },
      { path: 'settings', element: <PlaceholderPage title="Settings" /> },
    ],
  },
]);
