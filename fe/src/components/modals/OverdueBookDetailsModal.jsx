import React from "react";

const OverdueBookDetailsModal = ({ isOpen, onClose, ticketData }) => {
  if (!isOpen || !ticketData) return null;

  // Dữ liệu mẫu cho danh sách sách trong phiếu mượn quá hạn
  const books = [
    {
      id: 1,
      name: "Đắc nhân tâm",
      phone: "0966666666",
      email: "abc123@gmail.com",
    },
    {
      id: 2,
      name: "Đắc nhân tâm",
      phone: "0966666666",
      email: "abc123@gmail.com",
    },
    {
      id: 3,
      name: "Đắc nhân tâm",
      phone: "0966666666",
      email: "abc123@gmail.com",
    },
    {
      id: 4,
      name: "Đắc nhân tâm",
      phone: "0966666666",
      email: "abc123@gmail.com",
    },
    {
      id: 5,
      name: "Đắc nhân tâm",
      phone: "0966666666",
      email: "abc123@gmail.com",
    },
    {
      id: 6,
      name: "Đắc nhân tâm",
      phone: "0966666666",
      email: "abc123@gmail.com",
    },
    {
      id: 7,
      name: "Đắc nhân tâm",
      phone: "0966666666",
      email: "abc123@gmail.com",
    },
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 bg-gray-800 rounded-t-lg">
          <h2 className="text-lg font-semibold text-white">
            Xem chi tiết phiếu mượn quá hạn
          </h2>
          <button
            onClick={onClose}
            className="p-1 text-gray-300 hover:text-white hover:bg-gray-700 rounded transition-colors"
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
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          {/* Borrower Info */}
          <div className="bg-gray-50 p-4 rounded-lg mb-6">
            <h3 className="text-sm font-medium text-gray-700 mb-3">
              Thông tin người mượn
            </h3>
            <div className="flex items-center space-x-3">
              <img
                src={
                  ticketData.avatarUrl ||
                  "https://via.placeholder.com/40x40?text=U"
                }
                alt={ticketData.borrowerName || ticketData.borrowerId}
                className="w-10 h-10 rounded-full object-cover border border-gray-200"
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/40x40?text=U";
                }}
              />
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {ticketData.borrowerName || `User ${ticketData.borrowerId}`}
                </p>
                <p className="text-xs text-gray-500">
                  ID: {ticketData.borrowerId}
                </p>
              </div>
            </div>
          </div>

          {/* Books Table */}
          <div className="mb-6">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      ID sách
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Tên sách
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Số điện thoại
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Email
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {books.map((book) => (
                    <tr key={book.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {book.id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {book.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {book.phone}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {book.email}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Ticket Summary */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="grid grid-cols-2 gap-6">
              {/* Left side - Ticket ID */}
              <div className="text-center">
                <div className="text-sm text-gray-500 mb-2">ID phiếu</div>
                <div className="text-4xl font-bold text-gray-800">
                  {ticketData.ticketId}
                </div>
              </div>

              {/* Right side - Ticket details */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Số lượng:</span>
                  <span className="text-sm font-medium text-gray-800">
                    {ticketData.quantity}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Ngày hết hạn</span>
                  <span className="text-sm font-medium text-gray-800">
                    {ticketData.dueDate}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex justify-end p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-black text-white rounded-lg font-medium hover:bg-gray-800 transition-colors"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};

export default OverdueBookDetailsModal;
