import React from 'react';

const UserCard = ({ name, id, status, avatarUrl, onRefresh, className = "" }) => {
  return (
    <div className={`bg-gray-50 border border-gray-200 rounded-lg p-3 hover:bg-gray-100 transition-colors ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full border border-gray-200 bg-gray-100 flex items-center justify-center overflow-hidden">
            {avatarUrl ? (
              <img src={avatarUrl} alt={name} className="w-full h-full object-cover" />
            ) : (
              <span className="text-sm font-semibold text-gray-600">
                {(name || "U").trim().charAt(0).toUpperCase()}
              </span>
            )}
          </div>
          <div>
            <h4 className="font-medium text-black text-sm">{name}</h4>
            <p className="text-xs text-gray-600">ID thủ thư: {id}</p>
            <div className="flex items-center mt-1">
              <div className="w-2 h-2 bg-red-500 rounded-full mr-2"></div>
              <span className="text-xs text-red-600 font-medium">{status}</span>
            </div>
          </div>
        </div>
        <button 
          onClick={onRefresh}
          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
          title="Làm mới"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default UserCard;