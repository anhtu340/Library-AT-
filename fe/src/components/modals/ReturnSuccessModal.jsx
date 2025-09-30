import React from 'react';

const ReturnSuccessModal = ({ isOpen, onClose, ticketData }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-200 rounded-2xl shadow-xl max-w-md w-full mx-4">
        {/* Modal Content */}
        <div className="p-6">
          {/* Title */}
          <div className="text-center mb-6">
            <h2 className="text-xl font-bold text-black">Nhận trả sách thành công !</h2>
          </div>

          {/* Content Box */}
          <div className="bg-gray-100 rounded-lg p-4 mb-6">
            <div className="grid grid-cols-2 gap-4">
              {/* Left Column */}
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-black mb-1">ID phiếu</div>
                  <div className="text-sm font-bold text-black">{ticketData?.ticketIds || '1,3,4,5'}</div>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-black mb-1">Tổng:</div>
                  <div className="text-sm font-bold text-black">{ticketData?.total || '04 phiếu'}</div>
                </div>
                <div>
                  <div className="text-sm text-black mb-1">Ngày trả:</div>
                  <div className="text-sm font-bold text-black">{ticketData?.returnDate || '30 - 12 - 2025'}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Button */}
          <div className="flex justify-center">
            <button
              onClick={onClose}
              className="px-8 py-2 bg-black text-white rounded-lg font-medium hover:bg-gray-800 transition-colors"
            >
              Quay lại
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReturnSuccessModal;
