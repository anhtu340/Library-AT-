import React, { useState, useEffect } from "react";

const EditRoleModal = ({ isOpen, onClose, user, onSave }) => {
  // Xác định state selectedRole mặc định theo roleCode và sync khi user đổi
  const [selectedRole, setSelectedRole] = useState(user?.roleCode || "");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setSelectedRole(user?.roleCode || "");
  }, [user]);

  // Map radio theo roleCode; label hiển thị tiếng Việt
  const roles = [
    { value: "ADMIN", label: "Quản trị viên", color: "purple" },
    { value: "LIBRARIAN", label: "Thủ thư", color: "blue" },
    { value: "USER", label: "Người dùng", color: "gray" },
  ];

  const handleSave = async () => {
    if (!selectedRole) return;

    setIsLoading(true);
    try {
      await onSave(user.id, selectedRole);
      onClose();
    } catch (error) {
      console.error("Error updating role:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen || !user) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Chỉnh sửa Role</h2>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* User Info */}
          <div className="mb-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-sm font-medium text-gray-700 mb-3">
                Thông tin người dùng
              </h3>
              <div className="flex items-center space-x-4 mb-4">
                <img
                  src={
                    user.avatarUrl || "https://via.placeholder.com/48x48?text=U"
                  }
                  alt={user.name}
                  className="w-12 h-12 rounded-full object-cover border border-gray-200"
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/48x48?text=U";
                  }}
                />
                <div>
                  <p className="text-lg font-semibold text-gray-900">
                    {user.name}
                  </p>
                  <p className="text-sm text-gray-600">{user.email}</p>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-sm">
                  <span className="font-medium">Username:</span> {user.username}
                </p>
                <p className="text-sm">
                  <span className="font-medium">Role hiện tại:</span>
                  <span
                    className={`ml-1 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      user.roleCode === "ADMIN"
                        ? "bg-purple-100 text-purple-800"
                        : user.roleCode === "LIBRARIAN"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {user.roleName}
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Role Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Chọn Role mới
            </label>
            <div className="space-y-2">
              {roles.map((role) => (
                <label
                  key={role.value}
                  className="flex items-center space-x-3 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="role"
                    value={role.value}
                    checked={selectedRole === role.value}
                    onChange={(e) => setSelectedRole(e.target.value)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                  />
                  <span
                    className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${
                      role.color === "purple"
                        ? "bg-purple-100 text-purple-800"
                        : role.color === "blue"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {role.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
              disabled={isLoading}
            >
              Hủy
            </button>
            <button
              onClick={handleSave}
              disabled={!selectedRole || isLoading}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Đang lưu..." : "Lưu thay đổi"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditRoleModal;
