import React, { useEffect, useState } from "react";
import BorrowedBookDetailsModal from "../../components/modals/BorrowedBookDetailsModal";
import OverdueBookDetailsModal from "../../components/modals/OverdueBookDetailsModal";
import BorrowedBooksTable from "../../components/books/BorrowedBooksTable";
import {
  getAdminBorrowList,
  getBorrowDetail,
  getOverdueBooks,
} from "../../api/admin/books";
import { message } from "antd";

const BorrowedBooks = () => {
  const [activeTab, setActiveTab] = useState("borrowed");
  const [searchTerm, setSearchTerm] = useState("");
  const [showBorrowedModal, setShowBorrowedModal] = useState(false);
  const [showOverdueModal, setShowOverdueModal] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [borrowedBooks, setBorrowedBooks] = useState([]);
  const [overdueBooks, setOverdueBooks] = useState([]);

  const mapItem = (it) => ({
    id: it.id,
    ticketId: it.id,
    borrowerId: String(it.userId || ""),
    borrowerName: it.userName || "",
    quantity: String(it.quantity ?? 0),
    dueDate: it.expectedReturnAt || "",
    currentDate: it.borrowAt || "",
    avatarUrl:
      it.avtUrl ||
      it.avatarUrl ||
      (() => {
        const code = (it.roleCode || "").toUpperCase();
        if (code === "USER") {
          return "https://img.freepik.com/vector-cao-cap/mot-nguoi-mac-ao-so-mi-xanh-co-dong-chu-ten-cua-nguoi-do_1029948-7040.jpg?semt=ais_hybrid&w=740&q=80";
        }
        if (code === "ADMIN") {
          return "https://cdn.vectorstock.com/i/1000v/51/87/student-avatar-user-profile-icon-vector-47025187.jpg";
        }
        if (code === "LIBRARIAN") {
          return "https://static.vecteezy.com/system/resources/previews/043/900/708/non_2x/user-profile-icon-illustration-vector.jpg";
        }
        return "";
      })(),
  });

  const fetchBorrowed = async () => {
    try {
      const res = await getAdminBorrowList({
        isWaiteToConfirmReturn: false,
        isWaitToConfirmation: false,
        isBorrowingAdmin: true,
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
        setBorrowedBooks(list.map(mapItem));
      } else {
        setBorrowedBooks([]);
        message.error(res?.message || "Không tải được danh sách đang mượn");
      }
    } catch (e) {
      setBorrowedBooks([]);
      message.error(e?.message || "Không tải được danh sách đang mượn");
    }
  };

  const fetchOverdue = async () => {
    try {
      const res = await getOverdueBooks({
        fullName: searchTerm || "",
        name: "",
        category: "",
        language: "",
        page: 0,
        size: 10,
      });
      const list = res?.data;
      console.log("[BorrowedBooks] Overdue books list:", list);
      setOverdueBooks(list.map(mapItem));
    } catch (e) {
      console.error("[BorrowedBooks] fetchOverdue error:", e);
      setOverdueBooks([]);
      message.error(e?.message || "Không tải được danh sách sách quá hạn");
    }
  };

  useEffect(() => {
    fetchBorrowed();
    fetchOverdue();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Gọi API khi chuyển tab
  useEffect(() => {
    if (activeTab === "borrowed") {
      fetchBorrowed();
    } else if (activeTab === "overdue") {
      fetchOverdue();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const handleSearch = () => {
    if (activeTab === "borrowed") {
      fetchBorrowed();
    } else if (activeTab === "overdue") {
      fetchOverdue();
    }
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
          authorName: b.authorName || "",
          language: b.language || "",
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
        if (activeTab === "borrowed") setShowBorrowedModal(true);
        else setShowOverdueModal(true);
      } else {
        message.error(res?.message || "Không lấy được chi tiết phiếu mượn");
      }
    } catch (e) {
      message.error(e?.message || "Không lấy được chi tiết phiếu mượn");
    }
  };

  return (
    <div className="p-6">
      {/* Page Title */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-black mb-6">
          {activeTab === "borrowed" ? "Sách đang mượn" : "Sách quá hạn"}
        </h1>

        {/* Tab Navigation and Search Bar */}
        <div className="flex items-center justify-between mb-6">
          {/* Tab Navigation */}
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
            <button
              onClick={() => handleTabChange("borrowed")}
              className={`px-4 py-2 rounded-md font-medium transition-colors ${activeTab === "borrowed"
                ? "bg-black text-white"
                : "bg-gray-200 text-black"
                }`}
            >
              Sách đang mượn
            </button>
            <button
              onClick={() => handleTabChange("overdue")}
              className={`px-4 py-2 rounded-md font-medium transition-colors ${activeTab === "overdue"
                ? "bg-black text-white"
                : "bg-gray-200 text-black"
                }`}
            >
              Sách quá hạn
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
              placeholder="Tìm kiếm theo tên người mượn"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearch();
                }
              }}
              className="w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Table Content */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        {activeTab === "borrowed" ? (
          <BorrowedBooksTable
            books={borrowedBooks}
            onViewDetails={handleViewDetails}
            title="Sách đang mượn"
          />
        ) : (
          <BorrowedBooksTable
            books={overdueBooks}
            onViewDetails={handleViewDetails}
            title="Sách quá hạn"
          />
        )}
      </div>

      {/* Modals */}
      <BorrowedBookDetailsModal
        isOpen={showBorrowedModal}
        onClose={() => {
          setShowBorrowedModal(false);
          setSelectedTicket(null);
        }}
        ticketData={selectedTicket}
      />

      <BorrowedBookDetailsModal
        isOpen={showOverdueModal}
        onClose={() => {
          setShowOverdueModal(false);
          setSelectedTicket(null);
        }}
        ticketData={selectedTicket}
      />
    </div>
  );
};

export default BorrowedBooks;
