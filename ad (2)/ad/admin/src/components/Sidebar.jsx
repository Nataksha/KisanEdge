import React from "react";
import { Link, useLocation } from "react-router-dom";

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const location = useLocation();

  const navigation = [
    { name: "Dashboard", href: "/", icon: "🏠" },
    { name: "Callback Requests", href: "/callback-requests", icon: "📞" },
    { name: "Plan Purchases", href: "/plan-purchases", icon: "🛒" },
    { name: "Analytics", href: "/analytics", icon: "📊" },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-gradient-to-b from-green-900 to-green-700 text-white transform
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0 transition-transform duration-300 ease-in-out lg:static lg:inset-auto shadow-lg`}
      >
        {/* Logo/Header */}
        <div className="flex items-center justify-center h-20 border-b border-green-600">
          <span className="text-3xl font-bold tracking-wide text-white">
            Kisan<span className="text-green-300">Edge</span>
          </span>
        </div>

        {/* Navigation */}
        <nav className="mt-6 px-4 space-y-2">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center px-4 py-3 rounded-lg text-base font-medium transition-all duration-200
                ${
                  isActive
                    ? "bg-green-600 text-white shadow"
                    : "text-green-100 hover:bg-green-500 hover:text-white"
                }`}
                onClick={() => setSidebarOpen(false)}
              >
                <span className="text-xl mr-3" aria-hidden="true">
                  {item.icon}
                </span>
                {item.name}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
