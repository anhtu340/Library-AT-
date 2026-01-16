import React, { useEffect, useState } from "react";
import Pagination from "../../components/ui/Pagination";
import {
  getAdminBorrowList,
  getBorrowDetail,
  confirmBorrowTicket,
  confirmReturnTicket,
} from "../../api/admin/books";
import BorrowedBookDetailsModal from "../../components/modals/BorrowedBookDetailsModal";
import { message, Modal } from "antd";

const ConfirmBooks = () => {
  const [activeTab, setActiveTab] = useState("borrow");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  const [borrowBooks, setBorrowBooks] = useState([]);
  const [returnBooks, setReturnBooks] = useState([]);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [detailTicket, setDetailTicket] = useState(null);

  const roleAvatar = (code) => {
    const c = (code || "").toUpperCase();
    if (c === "USER")
      return "https://img.freepik.com/vector-cao-cap/mot-nguoi-mac-ao-so-mi-xanh-co-dong-chu-ten-cua-nguoi-do_1029948-7040.jpg?semt=ais_hybrid&w=740&q=80";
    if (c === "ADMIN")
      return "https://cdn.vectorstock.com/i/1000v/51/87/student-avatar-user-profile-icon-vector-47025187.jpg";
    if (c === "LIBRARIAN")
      return "https://static.vecteezy.com/system/resources/previews/043/900/708/non_2x/user-profile-icon-illustration-vector.jpg";
    return "";
  };

  const mapBorrow = (it) => ({
    id: it.id,
    ticketId: it.id,
    userId: String(it.userId || ""),
    userName: it.userName || "",
    roleCode: it.roleCode || "",
    avatarUrl: roleAvatar(it.roleCode),
    quantity: `${String(it.quantity ?? 0).padStart(2, "0")} Cuốn`,
    borrowDate: it.borrowAt || "",
    currentDate: it.borrowAt || "",
  });

  const mapReturn = (it) => ({
    id: it.id,
    ticketId: it.id,
    userId: String(it.userId || ""),
    userName: it.userName || "",
    roleCode: it.roleCode || "",
    avatarUrl: roleAvatar(it.roleCode),
    quantity: `${String(it.quantity ?? 0).padStart(2, "0")} Cuốn`,
    returnDate: it.expectedReturnAt || "",
    currentDate: it.borrowAt || "",
  });

  const fetchBorrowWaitConfirm = async () => {
    try {
      const res = await getAdminBorrowList({
        isWaiteToConfirmReturn: false,
        isWaitToConfirmation: true,
        isBorrowingAdmin: false,
        isBorrowing: false,
        isOverdue: false,
        isBorrowingNotUser: true,
        isReturn: false,
        fullName: searchTerm || "",
        name: "",
        category: "",
        language: "",
        page: 0,
        size: 50,
      });
      if (res?.statusCode === 1) {
        const list = Array.isArray(res?.data?.data) ? res.data.data : [];
        setBorrowBooks(list.map(mapBorrow));
      } else {
        setBorrowBooks([]);
        message.error(
          res?.message || "Không tải được danh sách chờ xác nhận mượn"
        );
      }
    } catch (e) {
      setBorrowBooks([]);
      message.error(e?.message || "Không tải được danh sách chờ xác nhận mượn");
    }
  };

  const fetchReturnWaitConfirm = async () => {
    try {
      const res = await getAdminBorrowList({
        isWaiteToConfirmReturn: true,
        isWaitToConfirmation: false,
        isBorrowingAdmin: false,
        isBorrowing: false,
        isOverdue: false,
        isBorrowingNotUser: true,
        isReturn: false,
        fullName: searchTerm || "",
        name: "",
        category: "",
        language: "",
        page: 0,
        size: 10,
      });
      if (res?.statusCode === 1) {
        const list = Array.isArray(res?.data?.data) ? res.data.data : [];
        setReturnBooks(list.map(mapReturn));
      } else {
        setReturnBooks([]);
      }
    } catch (e) {
      setReturnBooks([]);
    }
  };

  useEffect(() => {
    fetchBorrowWaitConfirm();
    fetchReturnWaitConfirm();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleConfirm = (bookId) => {
    const ticket = String(bookId);
    Modal.confirm({
      centered: true,
      title: "Xác nhận",
      content:
        activeTab === "borrow"
          ? `Bạn có chắc muốn chấp nhận cho mượn phiếu ${ticket}?`
          : `Bạn có chắc muốn xác nhận trả sách cho phiếu ${ticket}?`,
      okText: "Đồng ý",
      cancelText: "Hủy",
      onOk: async () => {
        if (activeTab === "borrow") {
          const res = await confirmBorrowTicket(ticket);
          if (res?.statusCode === 1) {
            message.success(
              res?.message || `Đã chấp nhận cho mượn phiếu ${ticket}`
            );
            // refresh danh sách chờ mượn
            fetchBorrowWaitConfirm();
          } else {
            message.error(res?.message || "Xác nhận cho mượn thất bại");
          }
        } else {
          // Xác nhận trả sách
          const res = await confirmReturnTicket(ticket);
          if (res?.statusCode === 1) {
            message.success(
              res?.message || `Đã xác nhận trả sách cho phiếu ${ticket}`
            );
            // refresh danh sách chờ trả
            fetchReturnWaitConfirm();
          } else {
            message.error(res?.message || "Xác nhận trả sách thất bại");
          }
        }
      },
    });
  };

  const handleViewDetails = async (ticket) => {
    try {
      const res = await getBorrowDetail(ticket.ticketId || ticket.id);
      if (res?.statusCode === 1) {
        const list = Array.isArray(res?.data) ? res.data : [];
        const books = list.map((b) => ({
          id: b.id,
          name: b.name,
          category: b.category || "",
          language: b.language || "",
          language: b.language || "",
          authorName: b.authorName || "",
          quantity: b.quantity ?? 1,
        }));
        setDetailTicket({
          ticketId: ticket.ticketId || ticket.id,
          quantity: ticket.quantity,
          authorName: ticket.authorName,
          dueDate: ticket.returnDate || ticket.borrowDate,
          books,
        });
        setShowDetailModal(true);
      } else {
        message.error(res?.message || "Không lấy được chi tiết phiếu");
      }
    } catch (e) {
      message.error(e?.message || "Không lấy được chi tiết phiếu");
    }
  };

  // Dùng trực tiếp dữ liệu từ API (đã được filter ở server)
  const currentData = activeTab === "borrow" ? borrowBooks : returnBooks;
  const totalPages = Math.ceil(currentData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentPageData = currentData.slice(startIndex, endIndex);

  // Reset page khi search term thay đổi
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  // Gọi API khi activeTab thay đổi (gọi ngay, không debounce)
  useEffect(() => {
    if (activeTab === "borrow") {
      fetchBorrowWaitConfirm();
    } else if (activeTab === "return") {
      fetchReturnWaitConfirm();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  // Gọi API khi searchTerm thay đổi (debounce 500ms để tránh gọi quá nhiều)
  useEffect(() => {
    // Skip khi mới mount (đã được gọi bởi useEffect activeTab)
    const timer = setTimeout(() => {
      if (activeTab === "borrow") {
        fetchBorrowWaitConfirm();
      } else if (activeTab === "return") {
        fetchReturnWaitConfirm();
      }
    }, 500); // Debounce 500ms

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm]);

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-black mb-6">
          {activeTab === "borrow" ? "Xác nhận mượn sách" : "Xác nhận trả sách"}
        </h1>

        {/* Tab Navigation and Search Bar */}
        <div className="flex items-center justify-between mb-6">
          {/* Tab Navigation */}
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
            <button
              onClick={() => setActiveTab("borrow")}
              className={`px-4 py-2 rounded-md font-medium transition-colors ${activeTab === "borrow"
                  ? "bg-black text-white"
                  : "bg-gray-200 text-black"
                }`}
            >
              Xác nhận mượn sách
            </button>
            <button
              onClick={() => setActiveTab("return")}
              className={`px-4 py-2 rounded-md font-medium transition-colors ${activeTab === "return"
                  ? "bg-black text-white"
                  : "bg-gray-200 text-black"
                }`}
            >
              Xác nhận trả sách
            </button>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg
                className="h-5 w-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Tìm theo tên người mượn sách"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  if (activeTab === "borrow") {
                    fetchBorrowWaitConfirm();
                  } else if (activeTab === "return") {
                    fetchReturnWaitConfirm();
                  }
                }
              }}
              className="w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Table Content */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        {activeTab === "borrow" ? (
          <BorrowConfirmTable
            books={currentPageData}
            onConfirm={handleConfirm}
            onViewDetails={handleViewDetails}
          />
        ) : (
          <ReturnConfirmTable
            books={currentPageData}
            onConfirm={handleConfirm}
            onViewDetails={handleViewDetails}
          />
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            totalItems={currentData.length}
            itemsPerPage={itemsPerPage}
          />
        )}
      </div>

      {/* Success notifications are shown via antd message */}

      {/* Detail Modal */}
      <BorrowedBookDetailsModal
        isOpen={showDetailModal}
        onClose={() => {
          setShowDetailModal(false);
          setDetailTicket(null);
        }}
        ticketData={detailTicket}
      />
    </div>
  );
};

