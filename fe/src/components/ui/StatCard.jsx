import React from 'react';

const StatCard = ({ icon, value, label, className = "" }) => {
  return (
    <div className={`bg-white border border-gray-200 rounded-lg p-4 shadow-sm ${className}`}>
      <div className="flex items-center">
        <div className="flex-shrink-0">
          <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center">
            <span className="text-lg text-gray-600">{icon}</span>
          </div>
        </div>
        <div className="ml-4">
          <p className="text-2xl font-bold text-black">{value}</p>
          <p className="text-sm text-gray-600">{label}</p>
        </div>
      </div>
    </div>
  );
};

export default StatCard;