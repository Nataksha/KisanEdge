// src/components/protected.js
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/authcontext"; // Import useAuth from your AuthContext

// ProtectedRoute component to guard routes
const ProtectedRoute = ({ children }) => {
  // Get authentication state and loading status from AuthContext
  const { isLoggedIn, loading } = useAuth();

  // If still checking authentication status, show a loading spinner
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-green-500"></div>
        <p className="ml-4 text-gray-600">Checking authentication...</p>
      </div>
    );
  }

  // If logged in, render the children components (the protected content)
  // Otherwise, redirect to the login page
  return isLoggedIn ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
