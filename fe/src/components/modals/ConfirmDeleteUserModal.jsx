import React from "react";

const ConfirmDeleteUserModal = ({ isOpen, onClose, onConfirm, userName }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 bg-gray-200 rounded-t-lg">
            <h2 className="text-lg font-semibold text-gray-800">
              Xác nhận xóa người dùng
            </h2>
          <button
            onClick={onClose}
            className="p-1 text-gray-600 hover:text-gray-800 hover:bg-gray-300 rounded transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6">
          <div className="text-center">
            <p className="text-gray-800 text-sm leading-relaxed">
              Bạn có chắc chắn muốn xóa người dùng này khỏi hệ thống?
            </p>
            {userName && (
              <p className="text-gray-600 text-xs mt-2 font-medium">
                "{userName}"
              </p>
            )}
          </div>

          {/* Button */}
          <div className="pt-6">
            <button
              onClick={onConfirm}
              className="w-full px-6 py-2 bg-black text-white rounded-lg font-medium hover:bg-gray-800 transition-colors"
            >
              Xác nhận
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDeleteUserModal;
