import React, { useState, useEffect } from "react";
import axios from "axios";
import { XCircle, Info, Loader, AlertTriangle } from "lucide-react";

const API_URL = "http://localhost:3002/api/enroll/";

const Table = ({ headers, data, renderRow, emptyMessage }) => {
  if (!data || data.length === 0) {
    return (
      <div className="text-center py-10 px-6 bg-white rounded-lg shadow-md">
        <p className="text-gray-500">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow-md">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {data.map(renderRow)}
        </tbody>
      </table>
    </div>
  );
};

const PlanDetailsModal = ({ isOpen, onClose, purchase }) => {
  if (!isOpen || !purchase) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 p-4">
      <div className="relative w-full max-w-3xl bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="flex justify-between items-center bg-green-600 px-5 py-2">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <Info className="w-5 h-5" /> Purchase Details
          </h2>
          <button
            onClick={onClose}
            className="text-white hover:text-red-300 transition"
          >
            <XCircle className="w-6 h-6" />
          </button>
        </div>

        <div className="p-4 space-y-2 text-sm">
          <div className="bg-gray-50 rounded-lg p-3 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-800 mb-1 flex items-center gap-1">
              👨‍🌾 Farmer Info
            </h3>
            <div className="grid grid-cols-2 gap-y-1 mt-5">
              <DetailItem label="Name" value={purchase.farmerName} />
              <DetailItem label="Phone" value={purchase.phoneNumber} />
              <DetailItem label="Email" value={purchase.email} />
              <DetailItem label="Address" value={purchase.location} />
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-3 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-800 mb-1">
              📜 Plan Details
            </h3>
            <div className="grid grid-cols-2 gap-y-1 mt-5">
              <DetailItem label="Plan" value={purchase.planName} />
              <DetailItem
                label="Amount"
                value={`₹${purchase.amountPaid.toLocaleString("en-IN")}`}
              />
              <DetailItem label="Date" value={purchase.date} />
              <DetailItem
                label="Status"
                value={purchase.status}
                status={purchase.status}
              />
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-3 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-800 mb-1">
              💳 Payment Info
            </h3>
            <div className="grid grid-cols-2 gap-y-1 mt-5">
              <DetailItem label="Method" value={purchase.paymentMethod} />
              <DetailItem
                label="Transaction ID"
                value={purchase.transactionId}
              />
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-3 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-800 mb-1">
              📂 Documents
            </h3>
            {purchase.documentFileName ? (
              <a
                href={`http://localhost:3002/api/enroll/file/${purchase.documentFileName}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-4 py-2 bg-blue-600 text-white rounded-md shadow hover:bg-blue-700 text-xs transition mt-5"
              >
                View 7/12 Document
              </a>
            ) : (
              <p className="text-gray-500">No document uploaded</p>
            )}
          </div>
        </div>

        <div className="bg-gray-100 px-4 py-3 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-1.5 bg-green-600 text-white rounded-md hover:bg-green-700 transition text-sm"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

const DetailItem = ({ label, value, status }) => (
  <div className="flex items-center gap-2 border-b border-gray-100 py-1">
    <span className="text-gray-600 font-medium w-24">{label}:</span>
    {status ? (
      <span
        className={`px-2 py-0.5 text-xs font-semibold rounded-full ${
          status === "Completed"
            ? "bg-green-100 text-green-700"
            : "bg-red-100 text-red-700"
        }`}
      >
        {value}
      </span>
    ) : (
      <span className="text-gray-800 font-medium break-words">{value}</span>
    )}
  </div>
);

const PlanPurchases = () => {
  const [allPurchases, setAllPurchases] = useState([]);
  const [filteredPurchases, setFilteredPurchases] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [filters, setFilters] = useState({
    startDate: "",
    endDate: "",
    planType: "All",
  });

  const [isFiltered, setIsFiltered] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPurchase, setSelectedPurchase] = useState(null);

  useEffect(() => {
    const fetchPurchases = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await axios.get(API_URL);
        const resultData = response.data.data || [];

        const mappedData = resultData.map((item) => ({
          id: item._id || `id-${Math.random()}`,
          farmerName: item.fullName || "N/A",
          phoneNumber: item.phoneNumber || "N/A",
          planName: item.planName || "N/A",
          amountPaid: item.paymentAmount || item.planPrice || 0,
          date: item.timestamp
            ? new Date(item.timestamp).toISOString().split("T")[0]
            : "N/A",
          status:
            item.paymentStatus && item.paymentStatus.toLowerCase() === "success"
              ? "Completed"
              : "Pending",
          location: item.districtVillage || "N/A",
          email: item.email || "N/A",
          paymentMethod: item.paymentMethod || "N/A",
          transactionId: item.transactionId || "N/A",
          documentFileName: item.documentFileName || null,
        }));

        setAllPurchases(mappedData);
        setFilteredPurchases(mappedData);
      } catch (err) {
        setError("Failed to fetch plan purchases. Please try again later.");
        console.error("Fetch error:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPurchases();
  }, []);

  const headers = [
    "Farmer Name",
    "Phone Number",
    "Plan Name",
    "Amount Paid",
    "Date",
    "Location",
    "Payment Status",
    "Details",
  ];

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const applyFilters = () => {
    let tempPurchases = [...allPurchases];

    if (filters.startDate) {
      const start = new Date(filters.startDate);
      tempPurchases = tempPurchases.filter(
        (p) => p.date !== "N/A" && new Date(p.date) >= start
      );
    }

    if (filters.endDate) {
      const end = new Date(filters.endDate);
      tempPurchases = tempPurchases.filter(
        (p) => p.date !== "N/A" && new Date(p.date) <= end
      );
    }

    if (filters.planType !== "All") {
      tempPurchases = tempPurchases.filter(
        (p) => p.planName === filters.planType
      );
    }

    setFilteredPurchases(tempPurchases);
    setIsFiltered(true);
  };

  const removeFilters = () => {
    setFilters({
      startDate: "",
      endDate: "",
      planType: "All",
    });
    setFilteredPurchases(allPurchases);
    setIsFiltered(false);
  };

  const handleViewDetails = (purchase) => {
    setSelectedPurchase(purchase);
    setIsModalOpen(true);
  };

  const renderRow = (purchase) => (
    <tr
      key={purchase.id}
      className="hover:bg-green-50 transition-colors duration-200"
    >
      <td
        className="px-6 py-4 text-sm font-medium text-gray-900 max-w-[180px] truncate"
        title={purchase.farmerName}
      >
        {purchase.farmerName}
      </td>
      <td className="px-6 py-4 text-sm text-gray-500">
        {purchase.phoneNumber}
      </td>
      <td className="px-6 py-4 text-sm text-gray-500">{purchase.planName}</td>
      <td className="px-6 py-4 text-sm text-gray-500">
        ₹{purchase.amountPaid.toLocaleString("en-IN")}
      </td>
      <td className="px-6 py-4 text-sm text-gray-500">{purchase.date}</td>
      <td
        className="px-6 py-4 text-sm text-gray-500 max-w-[200px] truncate"
        title={purchase.location}
      >
        {purchase.location}
      </td>
      <td className="px-6 py-4 text-sm">
        <span
          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
            purchase.status === "Completed"
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {purchase.status}
        </span>
      </td>
      <td className="px-6 py-4 text-right text-sm font-medium">
        <button
          onClick={() => handleViewDetails(purchase)}
          className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-green-100 hover:bg-green-200 text-green-700 hover:text-green-900 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-green-500"
          title="View Details"
        >
          •••
        </button>
      </td>
    </tr>
  );

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex justify-center items-center p-20">
          <Loader className="w-10 h-10 text-green-600 animate-spin" />
          <p className="ml-4 text-gray-600">Loading Purchases...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex flex-col items-center justify-center p-20 bg-red-50 rounded-lg">
          <AlertTriangle className="w-12 h-12 text-red-500" />
          <p className="mt-4 text-red-700 font-semibold">{error}</p>
        </div>
      );
    }

    const pendingPurchases = filteredPurchases.filter(
      (p) => p.status === "Pending"
    );
    const completedPurchases = filteredPurchases.filter(
      (p) => p.status === "Completed"
    );

    return (
      <>
        <section className="mb-12">
          <h3 className="text-xl font-semibold text-green-800 mb-4">
            Pending Purchases
          </h3>
          <Table
            headers={headers}
            data={pendingPurchases}
            renderRow={renderRow}
            emptyMessage="No pending purchases found."
          />
        </section>

        <section>
          <h3 className="text-xl font-semibold text-green-800 mb-4">
            Completed Purchases
          </h3>
          <Table
            headers={headers}
            data={completedPurchases}
            renderRow={renderRow}
            emptyMessage="No completed purchases found."
          />
        </section>
      </>
    );
  };

  return (
    <div className="p-4 sm:p-6 bg-[#f1f8e9] min-h-screen">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-3xl font-extrabold tracking-tight text-green-800">
          Plan Purchases
        </h2>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label
            htmlFor="startDate"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Start Date
          </label>
          <input
            type="date"
            id="startDate"
            name="startDate"
            value={filters.startDate}
            onChange={handleFilterChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div>
          <label
            htmlFor="endDate"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            End Date
          </label>
          <input
            type="date"
            id="endDate"
            name="endDate"
            value={filters.endDate}
            onChange={handleFilterChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div>
          <label
            htmlFor="planType"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Plan Type
          </label>
          <select
            id="planType"
            name="planType"
            value={filters.planType}
            onChange={handleFilterChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="All">All</option>
            {[...new Set(allPurchases.map((p) => p.planName))].map((plan) => (
              <option key={plan} value={plan}>
                {plan}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-end">
          {!isFiltered ? (
            <button
              onClick={applyFilters}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-medium px-4 py-2 rounded-md shadow-sm transition"
            >
              Apply Filters
            </button>
          ) : (
            <button
              onClick={removeFilters}
              className="w-full bg-red-500 hover:bg-red-600 text-white font-medium px-4 py-2 rounded-md shadow-sm transition"
            >
              Remove Filters
            </button>
          )}
        </div>
      </div>

      {renderContent()}

      <PlanDetailsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        purchase={selectedPurchase}
      />
    </div>
  );
};

export default PlanPurchases;
