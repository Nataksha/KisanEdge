import React, { useEffect, useState } from "react";
import axios from "axios";
import DashboardCard from "./DashboardCard";

const DashboardOverview = ({ mockDashboardData }) => {
  const { totalFarmersServed } = mockDashboardData;

  const [totalCallbackRequests, setTotalCallbackRequests] = useState(0);
  const [totalPlanPurchases, setTotalPlanPurchases] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [totalFarmersServedCount, setTotalFarmersServedCount] = useState(0); // new state
  const [topPlans, setTopPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch Callback Requests
  const fetchCallbackRequestCount = async () => {
    try {
      const response = await axios.get("http://localhost:3002/api/callback");
      setTotalCallbackRequests(response.data.length);
    } catch (err) {
      console.error("Error fetching callback requests:", err);
      setError("Failed to fetch callback requests.");
    }
  };

  // Fetch Plan Purchases
  const fetchPlanPurchases = async () => {
    try {
      const response = await axios.get("http://localhost:3002/api/enroll");
      const enrollData = Array.isArray(response.data)
        ? response.data
        : response.data.data || [];

      // Count all purchases regardless of paymentStatus for farmers served
      setTotalFarmersServedCount(enrollData.length);

      // Filter only successful purchases for revenue and plan stats
      const completedEnrolls = enrollData.filter(
        (item) =>
          item.paymentStatus && item.paymentStatus.toLowerCase() === "success"
      );

      setTotalPlanPurchases(completedEnrolls.length);

      const revenue = completedEnrolls.reduce((sum, item) => {
        const price = parseFloat(item.planPrice) || 0;
        return sum + price;
      }, 0);
      setTotalRevenue(revenue);

      const counts = { Basic: 0, Standard: 0, Premium: 0 };
      completedEnrolls.forEach((item) => {
        if (counts[item.planName] !== undefined) {
          counts[item.planName]++;
        }
      });

      const sortedPlans = Object.entries(counts)
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count);

      setTopPlans(sortedPlans);
    } catch (err) {
      console.error("Error fetching plan purchases:", err);
      setError("Failed to fetch plan purchases.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCallbackRequestCount();
    fetchPlanPurchases();
  }, []);

  return (
    <div className="p-4 sm:p-8 bg-gradient-to-br from-green-50 via-white to-lime-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <h2 className="text-3xl font-extrabold text-green-800 tracking-tight mb-2 sm:mb-0">
          <span className="inline-block align-middle mr-2">📊</span>
          Dashboard Overview
        </h2>
        <div className="flex gap-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold">
            <span className="mr-1">🟢</span> Live
          </span>
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-lime-100 text-lime-700 text-xs font-semibold">
            <span className="mr-1">🌿</span> Updated
          </span>
        </div>
      </div>

      {error && (
        <div className="bg-red-100 text-red-700 px-4 py-2 rounded mb-6">
          {error}
        </div>
      )}

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <DashboardCard
          title="Total Callback Requests"
          value={loading ? "Loading..." : totalCallbackRequests}
          description="Pending and completed requests"
          icon="🔄"
        />
        <DashboardCard
          title="Total Plan Purchases"
          value={loading ? "Loading..." : totalPlanPurchases}
          description="All successful plans sold to date"
          icon="💳"
        />
        <DashboardCard
          title="Total Farmers Served"
          value={loading ? "Loading..." : totalFarmersServedCount}
          description="Unique farmers engaged"
          icon="👥"
        />
        <DashboardCard
          title="Total Revenue"
          value={
            loading ? (
              "Loading..."
            ) : (
              <span className="text-green-700 font-bold">
                ₹{totalRevenue.toLocaleString("en-IN")}
              </span>
            )
          }
          description="Revenue from successful plan sales"
          icon="📈"
        />
      </div>

      {/* Top Selling Plan */}
      {topPlans.length > 0 && (
        <div className="bg-gradient-to-r from-green-100 via-white to-lime-100 rounded-2xl shadow-lg p-8 mb-8 flex flex-col md:flex-row items-center md:items-start gap-6 border border-green-200">
          <div className="flex-shrink-0 flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-green-500 to-green-700 shadow-lg border-4 border-white">
            <span className="text-5xl text-white drop-shadow">🏆</span>
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-green-800 mb-1 flex items-center gap-2">
              Top Selling Plan
              <span className="inline-block px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded text-xs font-semibold ml-2">
                #1
              </span>
            </h3>
            <p className="text-lg font-semibold text-gray-900 mb-1">
              {topPlans[0].name}
            </p>
            <p className="text-gray-700 mb-2">
              Farmers prefer this plan the most for better guidance.
            </p>
            <p className="text-sm text-gray-500">
              <span className="font-semibold text-green-700">
                {topPlans[0].count}
              </span>{" "}
              times sold
            </p>
          </div>
        </div>
      )}

      {/* Second & Third Best Selling Plans */}
      {topPlans.length > 1 && (
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
          <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <span className="text-green-600 text-2xl">📦</span>
            Other Popular Plans
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {topPlans.slice(1, 3).map((plan, idx) => (
              <div
                key={plan.name}
                className="flex items-start bg-gradient-to-br from-green-50 to-lime-50 rounded-xl shadow p-5 border border-green-100 hover:shadow-xl transition-shadow duration-200"
              >
                <div className="flex-shrink-0 w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mr-4 border-2 border-green-200">
                  <span className="text-3xl text-green-600">
                    {idx === 0 ? "🥈" : "🥉"}
                  </span>
                </div>
                <div>
                  <p className="text-lg font-bold text-gray-900 mb-1">
                    {plan.name}
                  </p>
                  <p className="text-gray-700 mb-1">{plan.count} times sold</p>
                  <p className="text-xs text-gray-500">
                    Rank #{idx + 2} in popularity
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardOverview;
