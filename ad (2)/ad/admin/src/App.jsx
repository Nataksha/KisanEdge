import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Chart, registerables } from "chart.js";

// Register Chart.js components
Chart.register(...registerables);

// Components
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import CallbackRequests from "./components/CallbackRequests";
import PlanPurchases from "./components/PlanPurchases";
import DashboardOverview from "./components/DashboardOverview";
import Analytics from "./components/Analytics";
import Login from "./components/Login";
import ProtectedRoute from "./components/protected";

// Auth Context
import { AuthProvider, useAuth } from "./context/authcontext";

// --- Mock Data ---
const generateRandomDate = (start, end) => {
  return new Date(
    start.getTime() + Math.random() * (end.getTime() - start.getTime())
  )
    .toISOString()
    .split("T")[0];
};

const plans = ["Basic", "Standard", "Premium"];
const statuses = ["Pending", "Completed"];

const mockDashboardData = {
  totalCallbackRequests: 125,
  totalPlanPurchases: 80,
  totalFarmersServed: 550,
  totalRevenue: 1250000,
  topSellingPlan: {
    name: "Standard Plan",
    summary: "Most popular choice among farmers, offering balanced features.",
    count: 35,
  },
  allPlans: [
    {
      name: "Standard Plan",
      summary: "Most popular choice among farmers, offering balanced features.",
      count: 35,
    },
    {
      name: "Basic Plan",
      summary: "Affordable entry-level plan for new users.",
      count: 25,
    },
    {
      name: "Premium Plan",
      summary: "Comprehensive plan with advanced features for power users.",
      count: 3,
    },
  ],
};

const mockCallbackRequests = Array.from({ length: 15 }).map((_, i) => ({
  id: `req-${i + 1}`,
  farmerName: `Farmer ${String.fromCharCode(65 + i)}`,
  phoneNumber: `+91 ${Math.floor(7000000000 + Math.random() * 3000000000)}`,
  planSelected: plans[Math.floor(Math.random() * plans.length)],
  requestDate: generateRandomDate(new Date(2023, 0, 1), new Date()),
  status: statuses[Math.floor(Math.random() * statuses.length)],
}));

const mockPlanPurchases = Array.from({ length: 20 }).map((_, i) => ({
  id: `pur-${i + 1}`,
  farmerName: `Farmer ${String.fromCharCode(65 + i + 15)}`,
  planName: plans[Math.floor(Math.random() * plans.length)],
  amountPaid: Math.floor(Math.random() * (15000 - 5000 + 1)) + 5000,
  date: generateRandomDate(new Date(2023, 0, 1), new Date()),
  status: Math.random() > 0.1 ? "Completed" : "Failed",
}));

const mockChartData = {
  plansSoldPerPeriod: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
    data: [10, 15, 12, 18, 20, 25, 22],
  },
  revenueTrends: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
    data: [50000, 75000, 60000, 90000, 100000, 125000, 110000],
  },
  planPopularity: {
    labels: ["Basic", "Standard", "Premium"],
    data: [40, 35, 25],
  },
};

// Dashboard Component with Authentication
const Dashboard = ({ sidebarOpen, setSidebarOpen, mockDashboardData, mockCallbackRequests, mockPlanPurchases, mockChartData }) => {
  const { isLoggedIn } = useAuth();

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex h-screen bg-gray-100 font-inter">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar setSidebarOpen={setSidebarOpen} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-4 sm:p-6">
          <Routes>
            <Route
              path="/"
              element={
                <DashboardOverview mockDashboardData={mockDashboardData} />
              }
            />
            <Route
              path="/callback-requests"
              element={
                <CallbackRequests
                  mockCallbackRequests={mockCallbackRequests}
                />
              }
            />
            <Route
              path="/plan-purchases"
              element={
                <PlanPurchases mockPlanPurchases={mockPlanPurchases} />
              }
            />
            <Route
              path="/analytics"
              element={<Analytics mockChartData={mockChartData} />}
            />
            {/* Redirect unmatched routes to dashboard */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

// --- Main App Component ---
const App = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <Dashboard 
                  sidebarOpen={sidebarOpen} 
                  setSidebarOpen={setSidebarOpen}
                  mockDashboardData={mockDashboardData}
                  mockCallbackRequests={mockCallbackRequests}
                  mockPlanPurchases={mockPlanPurchases}
                  mockChartData={mockChartData}
                />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;
