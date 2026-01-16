import React, { useState, useEffect, useRef } from "react";
import BorrowBookTable from "../../components/books/BorrowBookTable";
import SearchBar from "../../components/ui/SearchBar";
import BorrowCart from "../../components/ui/BorrowCart";
import UserHeader from "../../components/ui/UserHeader";
import BorrowerSidebar from "../../components/ui/BorrowerSidebar";
import SelectBookQuantityModal from "../../components/modals/SelectBookQuantityModal";
import { getAdminBooksList, preBorrow } from "../../api/admin/books";
import { message } from "antd";

const BookBorrowPage = ({ currentUser, onLogout, onProfileUpdated }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBooks, setSelectedBooks] = useState([]);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showQuantityModal, setShowQuantityModal] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [searchField, setSearchField] = useState("name"); // name | genre | language
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const openCartRef = useRef(() => { });
  const displayName = currentUser?.fullName || currentUser?.username || "";
  const displayRole = currentUser?.roleName || currentUser?.roleCode || "";

  // Fetch list giống trang admin
  const fetchBooks = async () => {
    setLoading(true);
    try {
      const payload = {
        name: searchField === "name" ? searchTerm : "",
        category: searchField === "genre" ? searchTerm : "",
        language: searchField === "language" ? searchTerm : "",
        page: 0,
        size: 50,
      };
      const res = await getAdminBooksList(payload);
      if (res?.statusCode === 1) {
        const list = Array.isArray(res?.data?.data) ? res.data.data : [];
        const mapped = list.map((it) => ({
          id: it.id,
          name: it.name,
          genre: it.category || "",
          language: it.language || "",
          authorName: it.authorName || "",
          yop: it.yop || "",
          totalQuantity: it.quantity ?? 0,
          imageUrl: it.imgUrl || undefined,
        }));
        setBooks(mapped);
      } else {
        setBooks([]);
      }
    } catch (e) {
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  useEffect(() => {
    fetchBooks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm, searchField]);

  const handleToggleBook = async (book, checked) => {
    if (checked) {
      try {
        const res = await preBorrow(book.id);
        if (res?.statusCode === 1) {
          message.success(res?.message || "Đã thêm vào giỏ mượn");
          setSelectedBooks((prev) => {
            const exists = prev.some((b) => b.id === book.id);
            if (exists) return prev;
            return [...prev, { ...book, quantity: 1 }];
          });
        } else {
          message.error(res?.message || "Không thể thêm vào giỏ");
        }
      } catch (e) {
        message.error(e?.message || "Không thể thêm vào giỏ");
      }
    } else {
      setSelectedBooks((prev) => prev.filter((b) => b.id !== book.id));
    }
  };

  const handleConfirmQuantity = (book, quantity) => {
    const existingBookIndex = selectedBooks.findIndex(
      (item) => item.id === book.id
    );

    if (existingBookIndex >= 0) {
      // Update existing book quantity
      const updatedBooks = [...selectedBooks];
      updatedBooks[existingBookIndex] = { ...book, quantity };
      setSelectedBooks(updatedBooks);
    } else {
      // Add new book with quantity
      setSelectedBooks([...selectedBooks, { ...book, quantity }]);
    }
  };

  const handleRemoveBook = (bookId) => {
    setSelectedBooks(selectedBooks.filter((item) => item.id !== bookId));
  };

  const handleConfirmBorrow = (selectedBookIds, ticketData) => {
    console.log("Xác nhận mượn sách:", selectedBookIds, ticketData);
    // Clear selected books after successful borrow
    setSelectedBooks([]);
  };

  const handleViewBorrowSlip = () => {
    console.log("Xem phiếu mượn:", selectedBooks);
  };

  const booksFiltered = books.filter((b) => {
    if (!searchTerm) return true;
    const q = searchTerm.toLowerCase();
    if (searchField === "name") return b.name.toLowerCase().includes(q);
    if (searchField === "genre") return b.genre.toLowerCase().includes(q);
    if (searchField === "language") return b.language.toLowerCase().includes(q);
    return true;
  });

  const placeholderMap = {
    name: "Tìm theo tên sách",
    genre: "Tìm theo thể loại",
    language: "Tìm theo ngôn ngữ",
  };

  return (
    <div className="h-screen flex bg-gray-100 overflow-hidden">
      {/* Left Sidebar */}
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

        {/* Main Content Area */}
        <div className="flex-1 flex overflow-hidden">
          {/* Book List Section */}
          <div className="flex-1 bg-gray-100 p-6 overflow-y-auto">
            <div className="bg-white rounded-lg shadow-sm">
              {/* Title, Search Bar and View Button - Same Row */}
              <div className="p-6 pb-4">
                <div className="flex items-center justify-between">
                  {/* Title */}
                  <h2 className="text-2xl font-bold text-gray-800">
                    Danh sách
                  </h2>

                  {/* Right side - Search Bar and View Button */}
                  <div className="flex items-center space-x-4">
                    {/* Search Bar */}
                    <div className="w-80">
                      <SearchBar
                        onSearch={handleSearch}
                        placeholder={placeholderMap[searchField]}
                      />
                    </div>
                    {/* Filter language */}
                    <div className="relative">
                      <button
                        onClick={() => setShowFilterMenu((v) => !v)}
                        className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
                        title="Chọn tiêu chí tìm kiếm"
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
                            d="M3 4h18M6 8h12M9 12h6m-3 4v4"
                          />
                        </svg>
                      </button>
                      {showFilterMenu && (
                        <div className="absolute right-0 top-full mt-2 w-40 bg-white border border-gray-200 rounded-md shadow-lg z-50">
                          {[
                            { key: "name", label: "Tên sách" },
                            { key: "genre", label: "Thể loại" },
                            { key: "language", label: "Ngôn ngữ" },
                          ].map((opt) => (
                            <button
                              key={opt.key}
                              onClick={() => {
                                setSearchField(opt.key);
                                setShowFilterMenu(false);
                              }}
                              className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${searchField === opt.key ? "font-semibold" : ""
                                }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    {/* Cart button */}
                    <button
                      onClick={() =>
                        openCartRef.current && openCartRef.current()
                      }
                      className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
                      title="Giỏ mượn sách"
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
                          d="M3 3h2l.4 2M7 13h10l3-8H6.4M7 13L5.4 5M7 13l-2 9m12-9l2 9M9 22a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z"
                        />
                      </svg>
                    </button>

                    {/* View Borrow Slip Button */}
                  </div>
                </div>
              </div>

              {/* Book Table */}
              <div className="px-6 pb-6">
                <BorrowBookTable
                  books={booksFiltered}
                  searchTerm={searchTerm}
                  selectedBooks={selectedBooks}
                  onToggle={handleToggleBook}
                />
              </div>
            </div>
          </div>

          {/* Right Sidebar - Borrow Cart */}
          <BorrowCart
            selectedBooks={selectedBooks}
            onRemoveBook={handleRemoveBook}
            onConfirmBorrow={handleConfirmBorrow}
            registerOpen={(fn) => {
              openCartRef.current = fn;
            }}
          />
        </div>
      </div>

      {/* Select Book Quantity Modal */}
      <SelectBookQuantityModal
        isOpen={showQuantityModal}
        onClose={() => {
          setShowQuantityModal(false);
          setSelectedBook(null);
        }}
        onConfirm={handleConfirmQuantity}
        book={selectedBook}
      />
    </div>
  );
};

export default BookBorrowPage;
