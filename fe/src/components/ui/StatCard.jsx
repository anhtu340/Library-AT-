import React from "react";

const StatCard = ({ icon, iconUrl, value, label, className = "" }) => {
  const renderIcon = () => {
    if (iconUrl) {
      return (
        <img
          src={iconUrl}
          alt={label}
          className="w-12 h-12 object-contain rounded-lg bg-gray-100"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      );
    }
    return (
      <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-gray-100 text-gray-700">
        <span className="text-xl">{icon}</span>
      </div>
    );
  };

  return (
    <div
      className={`bg-white border border-gray-200 rounded-lg p-4 shadow-sm ${className}`}
    >
      <div className="flex items-center">
        <div className="flex-shrink-0">{renderIcon()}</div>
        <div className="ml-4">
          <p className="text-2xl font-bold text-black">{value}</p>
          <p className="text-sm text-gray-600">{label}</p>
        </div>
      </div>
    </div>
  );
};

export default StatCard;
