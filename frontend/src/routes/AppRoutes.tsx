import { Routes, Route, Navigate } from "react-router-dom";

import ProtectedRoute from "../components/ProtectedRoute";

import AdminLayout from "../layouts/AdminLayout";
import AgentLayout from "../layouts/AgentLayout";

// Login Pages
import AdminLogin from "../pages/admin/AdminLogin";
import AgentLogin from "../pages/agent/AgentLogin";

// Admin Pages
import AdminDashboard from "../pages/admin/Dashboard";
import AgentList from "../pages/admin/AgentList";
import AgentDetails from "../pages/admin/AgentDetails";
import PolicyManagement from "../pages/admin/PolicyManagement";
import CustomerManagement from "../pages/admin/CustomerManagement";
import AdminCustomerDetails from "../pages/admin/CustomerDetails";

// Agent Pages
import AgentDashboard from "../pages/agent/Dashboard";
import CustomerList from "../pages/agent/CustomerList";
import CustomerDetails from "../pages/agent/CustomerDetails";
import EditCustomer from "../pages/agent/EditCustomer";
import IssuePolicy from "../pages/agent/IssuePolicy";
import CustomerPolicies from "../pages/agent/CustomerPolicies";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Default */}
      <Route
        path="/"
        element={<Navigate to="/admin/login" replace />}
      />

      {/* Login */}
      <Route
        path="/admin/login"
        element={<AdminLogin />}
      />

      <Route
        path="/agent/login"
        element={<AgentLogin />}
      />

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute role="admin">
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route
          path="dashboard"
          element={<AdminDashboard />}
        />

        <Route
          path="agents"
          element={<AgentList />}
        />

        <Route
          path="agents/:id"
          element={<AgentDetails />}
        />

        <Route
          path="policies"
          element={<PolicyManagement />}
        />

        <Route
          path="customers"
          element={<CustomerManagement />}
        />

        <Route
          path="customers/:id"
          element={<AdminCustomerDetails />}
        />
      </Route>

      {/* Agent Routes */}
      <Route
        path="/agent"
        element={
          <ProtectedRoute role="agent">
            <AgentLayout />
          </ProtectedRoute>
        }
      >
        <Route
          path="dashboard"
          element={<AgentDashboard />}
        />

        <Route
          path="customers"
          element={<CustomerList />}
        />

        <Route
          path="customers/:id"
          element={<CustomerDetails />}
        />

        <Route
          path="customers/edit/:id"
          element={<EditCustomer />}
        />

        <Route
          path="customers/:id/issue-policy"
          element={<IssuePolicy />}
        />

        <Route
          path="customers/:id/policies"
          element={<CustomerPolicies />}
        />
      </Route>

      {/* 404 */}
      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
    </Routes>
  );
}