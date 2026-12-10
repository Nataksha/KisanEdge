import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/authcontext";

const Navbar = ({ setSidebarOpen }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const userName = user?.email || "Admin";
  const initials = userName
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
    setMenuOpen(false);
  };

  return (
    <header className="flex items-center justify-between bg-white border-b border-gray-200 shadow-sm px-4 py-3 lg:px-8 h-20">
      {/* Left: Hamburger and Title */}
      <div className="flex items-center space-x-4">
        <button
          className="lg:hidden text-gray-600 text-2xl focus:outline-none focus:ring-2 focus:ring-green-500 rounded-md p-1"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open sidebar"
        >
          ☰
        </button>
        <h1 className="text-2xl font-bold text-gray-800">
          Admin <span className="text-green-600">Dashboard</span>
        </h1>
      </div>

      {/* Right: Profile dropdown */}
      <div className="relative" ref={menuRef}>
        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex items-center space-x-2 focus:outline-none focus:ring-2 focus:ring-green-500 rounded-full p-1 transition-all duration-200"
          aria-expanded={menuOpen}
          aria-haspopup="true"
        >
          <div className="w-9 h-9 bg-green-200 text-green-800 rounded-full flex items-center justify-center font-semibold text-sm shadow-inner">
            {initials}
          </div>
          <span className="hidden sm:block text-sm font-medium text-gray-700">
            {userName}
          </span>
          <svg
            className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${
              menuOpen ? "rotate-180" : ""
            }`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {menuOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-xl z-50 transform origin-top-right animate-fade-in-down">
            <ul className="py-2 text-base text-gray-700">
              <li>
                <a
                  href="#profile"
                  className="flex items-center px-4 py-2 hover:bg-gray-100 transition-colors duration-150"
                >
                  👤 <span className="ml-2">Profile</span>
                </a>
              </li>
              <li>
                <a
                  href="#settings"
                  className="flex items-center px-4 py-2 hover:bg-gray-100 transition-colors duration-150"
                >
                  ⚙️ <span className="ml-2">Settings</span>
                </a>
              </li>
              <li>
                <hr className="my-1 border-gray-200" />
              </li>
              <li>
                <button
                  onClick={handleLogout}
                  className="flex items-center w-full px-4 py-2 hover:bg-red-50 hover:text-red-700 text-red-600 font-medium transition-colors duration-150"
                >
                  ➡️ <span className="ml-2">Logout</span>
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
