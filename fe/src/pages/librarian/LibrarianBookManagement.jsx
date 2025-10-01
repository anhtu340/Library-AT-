import React, { useState } from 'react';
import BookTableWithPagination from '../../components/books/BookTableWithPagination';
import AddBookModal from '../../components/modals/AddBookModal';
import UpdateBookModal from '../../components/modals/UpdateBookModal';
import ViewBookDetailsModal from '../../components/modals/ViewBookDetailsModal';
import ConfirmDeleteModal from '../../components/modals/ConfirmDeleteModal';
import Pagination from '../../components/ui/Pagination';

const LibrarianBookManagement = () => {
  const [showAddBookModal, setShowAddBookModal] = useState(false);
  const [showUpdateBookModal, setShowUpdateBookModal] = useState(false);
  const [showViewBookModal, setShowViewBookModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  // Generate more sample data for pagination testing
  const [books, setBooks] = useState(() => {
    const genres = ['Tâm lý', 'Phiêu lưu', 'Truyện tranh', 'Lãng mạn', 'Giáo dục', 'Khoa học', 'Lịch sử', 'Văn học'];
    const languages = ['Việt', 'Anh', 'Pháp', 'Nhật'];
    const bookNames = [
      'Đắc nhân tâm', 'Nhà giả kim', 'Doremon', 'Bridgerton', 'Hibernate Core',
      'Harry Potter', 'Lord of the Rings', 'Game of Thrones', 'The Great Gatsby',
      'To Kill a Mockingbird', '1984', 'Pride and Prejudice', 'The Catcher in the Rye',
      'The Hobbit', 'Chronicles of Narnia', 'The Alchemist', 'Sapiens', 'Atomic Habits',
      'Thinking Fast and Slow', 'The Lean Startup', 'Good to Great', 'The 7 Habits',
      'Rich Dad Poor Dad', 'The Power of Now', 'The Secret', 'The Four Agreements',
      'The 5 Love Languages', 'The Art of War', 'Sun Tzu', 'The Prince', 'Meditations',
      'The Republic', 'The Odyssey', 'The Iliad', 'Don Quixote', 'Les Misérables',
      'War and Peace', 'Anna Karenina', 'Crime and Punishment', 'The Brothers Karamazov',
      'One Hundred Years of Solitude', 'Love in the Time of Cholera', 'The Old Man and the Sea',
      'For Whom the Bell Tolls', 'The Sun Also Rises', 'A Farewell to Arms', 'The Great Gatsby',
      'Tender Is the Night', 'This Side of Paradise', 'The Beautiful and Damned'
    ];
    const authors = ['Dale Carnegie', 'Paulo Coelho', 'J.K. Rowling', 'J.R.R. Tolkien', 'F. Scott Fitzgerald'];
    const publishers = ['NXB Trẻ', 'NXB Kim Đồng', 'NXB Văn học', 'NXB Hội nhà văn', 'NXB Giáo dục'];
    
    return Array.from({ length: 50 }, (_, i) => {
      const totalQuantity = Math.floor(Math.random() * 10) + 1;
      const borrowedQuantity = Math.floor(Math.random() * totalQuantity);
      const availableQuantity = totalQuantity - borrowedQuantity;
      
      return {
        id: i + 1,
        name: bookNames[i % bookNames.length] + (i > bookNames.length - 1 ? ` ${Math.floor(i / bookNames.length) + 1}` : ''),
        genre: genres[i % genres.length],
        language: languages[i % languages.length],
        available: availableQuantity > 0,
        quantity: totalQuantity,
        totalQuantity: totalQuantity,
        availableQuantity: availableQuantity,
        borrowedQuantity: borrowedQuantity,
        author: authors[i % authors.length],
        publisher: publishers[i % publishers.length],
        savedBy: 'Nguyễn Văn A (Thủ thư)',
        imageUrl: `https://i.pravatar.cc/200?img=${(i % 50) + 1}` // Stable book images
      };
    });
  });

  const handleAddBook = (newBook) => {
    const book = {
      id: books.length + 1,
      ...newBook,
      available: true,
      totalQuantity: newBook.totalQuantity || newBook.quantity || 1,
      availableQuantity: newBook.totalQuantity || newBook.quantity || 1,
      borrowedQuantity: 0,
      savedBy: 'Nguyễn Văn A (Thủ thư)',
      imageUrl: `https://i.pravatar.cc/200?img=${(books.length % 50) + 1}`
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
      <BookTableWithPagination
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
