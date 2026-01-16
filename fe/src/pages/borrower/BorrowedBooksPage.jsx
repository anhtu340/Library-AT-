import React, { useEffect, useState } from "react";
import BorrowerSidebar from "../../components/ui/BorrowerSidebar";
import UserHeader from "../../components/ui/UserHeader";
import UserBorrowedBooksTable from "../../components/books/UserBorrowedBooksTable";
import BorrowedBookDetailsModal from "../../components/modals/BorrowedBookDetailsModal";
import {
  getBorrowList,
  getBorrowDetail,
  returnBorrow,
} from "../../api/admin/books";
import { message, Modal } from "antd";

const BorrowedBooksPage = ({ currentUser, onLogout, onProfileUpdated }) => {
  const [activeTab, setActiveTab] = useState("borrowed");
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [selectedTickets, setSelectedTickets] = useState([]);
  const [borrowedBooks, setBorrowedBooks] = useState([]);
  const [returnedBooks, setReturnedBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const displayName = currentUser?.fullName || currentUser?.username || "";
  const displayRole = currentUser?.roleName || currentUser?.roleCode || "";

  const mapBorrowItem = (it) => ({
    id: it.id, // mã phiếu AT-xx
    ticketId: it.id,
    borrowerId: String(it.userId || ""),
    borrowerName:
      it.fullName ||
      currentUser?.fullName ||
      `${currentUser?.firstName || ""} ${currentUser?.lastName || ""}`.trim() ||
      currentUser?.username ||
      "",
    avatarUrl:
      it.avtUrl ||
      it.avatarUrl ||
      currentUser?.avtUrl ||
      currentUser?.avatarUrl ||
      "",
    quantity: `${String(it.quantity ?? 0).padStart(2, "0")} Cuốn`,
    dueDate: it.expectedReturnAt || "",
    currentDate: it.borrowAt || "",
    status:
      Number(it.status) === 2
        ? "borrowed"
        : Number(it.status) === 3
          ? "request_return"
          : "overdue",
    statusId: Number(it.status) || 2,
  });

  const fetchBorrowed = async () => {
    setLoading(true);
    try {
      const res = await getBorrowList({
        isWaiteToConfirmReturn: false,
        isWaitToConfirmation: false,
        isBorrowingAdmin: false,
        isBorrowing: true,
        isOverdue: false,
        isBorrowingNotUser: false,
        isReturn: false,
        fullName: "",
        name: "",
        category: "",
        language: "",
        page: 0,
        size: 10,
      });
      if (res?.statusCode === 1) {
        const list = Array.isArray(res?.data?.data) ? res.data.data : [];
        setBorrowedBooks(list.map(mapBorrowItem));
      } else {
        setBorrowedBooks([]);
        message.error(res?.message || "Không tải được danh sách đang mượn");
      }
    } catch (e) {
      setBorrowedBooks([]);
      message.error(e?.message || "Không tải được danh sách đang mượn");
    } finally {
      setLoading(false);
    }
  };

  const fetchReturned = async () => {
    try {
      const res = await getBorrowList({
        isWaiteToConfirmReturn: false,
        isWaitToConfirmation: false,
        isBorrowingAdmin: false,
        isBorrowing: false,
        isOverdue: false,
        isBorrowingNotUser: false,
        isReturn: true,
        fullName: "",
        name: "",
        category: "",
        language: "",
        page: 0,
        size: 10,
      });
      if (res?.statusCode === 1) {
        const list = Array.isArray(res?.data?.data) ? res.data.data : [];
        const mapped = list.map((it) => ({
          ...mapBorrowItem(it),
          returnDate: it.expectedReturnAt || "",
        }));
        setReturnedBooks(mapped);
      } else {
        setReturnedBooks([]);
      }
    } catch {
      setReturnedBooks([]);
    }
  };

  useEffect(() => {
    fetchBorrowed();
    fetchReturned();
  }, []);

  const handleViewReturnSlip = () => { };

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
          authorName: b.authorName || "",
          quantity: b.quantity ?? 1,
        }));
        const detail = {
          ticketId: ticket.ticketId || ticket.id,
          quantity: ticket.quantity,
          authorName: ticket.authorName,
          dueDate: ticket.dueDate,
          books,
        };
        setSelectedTicket(detail);
        setShowDetailsModal(true);
      } else {
        message.error(res?.message || "Không lấy được chi tiết phiếu mượn");
      }
    } catch (e) {
      message.error(e?.message || "Không lấy được chi tiết phiếu mượn");
    }
  };

  const handleReturnBook = (ticket) => {
    setSelectedTicket(ticket);
    const code = ticket.ticketId || ticket.id;
    Modal.confirm({
      centered: true,
      title: "Xác nhận trả sách",
      content: `Bạn có chắc muốn trả sách cho phiếu ${code}?`,
      okText: "Đồng ý",
      cancelText: "Hủy",
      onOk: async () => {
        try {
          const res = await returnBorrow(code);
          if (res?.statusCode === 1) {
            message.success(res?.message || "Trả sách thành công");
            setSelectedTicket(null);
            fetchBorrowed();
            fetchReturned();
          } else {
            message.error(res?.message || "Trả sách thất bại");
          }
        } catch (e) {
          message.error(e?.message || "Trả sách thất bại");
        }
      },
    });
  };

  const handleConfirmReturn = async () => {
    if (!selectedTicket) return;
    try {
      const code = selectedTicket.ticketId || selectedTicket.id;
      const res = await returnBorrow(code);
      if (res?.statusCode === 1) {
        message.success(res?.message || "Trả sách thành công");
        setSelectedTicket(null);
        fetchBorrowed();
        fetchReturned();
      } else {
        message.error(res?.message || "Trả sách thất bại");
      }
    } catch (e) {
      message.error(e?.message || "Trả sách thất bại");
    }
  };

  const handleToggleTicket = (ticket, checked) => {
    if (checked) {
      setSelectedTickets((prev) =>
        prev.some((t) => t.id === ticket.id) ? prev : [...prev, ticket]
      );
    } else {
      setSelectedTickets((prev) => prev.filter((t) => t.id !== ticket.id));
    }
  };

  return (
    <div className="h-screen flex bg-gray-100 overflow-hidden">
      {/* Sidebar */}
      <BorrowerSidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <UserHeader
          userName={displayName}
          userRole={displayRole}
          currentUser={currentUser}
          onLogout={onLogout}
          onProfileUpdated={onProfileUpdated}
        />

        {/* Content */}
        <div className="flex-1 bg-gray-100 p-6 overflow-y-auto">
          <div className="bg-white rounded-lg shadow-sm">
            {/* Page Header */}
            <div className="px-6 py-4  border-gray-200">
              <h1 className="text-2xl font-bold text-gray-900">
                Danh sách sách đã mượn
              </h1>
            </div>

            {/* Tabs and Action Bar */}
            <div className="px-6 py-4 border-gray-200">
              <div className="flex justify-between items-center">
                {/* Tabs - Left side */}
                <div className="flex space-x-1">
                  <button
                    onClick={() => setActiveTab("borrowed")}
                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${activeTab === "borrowed"
                      ? "bg-black text-white"
                      : "text-gray-500 hover:text-gray-700"
                      }`}
                  >
                    Sách đang mượn
                  </button>
                  <button
                    onClick={() => setActiveTab("returned")}
                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${activeTab === "returned"
                      ? "bg-black text-white"
                      : "text-gray-500 hover:text-gray-700"
                      }`}
                  >
                    Sách đã trả
                  </button>
                </div>

                {/* Action buttons - Right side */}
                <div className="flex items-center space-x-4" />
              </div>
            </div>

            {/* Table */}
            <div className="p-6">
              {activeTab === "borrowed" ? (
                <UserBorrowedBooksTable
                  books={borrowedBooks}
                  onViewDetails={handleViewDetails}
                  onReturnBook={handleReturnBook}
                  title="Sách đang mượn"
                  selectedTickets={selectedTickets}
                  onToggle={handleToggleTicket}
                />
              ) : (
                <UserBorrowedBooksTable
                  books={returnedBooks}
                  onViewDetails={handleViewDetails}
                  onReturnBook={handleReturnBook}
                  title="Sách đã trả"
                  showReturnDate={true}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Xác nhận trả sách dùng Modal.confirm (antd) thay cho modal custom */}

      <BorrowedBookDetailsModal
        isOpen={showDetailsModal}
        onClose={() => {
          setShowDetailsModal(false);
          setSelectedTicket(null);
        }}
        ticketData={selectedTicket}
      />
    </div>
  );
};

export default BorrowedBooksPage;
