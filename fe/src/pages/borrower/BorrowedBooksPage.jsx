import React, { useState } from 'react';
import BorrowerSidebar from '../../components/ui/BorrowerSidebar';
import UserHeader from '../../components/ui/UserHeader';
import UserBorrowedBooksTable from '../../components/books/UserBorrowedBooksTable';
import ReturnBookModal from '../../components/modals/ReturnBookModal';
import BorrowedBookDetailsModal from '../../components/modals/BorrowedBookDetailsModal';

const BorrowedBooksPage = () => {
  const [activeTab, setActiveTab] = useState('borrowed');
  const [searchTerm, setSearchTerm] = useState('');
  const [showReturnModal, setShowReturnModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);

  // Generate sample data for borrowed books
  const borrowedBooks = Array.from({ length: 50 }, (_, i) => ({
    id: i + 1,
    ticketId: `00${String(i + 1).padStart(2, '0')}`,
    borrowerId: String(i + 1),
    borrowerName: `Nguyễn Văn ${String.fromCharCode(65 + (i % 26))}`,
    quantity: `${String(Math.floor(Math.random() * 5) + 1).padStart(2, '0')} Cuốn`,
    dueDate: `${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-2025`,
    currentDate: '25-09-2025',
    avatarUrl: `https://i.pravatar.cc/40?img=${(i % 70) + 1}`,
    status: 'borrowed' // borrowed, returned
  }));

  // Generate sample data for returned books
  const returnedBooks = Array.from({ length: 30 }, (_, i) => ({
    id: i + 1,
    ticketId: `00${String(i + 51).padStart(2, '0')}`,
    borrowerId: String(i + 51),
    borrowerName: `Trần Thị ${String.fromCharCode(65 + (i % 26))}`,
    quantity: `${String(Math.floor(Math.random() * 3) + 1).padStart(2, '0')} Cuốn`,
    dueDate: `${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-2024`,
    currentDate: '25-09-2025',
    returnDate: `${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-2024`,
    avatarUrl: `https://i.pravatar.cc/40?img=${((i + 50) % 70) + 1}`,
    status: 'returned'
  }));

  const handleViewReturnSlip = () => {
    setShowReturnModal(true);
  };

  const handleViewDetails = (ticket) => {
    setSelectedTicket(ticket);
    setShowDetailsModal(true);
  };

  const handleReturnBook = (ticket) => {
    setSelectedTicket(ticket);
    setShowReturnModal(true);
  };

  const handleConfirmReturn = () => {
    // Logic to handle book return
    console.log('Returning book:', selectedTicket);
    setShowReturnModal(false);
    setSelectedTicket(null);
  };

  const filteredBorrowedBooks = borrowedBooks.filter(book =>
    book.ticketId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.borrowerName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredReturnedBooks = returnedBooks.filter(book =>
    book.ticketId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.borrowerName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-screen flex bg-gray-100 overflow-hidden">
      {/* Sidebar */}
      <BorrowerSidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <UserHeader />

        {/* Content */}
        <div className="flex-1 bg-gray-100 p-6 overflow-y-auto">
          <div className="bg-white rounded-lg shadow-sm">
            {/* Page Header */}
            <div className="px-6 py-4 border-b border-gray-200">
              <h1 className="text-2xl font-bold text-gray-900">Danh sách sách đã mượn</h1>
            </div>

            {/* Tabs and Action Bar */}
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex justify-between items-center">
                {/* Tabs - Left side */}
                <div className="flex space-x-1">
                  <button
                    onClick={() => setActiveTab('borrowed')}
                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                      activeTab === 'borrowed'
                        ? 'bg-black text-white'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    Sách đang mượn
                  </button>
                  <button
                    onClick={() => setActiveTab('returned')}
                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                      activeTab === 'returned'
                        ? 'bg-black text-white'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    Sách đã trả
                  </button>
                </div>

                {/* Action buttons - Right side */}
                <div className="flex items-center space-x-4">
                  <button
                    onClick={handleViewReturnSlip}
                    className="bg-black text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-gray-800 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    <span>Xem phiếu trả</span>
                  </button>

                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                    <input
                      type="text"
                      placeholder="Tìm theo ID hoặc tên sách, thể loại, tác giả"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-80 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="p-6">
              {activeTab === 'borrowed' ? (
                <UserBorrowedBooksTable
                  books={filteredBorrowedBooks}
                  onViewDetails={handleViewDetails}
                  onReturnBook={handleReturnBook}
                  title="Sách đang mượn"
                />
              ) : (
                <UserBorrowedBooksTable
                  books={filteredReturnedBooks}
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

      {/* Modals */}
      <ReturnBookModal
        isOpen={showReturnModal}
        onClose={() => {
          setShowReturnModal(false);
          setSelectedTicket(null);
        }}
        onConfirm={handleConfirmReturn}
        ticketData={selectedTicket}
      />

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
