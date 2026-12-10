import React from "react";

const DashboardCard = ({ title, value, description, icon }) => {
  return (
    <div className="relative bg-gradient-to-br from-green-50 via-white to-emerald-50 rounded-2xl shadow-md p-7 flex flex-col justify-between h-full border border-green-100 hover:shadow-xl transition-shadow duration-200 group">
      {/* Icon */}
      <div className="absolute top-4 right-4">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center shadow-lg border-2 border-white group-hover:scale-105 transition-transform duration-200">
          {typeof icon === "string" ? (
            <span className="text-xl text-white drop-shadow">{icon}</span>
          ) : null}
        </div>
      </div>

      {/* Title */}
      <h3 className="text-base font-bold text-green-800 mb-2 mt-2">{title}</h3>

      {/* Value */}
      <p className="text-4xl font-extrabold text-gray-900 mb-1 flex items-center gap-2">
        {value}
      </p>

      {/* Description */}
      <p className="text-sm text-gray-600">{description}</p>

      {/* Decorative bottom bar */}
      <div className="mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-green-600 via-lime-400 to-emerald-300 opacity-80" />
    </div>
  );
};

export default DashboardCard;
