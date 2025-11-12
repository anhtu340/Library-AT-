import React, { useState } from "react";
import Pagination from "../ui/Pagination";
import { Tooltip } from "antd";

const UserBorrowedBooksTable = ({
  books,
  onViewDetails,
  onReturnBook,
  title,
  showReturnDate = false,
  selectedTickets = [],
  onToggle,
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Paginate books
  const paginatedBooks = books.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {!showReturnDate && (
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Chọn
                </th>
              )}
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                ID phiếu
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Người mượn
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Số lượng
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Ngày trả
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Ngày hiện tại
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Trạng thái
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Hành động
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {paginatedBooks.map((book) => (
              <tr key={book.id} className="hover:bg-gray-50">
                {!showReturnDate && (
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <input
                      type="checkbox"
                      checked={
                        selectedTickets?.some((b) => b.id === book.id) || false
                      }
                      onChange={(e) =>
                        onToggle && onToggle(book, e.target.checked)
                      }
                      className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                  </td>
                )}
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {book.ticketId}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full border border-gray-200 bg-gray-100 flex items-center justify-center overflow-hidden">
                      {book.avatarUrl ? (
                        <img
                          src={book.avatarUrl}
                          alt={book.borrowerName || book.borrowerId}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.src =
                              "https://via.placeholder.com/40x40?text=U";
                          }}
                        />
                      ) : (
                        <span className="text-sm font-semibold text-gray-600">
                          {(book.borrowerName ||
                            book.borrowerId ||
                            "U")
                            .toString()
                            .trim()
                            .charAt(0)
                            .toUpperCase()}
                        </span>
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {book.borrowerName || `ID: ${book.borrowerId}`}
                      </p>
                      <p className="text-xs text-gray-500">
                        ID: {book.borrowerId || "Không có"}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {book.quantity}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {showReturnDate ? book.returnDate : book.dueDate}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {book.currentDate}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      showReturnDate
                        ? "bg-green-100 text-green-800"
                        : book.statusId === 3
                          ? "bg-blue-100 text-blue-800"
                          : book.statusId === 7
                            ? "bg-pink-100 text-pink-800"
                            : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {showReturnDate
                      ? "Đã trả"
                      : book.statusId === 3
                        ? "Đã gửi yêu cầu trả sách"
                        : book.statusId === 7
                          ? "Chờ xác nhận"
                          : "Đang mượn"}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    {/* Luôn có nút xem chi tiết */}
                    <Tooltip title="Xem chi tiết">
                      <button
                        onClick={() => onViewDetails(book)}
                        className="w-8 h-8 text-green-600 hover:text-green-900 flex items-center justify-center transition-colors"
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
                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                          />
                        </svg>
                      </button>
                    </Tooltip>
                    {/* Ở tab đang mượn mới hiện thêm nút trả sách và ẩn khi statusId=3 */}
                    {!showReturnDate &&
                      book.statusId !== 3 &&
                      book.statusId !== 7 && (
                        <Tooltip title="Trả sách">
                          <button
                            onClick={() => onReturnBook(book)}
                            className="w-8 h-8 text-blue-600 hover:text-blue-900 flex items-center justify-center transition-colors"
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
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          </button>
                        </Tooltip>
                      )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {books.length === 0 && (
        <div className="text-center py-8 text-gray-500">Không có dữ liệu</div>
      )}

      {/* Pagination */}
      {books.length > 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={Math.ceil(books.length / itemsPerPage)}
          onPageChange={setCurrentPage}
          totalItems={books.length}
          itemsPerPage={itemsPerPage}
        />
      )}
    </div>
  );
};

export default UserBorrowedBooksTable;
