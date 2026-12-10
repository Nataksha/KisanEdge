// src/context/AuthContext.jsx
import React, { createContext, useState, useEffect, useContext } from "react";
import axios from "axios";

// Create the AuthContext
const AuthContext = createContext(null);

// AuthProvider component to manage authentication state
export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  // Check if user is authenticated on app load
  useEffect(() => {
    checkAuthStatus();
  }, []);

  // Function to check authentication status
  const checkAuthStatus = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3002/api/admin/auth/me",
        {
          withCredentials: true,
        }
      );
      if (response.status === 200) {
        setUser(response.data);
        setIsLoggedIn(true);
      } else {
        setIsLoggedIn(false);
        setUser(null);
      }
    } catch (error) {
      setIsLoggedIn(false);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  // Function to handle user login
  const login = async (email, password) => {
    try {
      const response = await axios.post(
        "http://localhost:3002/api/admin/auth/login",
        { email, password },
        { withCredentials: true }
      );
      if (response.status === 200) {
        setIsLoggedIn(true);
        return { success: true, message: response.data.message };
      } else {
        return { success: false, message: response.data.message };
      }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Network error occurred",
      };
    }
  };

  // Function to handle user logout
  const logout = async () => {
    try {
      await axios.post(
        "http://localhost:3002/api/admin/auth/logout",
        {},
        { withCredentials: true }
      );
    } catch (error) {
      // ignore
    } finally {
      setIsLoggedIn(false);
      setUser(null);
    }
  };

  // Provide the authentication state and functions to children components
  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        loading,
        user,
        login,
        logout,
        checkAuthStatus,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to easily consume the AuthContext
export const useAuth = () => useContext(AuthContext);
