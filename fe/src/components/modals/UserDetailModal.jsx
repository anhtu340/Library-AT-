import React from 'react';

const UserDetailModal = ({ isOpen, onClose, user }) => {
  if (!isOpen || !user) return null;

  const getRoleColor = (role) => {
    switch (role) {
      case 'Admin':
        return 'bg-purple-100 text-purple-800';
      case 'Librarian':
        return 'bg-blue-100 text-blue-800';
      case 'Manager':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status) => {
    return status === 'active' 
      ? 'bg-green-100 text-green-800' 
      : 'bg-red-100 text-red-800';
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-lg w-full mx-4">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Chi tiết người dùng</h2>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* User Avatar and Basic Info */}
          <div className="flex items-center space-x-4 mb-6">
            <img
              src={user.avatarUrl || 'https://via.placeholder.com/64x64?text=U'}
              alt={user.name}
              className="w-16 h-16 rounded-full object-cover border-2 border-gray-200"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/64x64?text=U';
              }}
            />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{user.name}</h3>
              <p className="text-sm text-gray-500">{user.email}</p>
            </div>
          </div>

          {/* Detailed Information */}
          <div className="space-y-4">
            {/* ID */}
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm font-medium text-gray-600">ID:</span>
              <span className="text-sm text-gray-900">{user.id}</span>
            </div>

            {/* Username */}
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm font-medium text-gray-600">Tài khoản:</span>
              <span className="text-sm text-gray-900 font-mono">{user.username}</span>
            </div>

            {/* Role */}
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm font-medium text-gray-600">Role:</span>
              <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${getRoleColor(user.role)}`}>
                {user.role}
              </span>
            </div>

            {/* Status */}
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm font-medium text-gray-600">Trạng thái:</span>
              <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${getStatusColor(user.status)}`}>
                {user.status === 'active' ? 'Hoạt động' : 'Không hoạt động'}
              </span>
            </div>

            {/* Email */}
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm font-medium text-gray-600">Email:</span>
              <span className="text-sm text-gray-900">{user.email}</span>
            </div>

            {/* Created Date (mock) */}
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm font-medium text-gray-600">Ngày tạo:</span>
              <span className="text-sm text-gray-900">01/01/2024</span>
            </div>

            {/* Last Login (mock) */}
            <div className="flex justify-between items-center py-2">
              <span className="text-sm font-medium text-gray-600">Lần đăng nhập cuối:</span>
              <span className="text-sm text-gray-900">29/09/2025</span>
            </div>
          </div>

          {/* Action Button */}
          <div className="flex justify-end mt-6">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              Đóng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetailModal;
