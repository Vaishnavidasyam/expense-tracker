import React from 'react';
import { Routes, Route } from 'react-router-dom';
import AppLayout from '../layouts/AppLayout';
import ProtectedRoute from '../components/auth/ProtectedRoute';

// Important pages loaded directly for stability
import Landing from '../pages/Landing/Landing';
import Login from '../pages/Login/Login';
import Register from '../pages/Register/Register';
import Dashboard from '../pages/Dashboard/Dashboard';

// Other pages can be lazy loaded
const Transactions = React.lazy(() => import('../pages/Transactions/Transactions'));
const Categories = React.lazy(() => import('../pages/Categories/Categories'));
const Budgets = React.lazy(() => import('../pages/Budgets/Budgets'));
const Goals = React.lazy(() => import('../pages/Goals/Goals'));
const Analytics = React.lazy(() => import('../pages/Analytics/Analytics'));
const AIInsights = React.lazy(() => import('../pages/AIInsights/AIInsights'));
const ReceiptScanner = React.lazy(() => import('../pages/ReceiptScanner/ReceiptScanner'));
const Reports = React.lazy(() => import('../pages/Reports/Reports'));
const Notifications = React.lazy(() => import('../pages/Notifications/Notifications'));
const Settings = React.lazy(() => import('../pages/Settings/Settings'));
const NotFound = React.lazy(() => import('../pages/NotFound/NotFound'));

const AppRoutes: React.FC = () => {
  return (
    <React.Suspense 
      fallback={
        <div className="flex items-center justify-center min-h-screen bg-bg-primary">
          <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
        </div>
      }
    >
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Dashboard Routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/budgets" element={<Budgets />} />
            <Route path="/goals" element={<Goals />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/ai-insights" element={<AIInsights />} />
            <Route path="/receipt-scanner" element={<ReceiptScanner />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Route>

        {/* Catch all route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </React.Suspense>
  );
};

export default AppRoutes;
