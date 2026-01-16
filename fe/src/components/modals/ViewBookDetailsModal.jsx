import React from 'react';

const ViewBookDetailsModal = ({ isOpen, onClose, bookData }) => {
  if (!isOpen || !bookData) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 bg-gray-200 rounded-t-lg">
          <h2 className="text-lg font-semibold text-gray-800">Xem chi tiết sách</h2>
          <button
            onClick={onClose}
            className="p-1 text-gray-600 hover:text-gray-800 hover:bg-gray-300 rounded transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6">
          {/* Content with blue border */}
          <div className="border border-blue-200 rounded-lg p-4">
            <div className="grid grid-cols-2 gap-6">
              {/* Left Column - Book Information */}
              <div className="space-y-3">
                <div className="border-b border-gray-200 pb-2">
                  <span className="text-sm text-gray-600">Mã sách: </span>
                  <span className="text-sm font-medium text-gray-800">{bookData.id}</span>
                </div>
                <div className="border-b border-gray-200 pb-2">
                  <span className="text-sm text-gray-600">Tên sách: </span>
                  <span className="text-sm font-medium text-gray-800">{bookData.name}</span>
                </div>
                <div className="border-b border-gray-200 pb-2">
                  <span className="text-sm text-gray-600">Thể loại: </span>
                  <span className="text-sm font-medium text-gray-800">{bookData.genre}</span>
                </div>
                <div className="border-b border-gray-200 pb-2">
                  <span className="text-sm text-gray-600">Ngôn ngữ: </span>
                  <span className="text-sm font-medium text-gray-800">{bookData.language}</span>
                </div>
                <div className="border-b border-gray-200 pb-2">
                  <span className="text-sm text-gray-600">Tác giả: </span>
                  <span className="text-sm font-medium text-gray-800">{bookData.authorName}</span>
                </div>
                <div className="border-b border-gray-200 pb-2">
                  <span className="text-sm text-gray-600">Ngày xuất bản: </span>
                  <span className="text-sm font-medium text-gray-800">{bookData.yop}</span>
                </div>
                <div className="border-b border-gray-200 pb-2">
                  <span className="text-sm text-gray-600">Số lượng còn lại: </span>
                  <span className="text-sm font-medium text-gray-800">
                    {bookData.quantity ?? 0} cuốn
                  </span>
                </div>
              </div>

              {/* Right Column - Saved by information */}
              <div className="space-y-3">
                <div>
                  <span className="text-sm text-gray-600">Lưu bởi:</span>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-800">
                    {bookData.savedBy || 'Nguyễn Văn A (Thủ thư)'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Button */}
          <div className="pt-6">
            <button
              onClick={onClose}
              className="w-full px-6 py-2 bg-black text-white rounded-lg font-medium hover:bg-gray-800 transition-colors"
            >
              Đóng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewBookDetailsModal;
