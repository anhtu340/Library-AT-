import React, { useEffect, useState } from "react";
import { message } from "antd";
import {
  createBookAdmin,
  getAdminBooksList,
  updateBookAdmin,
  getBookDetail,
  deleteAdminBook,
} from "../../api/admin/books";
import BookTableWithPagination from "../../components/books/BookTableWithPagination";
import AddBookModal from "../../components/modals/AddBookModal";
import UpdateBookModal from "../../components/modals/UpdateBookModal";
import ViewBookDetailsModal from "../../components/modals/ViewBookDetailsModal";
import ConfirmDeleteModal from "../../components/modals/ConfirmDeleteModal";
import Pagination from "../../components/ui/Pagination";

const BookManagement = () => {
  const [showAddBookModal, setShowAddBookModal] = useState(false);
  const [showUpdateBookModal, setShowUpdateBookModal] = useState(false);
  const [showViewBookModal, setShowViewBookModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [books, setBooks] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const handleAddBook = async (newBook) => {
    // Guard: không để trống và số lượng hợp lệ
    const name = (newBook?.name || "").trim();
    const language = (newBook?.language || "").trim();
    const genre = (newBook?.genre || "").trim();
    const authorName = (newBook?.authorName || "").trim();
    const yop = (newBook?.yop || null);
    const qty = parseInt(newBook?.totalQuantity, 10);
    const file = newBook?.file || null;
    if (!name || !language || !genre) {
      message.error("Tên, ngôn ngữ và thể loại không được để trống");
      return;
    }
    if (!Number.isInteger(qty) || qty <= 0) {
      message.error("Số lượng phải là số nguyên dương");
      return;
    }
    try {
      const res = await createBookAdmin({
        name,
        category: genre,
        language,
        authorName,
        yop,
        quantity: qty,
        file: file,
      });
      if (res?.statusCode === 1) {
        message.success(res?.message || "Thêm sách thành công");
        setShowAddBookModal(false);
        setPage(1);
        fetchBooks(1);
      } else {
        message.error(res?.message || "Thêm sách thất bại");
      }
    } catch (e) {
      if (!e?.handled401) {
        message.error(e?.message || "Thêm sách thất bại");
      }
    }
  };

  // Fetch list from server theo input người dùng
  const fetchBooks = async (targetPage = page) => {
    try {
      setLoading(true);
      const res = await getAdminBooksList({
        name: searchTerm,
        category: "",
        language: "",
        page: targetPage - 1,
        size: 10,
      });
      console.log("res: ", res);
      if (res?.statusCode === 1) {
        const list = Array.isArray(res?.data?.data) ? res.data.data : [];
        const mapped = list.map((it) => ({
          id: it.id,
          name: it.name,
          genre: it.category || "",
          language: it.language || "",
          // giữ nguyên các field trả về từ API để bảng dùng trực tiếp
          quantity: it.quantity ?? 0,
          authorName: it.authorName,
          yop: it.yop,
          availableQuantity: Number(it.available ?? 0),
          imageUrl: it.imgUrl || undefined,
          available: (it.quantity ?? 0) > 0,
          savedBy: "",
        }));
        setBooks(mapped);
        setTotal(Number(res?.data?.total ?? mapped.length));
        setTotalPages(Number(res?.data?.totalPage ?? 1));
      } else {
        message.error(res?.message || "Tải danh sách sách thất bại");
      }
    } catch (e) {
      if (!e?.handled401) {
        message.error(e?.message || "Tải danh sách sách thất bại");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleEditBook = async (bookId) => {
    try {
      const res = await getBookDetail(bookId);
      if (res?.statusCode === 1) {
        const d = res?.data;
        const mapped = {
          id: d.id,
          name: d.name,
          authorName: d.authorName,
          yop: d.yop,
          genre: d.category || "",
          language: d.language || "",
          totalQuantity: d.quantity ?? 0,
        };
        setSelectedBook(mapped);
        setShowUpdateBookModal(true);
      } else {
        message.error(res?.message || "Không lấy được chi tiết sách");
      }
    } catch (e) {
      if (!e?.handled401) {
        message.error(e?.message || "Không lấy được chi tiết sách");
      }
    }
  };

  const handleUpdateBook = async (updatedBook) => {
    // Tách đúng trường API, cho phép chỉnh tối đa các field cần thiết
    try {
      const body = {
        id: updatedBook.id,
        name: updatedBook.name || "",
        genre: updatedBook.genre || "",
        authorName: updatedBook.authorName || "",
        yop: updatedBook.yop || "",
        language: updatedBook.language || "",
        imgUrl: updatedBook.imgUrl || null,
        quantity: parseInt(updatedBook.totalQuantity, 10) || 0,
        file: updatedBook.file || null,
      };
      const res = await updateBookAdmin(body);
      if (res?.statusCode === 1) {
        message.success(res?.message || "Cập nhật sách thành công");
        setShowUpdateBookModal(false);
        setSelectedBook(null);
        fetchBooks();
      } else {
        message.error(res?.message || "Cập nhật sách thất bại");
      }
    } catch (e) {
      if (!e?.handled401) {
        message.error(e?.message || "Cập nhật sách thất bại");
      }
    }
  };

  const handleViewBook = async (bookId) => {
    try {
      const res = await getBookDetail(bookId);
      if (res?.statusCode === 1) {
        const d = res?.data;
        const mapped = {
          id: d.id,
          name: d.name,
          authorName: d.authorName,
          yop: d.yop,
          genre: d.category || "",
          language: d.language || "",
          quantity: d.quantity ?? 0,
          totalQuantity: d.quantity ?? 0,
          availableQuantity: Number(d.available ?? 0),
          savedBy: d.createdBy || "",
        };
        setSelectedBook(mapped);
        setShowViewBookModal(true);
      } else {
        message.error(res?.message || "Không lấy được chi tiết sách");
      }
    } catch (e) {
      if (!e?.handled401) {
        message.error(e?.message || "Không lấy được chi tiết sách");
      }
    }
  };

  const handleDeleteBook = (bookId) => {
    const book = books.find((book) => book.id === bookId);
    setSelectedBook(book);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!selectedBook) return;
    try {
      const res = await deleteAdminBook(selectedBook.id);
      if (res?.statusCode === 1) {
        message.success(res?.message || "Xóa sách thành công");
        setShowDeleteModal(false);
        setSelectedBook(null);
        fetchBooks(page);
      } else {
        message.error(res?.message || "Xóa sách thất bại");
      }
    } catch (e) {
      if (!e?.handled401) {
        message.error(e?.message || "Xóa sách thất bại");
      }
    }
  };

  const filteredBooks = books.filter(
    (book) =>
      book.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.genre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.language.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-black mb-6">Quản lý sách</h1>

        {/* Action Bar */}
        <div className="flex justify-end items-center space-x-4">
          <button
            onClick={() => setShowAddBookModal(true)}
            className="bg-black text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-gray-800 transition-colors"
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
                d="M12 6v6m0 0v6m0-6h6m-6 0H6"
              />
            </svg>
            <span>Thêm sách</span>
          </button>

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
              placeholder="Tìm kiếm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  setPage(1);
                  fetchBooks(1);
                }
              }}
              className="w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
            />
          </div>

          <button
            onClick={() => {
              setPage(1);
              fetchBooks(1);
            }}
            disabled={loading}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-60"
          >
            {loading ? "Đang tải..." : "Làm mới"}
          </button>
        </div>
      </div>

      {/* Book Table */}
      <BookTableWithPagination
        books={books}
        onEdit={handleEditBook}
        onDelete={handleDeleteBook}
        onView={handleViewBook}
        serverPaging
      />

      {/* Pagination server-side */}
      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={(p) => {
          if (p >= 1 && p <= totalPages) {
            setPage(p);
            fetchBooks(p);
          }
        }}
        totalItems={total}
        itemsPerPage={10}
      />

      {/* Modals */}
      <AddBookModal
        isOpen={showAddBookModal}
        onClose={() => setShowAddBookModal(false)}
        onSubmit={handleAddBook}
      />

      <UpdateBookModal
        isOpen={showUpdateBookModal}
        onClose={() => {
          setShowUpdateBookModal(false);
          setSelectedBook(null);
        }}
        onSubmit={handleUpdateBook}
        bookData={selectedBook}
      />

      <ViewBookDetailsModal
        isOpen={showViewBookModal}
        onClose={() => {
          setShowViewBookModal(false);
          setSelectedBook(null);
        }}
        bookData={selectedBook}
      />

      <ConfirmDeleteModal
        isOpen={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false);
          setSelectedBook(null);
        }}
        onConfirm={confirmDelete}
        bookName={selectedBook?.name}
      />
    </div>
  );
};

export default BookManagement;
