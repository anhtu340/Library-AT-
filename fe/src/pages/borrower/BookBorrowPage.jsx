import React, { useState } from 'react';
import BorrowBookTable from '../../components/books/BorrowBookTable';
import SearchBar from '../../components/ui/SearchBar';
import BorrowCart from '../../components/ui/BorrowCart';
import UserHeader from '../../components/ui/UserHeader';
import BorrowerSidebar from '../../components/ui/BorrowerSidebar';
import SelectBookQuantityModal from '../../components/modals/SelectBookQuantityModal';

const BookBorrowPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBooks, setSelectedBooks] = useState([]);
  const [showQuantityModal, setShowQuantityModal] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);

  // Sample data - tạo nhiều dữ liệu để test pagination
  const books = Array.from({ length: 50 }, (_, i) => {
    const genres = ['Tâm lí', 'Phiêu lưu', 'Truyện tranh', 'Lãng mạn', 'Giáo dục', 'Khoa học', 'Lịch sử', 'Văn học'];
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
    
    const totalQuantity = Math.floor(Math.random() * 15) + 5; // 5-20 cuốn
    const borrowedQuantity = Math.floor(Math.random() * totalQuantity); // 0 đến totalQuantity
    const availableQuantity = totalQuantity - borrowedQuantity;
    
    return {
      id: i + 1,
      title: bookNames[i % bookNames.length] + (i > bookNames.length - 1 ? ` ${Math.floor(i / bookNames.length) + 1}` : ''),
      name: bookNames[i % bookNames.length] + (i > bookNames.length - 1 ? ` ${Math.floor(i / bookNames.length) + 1}` : ''),
      category: genres[i % genres.length],
      genre: genres[i % genres.length],
      language: languages[i % languages.length],
      available: availableQuantity > 0,
      totalQuantity: totalQuantity,
      availableQuantity: availableQuantity,
      borrowedQuantity: borrowedQuantity,
      imageUrl: `https://picsum.photos/60/80?random=${i + 1}` // Random book cover images
    };
  });

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handleBookSelect = (book) => {
    setSelectedBook(book);
    setShowQuantityModal(true);
  };

  const handleConfirmQuantity = (book, quantity) => {
    const existingBookIndex = selectedBooks.findIndex(item => item.id === book.id);
    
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
    setSelectedBooks(selectedBooks.filter(item => item.id !== bookId));
  };

  const handleConfirmBorrow = (selectedBookIds, ticketData) => {
    console.log('Xác nhận mượn sách:', selectedBookIds, ticketData);
    // Clear selected books after successful borrow
    setSelectedBooks([]);
  };

  const handleViewBorrowSlip = () => {
    console.log('Xem phiếu mượn:', selectedBooks);
  };

  return (
    <div className="h-screen flex bg-gray-100 overflow-hidden">
      {/* Left Sidebar */}
      <BorrowerSidebar />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <UserHeader 
          userName="Bùi Nguyễn Anh Tú"
          userRole="Người dùng"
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
                  <h2 className="text-2xl font-bold text-gray-800">Danh sách</h2>
                  
                  {/* Right side - Search Bar and View Button */}
                  <div className="flex items-center space-x-4">
                  <button 
                      onClick={handleViewBorrowSlip}
                      className="bg-black text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-gray-800 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                      <span className="font-medium">Xem phiếu mượn</span>
                    </button>
                    {/* Search Bar */}
                    <div className="w-80">
                      <SearchBar 
                        onSearch={handleSearch}
                      />
                    </div>
                    
                    {/* View Borrow Slip Button */}
                 
                  </div>
                </div>
              </div>
              
              {/* Book Table */}
              <div className="px-6 pb-6">
                <BorrowBookTable 
                  books={books}
                  searchTerm={searchTerm}
                  selectedBooks={selectedBooks}
                  onBookSelect={handleBookSelect}
                />
              </div>
            </div>
          </div>
          
          {/* Right Sidebar - Borrow Cart */}
          <BorrowCart 
            selectedBooks={selectedBooks}
            onRemoveBook={handleRemoveBook}
            onConfirmBorrow={handleConfirmBorrow}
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