// Bảng xác nhận mượn: hiển thị Người mượn sách và 2 icon hành động
const BorrowConfirmTable = ({ books, onConfirm, onViewDetails }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              ID phiếu
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Người mượn sách
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Số lượng
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Ngày mượn
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Ngày hiện tại
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Hành động
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {books.map((book) => (
            <tr key={book.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {book.ticketId}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                <div className="flex items-center space-x-3">
                  {book.avatarUrl && (
                    <img
                      src={book.avatarUrl}
                      alt={book.userName || book.userId}
                      className="w-8 h-8 rounded-full object-cover border border-gray-200"
                      onError={(e) => {
                        e.target.src =
                          "https://via.placeholder.com/32x32?text=U";
                      }}
                    />
                  )}
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {book.userName || `User ${book.userId}`}
                    </p>
                    <p className="text-xs text-gray-500">ID: {book.userId}</p>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {book.quantity}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {book.borrowDate}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {book.currentDate}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <div className="flex space-x-2">
                  <button
                    onClick={() => onViewDetails && onViewDetails(book)}
                    className="text-green-600 hover:text-green-900 transition-colors"
                    title="Xem chi tiết"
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
                  <button
                    onClick={() => onConfirm(book.id)}
                    className="text-blue-600 hover:text-blue-900 transition-colors"
                    title="Chấp nhận"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {books.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          Không có yêu cầu mượn sách nào
        </div>
      )}
    </div>
  );
};

// Bảng xác nhận trả sách
const ReturnConfirmTable = ({ books, onConfirm, onViewDetails }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              ID phiếu
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Người mượn sách
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Số lượng
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Ngày trả dự kiến
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Ngày hiện tại
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Hành động
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {books.map((book) => (
            <tr key={book.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {book.ticketId}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                <div className="flex items-center space-x-3">
                  {book.avatarUrl && (
                    <img
                      src={book.avatarUrl}
                      alt={book.userName || book.userId}
                      className="w-8 h-8 rounded-full object-cover border border-gray-200"
                      onError={(e) => {
                        e.target.src =
                          "https://via.placeholder.com/32x32?text=U";
                      }}
                    />
                  )}
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {book.userName || `User ${book.userId}`}
                    </p>
                    <p className="text-xs text-gray-500">ID: {book.userId}</p>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {book.quantity}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {book.returnDate}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {book.currentDate}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <div className="flex space-x-2">
                  <button
                    onClick={() => onViewDetails && onViewDetails(book)}
                    className="text-green-600 hover:text-green-900 transition-colors"
                    title="Xem chi tiết"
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
                  <button
                    onClick={() => onConfirm(book.id)}
                    className="text-blue-600 hover:text-blue-900 transition-colors"
                    title="Chấp nhận"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {books.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          Không có yêu cầu trả sách nào
        </div>
      )}
    </div>
  );
};

export default ConfirmBooks;
