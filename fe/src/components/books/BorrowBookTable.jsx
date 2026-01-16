import React, { useState } from "react";
import Pagination from "../ui/Pagination";

const BorrowBookTable = ({ books, searchTerm, selectedBooks, onToggle }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  // Filter books based on search term
  const filteredBooks = books.filter((book) => {
    if (!searchTerm) return true;
    const searchLower = searchTerm.toLowerCase();
    return (
      book.id.toString().includes(searchLower) ||
      book.name.toLowerCase().includes(searchLower) ||
      book.genre.toLowerCase().includes(searchLower) ||
      book.language.toLowerCase().includes(searchLower)
    );
  });

  // Paginate filtered books
  const paginatedBooks = filteredBooks.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Reset to page 1 when search term changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50 sticky top-0 z-10">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                Mã sách
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                Tên sách
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                Thể loại
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                Ngôn ngữ
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                Tác giả
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                Ngày xuất bản
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                Khả dụng
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                Hành động
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {paginatedBooks.map((book) => (
              <tr key={book.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {book.id}
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-lg border border-gray-200 bg-gray-100 flex items-center justify-center overflow-hidden flex-shrink-0">
                      {book.imageUrl ? (
                        <img
                          src={book.imageUrl}
                          alt={book.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-base font-semibold text-gray-500">
                          {(book.name || "U").trim().charAt(0).toUpperCase()}
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {book.name}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {book.genre}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {book.language}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {book.authorName}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {book.yop}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${(book.totalQuantity ?? 0) > 0
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                      }`}
                  >
                    {(book.totalQuantity ?? 0) > 0 ? "Có sẵn" : "Đã mượn"}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <input
                    type="checkbox"
                    checked={
                      selectedBooks?.some((b) => b.id === book.id) || false
                    }
                    onChange={(e) =>
                      onToggle && onToggle(book, e.target.checked)
                    }
                    className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredBooks.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <svg
            className="mx-auto h-12 w-12 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29-1.009-5.824-2.709M15 7a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900">
            Không tìm thấy sách
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Thử thay đổi từ khóa tìm kiếm của bạn.
          </p>
        </div>
      )}

      {/* Pagination */}
      {filteredBooks.length > 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={Math.ceil(filteredBooks.length / itemsPerPage)}
          onPageChange={setCurrentPage}
          totalItems={filteredBooks.length}
          itemsPerPage={itemsPerPage}
        />
      )}
    </div>
  );
};

export default BorrowBookTable;
