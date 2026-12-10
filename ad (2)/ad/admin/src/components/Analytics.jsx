import React, { useEffect, useState } from "react";
import axios from "axios";
import dayjs from "dayjs";
import ChartComponent from "./ChartComponent";

const API_URL = "http://localhost:3002/api/enroll/";

const Analytics = () => {
  const [plansSoldData, setPlansSoldData] = useState(null);
  const [revenueTrendsData, setRevenueTrendsData] = useState(null);
  const [planPopularityData, setPlanPopularityData] = useState(null);

  useEffect(() => {
    const fetchEnrollmentData = async () => {
      try {
        const response = await axios.get(API_URL);
        console.log("API response:", response.data);

        const enrollments = response.data.data;

        if (!Array.isArray(enrollments)) {
          throw new Error("Enrollments data is not an array");
        }

        // Filter only successful payments
        const successfulEnrollments = enrollments.filter(
          (entry) => entry.paymentStatus === "success"
        );

        if (successfulEnrollments.length === 0) {
          setPlansSoldData(null);
          setRevenueTrendsData(null);
          setPlanPopularityData(null);
          return;
        }

        // Get all periods from successful enrollments
        const allPeriods = successfulEnrollments.map((e) =>
          e.timestamp.slice(0, 7)
        );

        // Find min and max period
        const minPeriod = allPeriods.reduce((a, b) => (a < b ? a : b));
        const maxPeriod = allPeriods.reduce((a, b) => (a > b ? a : b));

        // Generate continuous months between minPeriod and maxPeriod
        function generateMonthRange(start, end) {
          const result = [];
          let current = dayjs(start + "-01");
          const last = dayjs(end + "-01");
          while (current.isBefore(last) || current.isSame(last)) {
            result.push(current.format("YYYY-MM"));
            current = current.add(1, "month");
          }
          return result;
        }

        const labels = generateMonthRange(minPeriod, maxPeriod);

        // Prepare data holders
        const plansSold = {};
        const revenuePerMonth = {};
        const popularity = {};

        successfulEnrollments.forEach((entry) => {
          const period = entry.timestamp.slice(0, 7);
          const planName = entry.planName;
          const revenue = Number(entry.planPrice) || 0;

          plansSold[period] = (plansSold[period] || 0) + 1;
          revenuePerMonth[period] = (revenuePerMonth[period] || 0) + revenue;
          popularity[planName] = (popularity[planName] || 0) + 1;
        });

        // Fill missing months with zeros
        labels.forEach((label) => {
          if (!plansSold[label]) plansSold[label] = 0;
          if (!revenuePerMonth[label]) revenuePerMonth[label] = 0;
        });

        setPlansSoldData({
          labels,
          datasets: [
            {
              label: "Plans Sold",
              data: labels.map((label) => plansSold[label] || 0),
              backgroundColor: "rgba(139, 92, 246, 0.6)",
              borderColor: "rgba(139, 92, 246, 1)",
              borderWidth: 1,
              borderRadius: 5,
            },
          ],
        });

        setRevenueTrendsData({
          labels,
          datasets: [
            {
              label: "Revenue (₹)",
              data: labels.map((label) => revenuePerMonth[label] || 0),
              fill: true,
              backgroundColor: "rgba(59, 130, 246, 0.2)",
              borderColor: "rgb(59, 130, 246)",
              tension: 0.4,
            },
          ],
        });

        const popularityLabels = Object.keys(popularity);
        const popularityData = Object.values(popularity);

        setPlanPopularityData({
          labels: popularityLabels,
          datasets: [
            {
              label: "Popularity",
              data: popularityData,
              backgroundColor: [
                "rgba(139, 92, 246, 0.8)",
                "rgba(59, 130, 246, 0.8)",
                "rgba(16, 185, 129, 0.8)",
              ],
              borderColor: [
                "rgba(139, 92, 246, 1)",
                "rgba(59, 130, 246, 1)",
                "rgba(16, 185, 129, 1)",
              ],
              borderWidth: 1,
            },
          ],
        });
      } catch (error) {
        console.error("Failed to fetch enrollment data:", error);
      }
    };

    fetchEnrollmentData();
  }, []);

  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "top" },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: { display: true },
      },
      x: {
        title: { display: true },
      },
    },
  };

  return (
    <div className="p-4 sm:p-6">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Analytics</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="h-96">
          {plansSoldData ? (
            <ChartComponent
              type="bar"
              data={plansSoldData}
              options={{
                ...commonOptions,
                plugins: {
                  ...commonOptions.plugins,
                  title: { display: true, text: "Plans Sold Per Period" },
                },
                scales: {
                  y: {
                    ...commonOptions.scales.y,
                    title: { text: "Number of Plans" },
                  },
                  x: { ...commonOptions.scales.x, title: { text: "Period" } },
                },
              }}
            />
          ) : (
            <p>No plans sold data available</p>
          )}
        </div>

        <div className="h-96">
          {revenueTrendsData ? (
            <ChartComponent
              type="line"
              data={revenueTrendsData}
              options={{
                ...commonOptions,
                plugins: {
                  ...commonOptions.plugins,
                  title: { display: true, text: "Revenue Trends Over Time" },
                },
                scales: {
                  y: {
                    ...commonOptions.scales.y,
                    title: { text: "Revenue (₹)" },
                  },
                  x: { ...commonOptions.scales.x, title: { text: "Month" } },
                },
              }}
            />
          ) : (
            <p>No revenue data available</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="h-96 flex items-center justify-center">
          {planPopularityData ? (
            <ChartComponent
              type="doughnut"
              data={planPopularityData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: { position: "right" },
                  title: {
                    display: true,
                    text: "Plan Popularity",
                  },
                },
              }}
            />
          ) : (
            <p>No popularity data available</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Analytics;
