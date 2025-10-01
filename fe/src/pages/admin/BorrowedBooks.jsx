import React, { useState } from 'react';
import BorrowedBookDetailsModal from '../../components/modals/BorrowedBookDetailsModal';
import OverdueBookDetailsModal from '../../components/modals/OverdueBookDetailsModal';
import BorrowedBooksTable from '../../components/books/BorrowedBooksTable';

const BorrowedBooks = () => {
  const [activeTab, setActiveTab] = useState('borrowed');
  const [searchTerm, setSearchTerm] = useState('');
  const [showBorrowedModal, setShowBorrowedModal] = useState(false);
  const [showOverdueModal, setShowOverdueModal] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);

  // Generate more sample data for pagination testing
  const borrowedBooks = Array.from({ length: 50 }, (_, i) => ({
    id: i + 1,
    ticketId: `00${String(i + 1).padStart(2, '0')}`,
    borrowerId: String(i + 1),
    borrowerName: `Nguyễn Văn ${String.fromCharCode(65 + (i % 26))}`,
    quantity: `${String(Math.floor(Math.random() * 5) + 1).padStart(2, '0')} Cuốn`,
    dueDate: `${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-2025`,
    currentDate: '29/09/2025',
    avatarUrl: `https://i.pravatar.cc/40?img=${(i % 70) + 1}` // Random user avatars
  }));

  // Generate more sample data for overdue books
  const overdueBooks = Array.from({ length: 30 }, (_, i) => ({
    id: i + 1,
    ticketId: `00${String(i + 51).padStart(2, '0')}`,
    borrowerId: String(i + 51),
    borrowerName: `Trần Thị ${String.fromCharCode(65 + (i % 26))}`,
    quantity: `${String(Math.floor(Math.random() * 3) + 1).padStart(2, '0')} Cuốn`,
    dueDate: `${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-2024`,
    currentDate: '29/09/2025',
    avatarUrl: `https://i.pravatar.cc/40?img=${((i + 50) % 70) + 1}` // Random user avatars
  }));

  const handleViewDetails = (ticket) => {
    setSelectedTicket(ticket);
    
    if (activeTab === 'borrowed') {
      setShowBorrowedModal(true);
    } else {
      setShowOverdueModal(true);
    }
  };

  const filteredBorrowedBooks = borrowedBooks.filter(book =>
    book.ticketId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.borrowerId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.quantity.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.dueDate.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredOverdueBooks = overdueBooks.filter(book =>
    book.ticketId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.borrowerId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.quantity.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.dueDate.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6">
      {/* Tab Navigation and Search Bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-6">
          {/* Tab Navigation */}
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
            <button
              onClick={() => setActiveTab('borrowed')}
              className={`px-6 py-3 rounded-md font-medium transition-colors ${
                activeTab === 'borrowed'
                  ? 'bg-black text-white'
                  : 'bg-gray-200 text-black'
              }`}
            >
              Sách đang mượn
            </button>
            <button
              onClick={() => setActiveTab('overdue')}
              className={`px-6 py-3 rounded-md font-medium transition-colors ${
                activeTab === 'overdue'
                  ? 'bg-black text-white'
                  : 'bg-gray-200 text-black'
              }`}
            >
              Sách quá hạn
            </button>
          </div>

          {/* Search Bar */}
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

      {/* Table Content */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        {activeTab === 'borrowed' ? (
          <BorrowedBooksTable 
            books={filteredBorrowedBooks} 
            onViewDetails={handleViewDetails}
            title="Sách đang mượn"
          />
        ) : (
          <BorrowedBooksTable 
            books={filteredOverdueBooks} 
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

      <OverdueBookDetailsModal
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
