import React, { useState } from 'react';

const ReturnBookModal = ({ isOpen, onClose, onConfirm, ticketData }) => {
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen || !ticketData) return null;

  const handleConfirm = async () => {
    setIsLoading(true);
    try {
      await onConfirm();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Xác nhận trả sách</h2>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Bạn có chắc chắn muốn trả sách?</h3>
            <p className="text-sm text-gray-600">
              Phiếu mượn <span className="font-medium text-gray-900">{ticketData.ticketId}</span> sẽ được đánh dấu là đã trả.
            </p>
          </div>

          {/* Ticket Info */}
          <div className="bg-gray-50 p-4 rounded-lg mb-6">
            <h4 className="text-sm font-medium text-gray-700 mb-3">Thông tin phiếu mượn</h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">ID phiếu:</span>
                <span className="text-sm font-medium text-gray-900">{ticketData.ticketId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Số lượng:</span>
                <span className="text-sm font-medium text-gray-900">{ticketData.quantity}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Ngày hết hạn:</span>
                <span className="text-sm font-medium text-gray-900">{ticketData.dueDate}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <button
              onClick={onClose}
              disabled={isLoading}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
            >
              Hủy
            </button>
            <button
              onClick={handleConfirm}
              disabled={isLoading}
              className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 flex items-center justify-center"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Đang xử lý...
                </>
              ) : (
                'Xác nhận trả sách'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReturnBookModal;
