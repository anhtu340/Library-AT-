import React, { useState } from 'react';
import BookTable from '../../components/books/BookTable';
import AddBookModal from '../../components/modals/AddBookModal';
import UpdateBookModal from '../../components/modals/UpdateBookModal';
import ViewBookDetailsModal from '../../components/modals/ViewBookDetailsModal';
import ConfirmDeleteModal from '../../components/modals/ConfirmDeleteModal';

const LibrarianBookManagement = () => {
  const [showAddBookModal, setShowAddBookModal] = useState(false);
  const [showUpdateBookModal, setShowUpdateBookModal] = useState(false);
  const [showViewBookModal, setShowViewBookModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [books, setBooks] = useState([
    { id: 1, name: 'Đắc nhân tâm', genre: 'Tâm lý', language: 'Việt', available: true, quantity: 5, author: 'Dale Carnegie', publisher: 'NXB Trẻ', savedBy: 'Nguyễn Văn A (Thủ thư)' },
    { id: 2, name: 'Đắc nhân tâm', genre: 'Tâm lý', language: 'Việt', available: false, quantity: 3, author: 'Dale Carnegie', publisher: 'NXB Trẻ', savedBy: 'Nguyễn Văn A (Thủ thư)' },
    { id: 3, name: 'Đắc nhân tâm', genre: 'Tâm lý', language: 'Việt', available: true, quantity: 2, author: 'Dale Carnegie', publisher: 'NXB Trẻ', savedBy: 'Nguyễn Văn A (Thủ thư)' },
    { id: 4, name: 'Đắc nhân tâm', genre: 'Tâm lý', language: 'Việt', available: false, quantity: 4, author: 'Dale Carnegie', publisher: 'NXB Trẻ', savedBy: 'Nguyễn Văn A (Thủ thư)' },
    { id: 5, name: 'Đắc nhân tâm', genre: 'Tâm lý', language: 'Việt', available: true, quantity: 1, author: 'Dale Carnegie', publisher: 'NXB Trẻ', savedBy: 'Nguyễn Văn A (Thủ thư)' },
    { id: 6, name: 'Đắc nhân tâm', genre: 'Tâm lý', language: 'Việt', available: false, quantity: 6, author: 'Dale Carnegie', publisher: 'NXB Trẻ', savedBy: 'Nguyễn Văn A (Thủ thư)' },
    { id: 7, name: 'Đắc nhân tâm', genre: 'Tâm lý', language: 'Việt', available: true, quantity: 3, author: 'Dale Carnegie', publisher: 'NXB Trẻ', savedBy: 'Nguyễn Văn A (Thủ thư)' },
    { id: 8, name: 'Đắc nhân tâm', genre: 'Tâm lý', language: 'Việt', available: false, quantity: 2, author: 'Dale Carnegie', publisher: 'NXB Trẻ', savedBy: 'Nguyễn Văn A (Thủ thư)' },
    { id: 9, name: 'Đắc nhân tâm', genre: 'Tâm lý', language: 'Việt', available: true, quantity: 4, author: 'Dale Carnegie', publisher: 'NXB Trẻ', savedBy: 'Nguyễn Văn A (Thủ thư)' },
    { id: 10, name: 'Đắc nhân tâm', genre: 'Tâm lý', language: 'Việt', available: false, quantity: 1, author: 'Dale Carnegie', publisher: 'NXB Trẻ', savedBy: 'Nguyễn Văn A (Thủ thư)' },
    { id: 11, name: 'Đắc nhân tâm', genre: 'Tâm lý', language: 'Việt', available: true, quantity: 5, author: 'Dale Carnegie', publisher: 'NXB Trẻ', savedBy: 'Nguyễn Văn A (Thủ thư)' },
    { id: 12, name: 'Đắc nhân tâm', genre: 'Tâm lý', language: 'Việt', available: false, quantity: 3, author: 'Dale Carnegie', publisher: 'NXB Trẻ', savedBy: 'Nguyễn Văn A (Thủ thư)' },
  ]);

  const handleAddBook = (newBook) => {
    const book = {
      id: books.length + 1,
      ...newBook,
      available: true,
      savedBy: 'Nguyễn Văn A (Thủ thư)'
    };
    setBooks([...books, book]);
    setShowAddBookModal(false);
  };

  const handleEditBook = (bookId) => {
    const book = books.find(book => book.id === bookId);
    setSelectedBook(book);
    setShowUpdateBookModal(true);
  };

  const handleUpdateBook = (updatedBook) => {
    setBooks(books.map(book => 
      book.id === updatedBook.id ? updatedBook : book
    ));
    setShowUpdateBookModal(false);
    setSelectedBook(null);
  };

  const handleViewBook = (bookId) => {
    const book = books.find(book => book.id === bookId);
    setSelectedBook(book);
    setShowViewBookModal(true);
  };

  const handleDeleteBook = (bookId) => {
    const book = books.find(book => book.id === bookId);
    setSelectedBook(book);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (selectedBook) {
      setBooks(books.filter(book => book.id !== selectedBook.id));
      setShowDeleteModal(false);
      setSelectedBook(null);
    }
  };

  const filteredBooks = books.filter(book =>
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
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            <span>Thêm sách</span>
          </button>
          
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Tìm kiếm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Book Table */}
      <BookTable
        books={filteredBooks}
        onEdit={handleEditBook}
        onDelete={handleDeleteBook}
        onView={handleViewBook}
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

export default LibrarianBookManagement;
