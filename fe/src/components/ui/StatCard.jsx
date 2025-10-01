import React from 'react';

const StatCard = ({ icon, value, label, className = "" }) => {
  // Xác định màu sắc cho từng loại icon
  const getIconColor = (icon) => {
    if (icon === '👥') return 'bg-purple-100 text-purple-600';
    if (icon === '📚') return 'bg-green-100 text-green-600';
    if (icon === '🏢') return 'bg-blue-100 text-blue-600';
    return 'bg-gray-100 text-gray-600';
  };

  return (
    <div className={`bg-white border border-gray-200 rounded-lg p-4 shadow-sm ${className}`}>
      <div className="flex items-center">
        <div className="flex-shrink-0">
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getIconColor(icon)}`}>
            <span className="text-xl">{icon}</span>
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