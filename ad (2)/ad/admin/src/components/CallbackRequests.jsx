import React, { useState, useEffect } from "react";
import axios from "axios";
import Table from "../components/Table"; // Adjust path if needed

const CallbackRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const headers = [
    "Farmer Name",
    "Phone Number",
    "Plan Selected",
    "Request Date",
    "Location",
    "Status",
    "Actions",
    "Details",
  ];

  const fetchRequests = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get("http://localhost:3002/api/callback");
      setRequests(response.data);
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Failed to load callback requests. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
    const interval = setInterval(fetchRequests, 15000);
    return () => clearInterval(interval);
  }, []);

  const handleStatusChange = async (id, currentStatus) => {
    const newStatus = currentStatus === "Pending" ? "Completed" : "Pending";
    try {
      await axios.put(`http://localhost:3002/api/callback/${id}`, {
        status: newStatus,
      });
      fetchRequests();
    } catch (err) {
      alert(
        `Failed to update status: ${err.response?.data?.error || err.message}`
      );
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this request?"))
      return;
    try {
      await axios.delete(`http://localhost:3002/api/callback/${id}`);
      fetchRequests();
    } catch (err) {
      alert(
        `Failed to delete request: ${err.response?.data?.error || err.message}`
      );
    }
  };

  const renderRow = (request) => (
    <tr
      key={request._id}
      className="hover:bg-green-50 transition border-b last:border-none"
    >
      <td className="px-6 py-4 text-sm font-medium text-gray-900">
        {request.farmerName}
      </td>
      <td className="px-6 py-4 text-sm text-gray-700">{request.phoneNumber}</td>
      <td className="px-6 py-4 text-sm text-gray-700">
        {request.planInterestedIn}
      </td>
      <td className="px-6 py-4 text-sm text-gray-700">
        {request.createdAt
          ? new Date(request.createdAt).toISOString().split("T")[0]
          : "N/A"}
      </td>
      <td className="px-6 py-4 text-sm text-gray-700">
        {request.location || request.districtVillage || "N/A"}
      </td>
      <td className="px-6 py-4 text-sm">
        <span
          className={`px-2 inline-flex text-xs font-semibold rounded-full ${
            request.status === "Completed"
              ? "bg-green-100 text-green-800"
              : "bg-yellow-100 text-yellow-800"
          }`}
        >
          {request.status}
        </span>
      </td>
      <td className="px-6 py-4 text-sm text-center whitespace-nowrap">
        <div className="flex items-center justify-center space-x-2">
          <button
            onClick={() => handleStatusChange(request._id, request.status)}
            className={`inline-flex items-center px-3 py-1.5 text-xs font-medium rounded-md shadow transition ${
              request.status === "Pending"
                ? "bg-green-600 hover:bg-green-700 text-white"
                : "bg-yellow-500 hover:bg-yellow-600 text-white"
            }`}
          >
            {request.status === "Pending" ? "✅ Complete" : "⏳ Pending"}
          </button>
          {request.status === "Completed" && (
            <button
              onClick={() => handleDelete(request._id)}
              className="p-2 bg-red-600 hover:bg-red-700 text-white text-xs rounded-md transition"
              title="Delete Request"
            >
              🗑️
            </button>
          )}
        </div>
      </td>
      <td className="px-6 py-4 text-sm text-center">
        <button
          onClick={() => {
            setSelectedRequest(request);
            setShowModal(true);
          }}
          className="text-green-700 hover:text-green-900 hover:ring-2 hover:ring-green-300 px-2 py-1 rounded"
          title="View All"
        >
          ...
        </button>
      </td>
    </tr>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-green-50">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-green-600"></div>
        <p className="ml-4 text-green-700">Loading requests...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-red-100 text-red-700 p-4 rounded-md">
        <p className="font-semibold">{error}</p>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 bg-green-50 min-h-screen">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-3xl font-extrabold tracking-tight text-green-800">
          🌿 Callback Requests
        </h2>
      </div>

      <div className="overflow-x-auto bg-white shadow rounded-lg border border-green-100">
        <Table
          headers={headers}
          data={requests}
          renderRow={renderRow}
          emptyMessage="No callback requests found."
        />
      </div>

      {/* Modal */}
      {showModal && selectedRequest && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl p-6 relative border border-green-200 transition-transform transform scale-100 animate-fade-in">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-red-500 text-xl"
            >
              &times;
            </button>

            <h3 className="text-2xl font-bold mb-4 text-green-700 border-b pb-2">
              🌾 Callback Request Details
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-black">
              <div>
                <strong>Farmer Name:</strong> {selectedRequest.farmerName}
              </div>
              <div>
                <strong>Phone Number:</strong> {selectedRequest.phoneNumber}
              </div>
              <div>
                <strong>Plan Interested:</strong>{" "}
                {selectedRequest.planInterestedIn}
              </div>
              <div>
                <strong>Status:</strong> {selectedRequest.status}
              </div>
              <div>
                <strong>Location:</strong>{" "}
                {selectedRequest.location ||
                  selectedRequest.districtVillage ||
                  "N/A"}
              </div>
              <div>
                <strong>Created At:</strong>{" "}
                {new Date(selectedRequest.createdAt).toLocaleString()}
              </div>
              {Object.entries(selectedRequest).map(([key, value]) => {
                if (
                  [
                    "_id",
                    "farmerName",
                    "phoneNumber",
                    "planInterestedIn",
                    "status",
                    "location",
                    "districtVillage",
                    "createdAt",
                    "__v",
                  ].includes(key)
                )
                  return null;
                return (
                  <div key={key}>
                    <strong>{key.replace(/([A-Z])/g, " $1")}:</strong>{" "}
                    {String(value)}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CallbackRequests;
