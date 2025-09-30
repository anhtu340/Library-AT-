import React, { useState } from 'react';
import BorrowedBookDetailsModal from '../../components/modals/BorrowedBookDetailsModal';
import OverdueBookDetailsModal from '../../components/modals/OverdueBookDetailsModal';

const BorrowedBooks = () => {
  const [activeTab, setActiveTab] = useState('borrowed');
  const [searchTerm, setSearchTerm] = useState('');
  const [showBorrowedModal, setShowBorrowedModal] = useState(false);
  const [showOverdueModal, setShowOverdueModal] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);

  // Dữ liệu mẫu cho sách đang mượn
  const borrowedBooks = [
    { id: 1, ticketId: '001', borrowerId: '1', quantity: '02 Cuốn', dueDate: '13-03-2025', currentDate: '29/09/2025' },
    { id: 2, ticketId: '001', borrowerId: '1', quantity: '02 Cuốn', dueDate: '13-03-2025', currentDate: '29/09/2025' },
    { id: 3, ticketId: '001', borrowerId: '1', quantity: '02 Cuốn', dueDate: '13-03-2025', currentDate: '29/09/2025' },
    { id: 4, ticketId: '001', borrowerId: '1', quantity: '02 Cuốn', dueDate: '13-03-2025', currentDate: '29/09/2025' },
    { id: 5, ticketId: '001', borrowerId: '1', quantity: '02 Cuốn', dueDate: '13-03-2025', currentDate: '29/09/2025' },
    { id: 6, ticketId: '001', borrowerId: '1', quantity: '02 Cuốn', dueDate: '13-03-2025', currentDate: '29/09/2025' },
    { id: 7, ticketId: '001', borrowerId: '1', quantity: '02 Cuốn', dueDate: '13-03-2025', currentDate: '29/09/2025' },
    { id: 8, ticketId: '001', borrowerId: '1', quantity: '02 Cuốn', dueDate: '13-03-2025', currentDate: '29/09/2025' },
    { id: 9, ticketId: '001', borrowerId: '1', quantity: '02 Cuốn', dueDate: '13-03-2025', currentDate: '29/09/2025' },
    { id: 10, ticketId: '001', borrowerId: '1', quantity: '02 Cuốn', dueDate: '13-03-2025', currentDate: '29/09/2025' },
    { id: 11, ticketId: '001', borrowerId: '1', quantity: '02 Cuốn', dueDate: '13-03-2025', currentDate: '29/09/2025' },
    { id: 12, ticketId: '001', borrowerId: '1', quantity: '02 Cuốn', dueDate: '13-03-2025', currentDate: '29/09/2025' },
  ];

  // Dữ liệu mẫu cho sách quá hạn
  const overdueBooks = [
    { id: 1, ticketId: '002', borrowerId: '2', quantity: '01 Cuốn', dueDate: '15-03-2025', currentDate: '29/09/2025' },
    { id: 2, ticketId: '002', borrowerId: '2', quantity: '01 Cuốn', dueDate: '15-03-2025', currentDate: '29/09/2025' },
    { id: 3, ticketId: '002', borrowerId: '2', quantity: '01 Cuốn', dueDate: '15-03-2025', currentDate: '29/09/2025' },
    { id: 4, ticketId: '002', borrowerId: '2', quantity: '01 Cuốn', dueDate: '15-03-2025', currentDate: '29/09/2025' },
    { id: 5, ticketId: '002', borrowerId: '2', quantity: '01 Cuốn', dueDate: '15-03-2025', currentDate: '29/09/2025' },
    { id: 6, ticketId: '002', borrowerId: '2', quantity: '01 Cuốn', dueDate: '15-03-2025', currentDate: '29/09/2025' },
    { id: 7, ticketId: '002', borrowerId: '2', quantity: '01 Cuốn', dueDate: '15-03-2025', currentDate: '29/09/2025' },
    { id: 8, ticketId: '002', borrowerId: '2', quantity: '01 Cuốn', dueDate: '15-03-2025', currentDate: '29/09/2025' },
    { id: 9, ticketId: '002', borrowerId: '2', quantity: '01 Cuốn', dueDate: '15-03-2025', currentDate: '29/09/2025' },
    { id: 10, ticketId: '002', borrowerId: '2', quantity: '01 Cuốn', dueDate: '15-03-2025', currentDate: '29/09/2025' },
    { id: 11, ticketId: '002', borrowerId: '2', quantity: '01 Cuốn', dueDate: '15-03-2025', currentDate: '29/09/2025' },
    { id: 12, ticketId: '002', borrowerId: '2', quantity: '01 Cuốn', dueDate: '15-03-2025', currentDate: '29/09/2025' },
  ];

  const handleViewDetails = (bookId) => {
    const ticket = activeTab === 'borrowed' 
      ? borrowedBooks.find(book => book.id === bookId)
      : overdueBooks.find(book => book.id === bookId);
    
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
          />
        ) : (
          <OverdueBooksTable 
            books={filteredOverdueBooks} 
            onViewDetails={handleViewDetails}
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

// Component cho bảng sách đang mượn
const BorrowedBooksTable = ({ books, onViewDetails }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              ID phiếu
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              ID người mượn
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Số lượng
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Hạn trả sách
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Ngày hiện tại
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Xem chi tiết
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {books.map((book) => (
            <tr key={book.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {book.ticketId}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {book.borrowerId}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {book.quantity}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {book.dueDate}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {book.currentDate}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <button
                  onClick={() => onViewDetails(book.id)}
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                  title="Xem chi tiết"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2zM3 16a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2z"/>
                  </svg>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {books.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          Không có sách đang mượn nào
        </div>
      )}
    </div>
  );
};

// Component cho bảng sách quá hạn
const OverdueBooksTable = ({ books, onViewDetails }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              ID phiếu
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              ID người mượn
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Số lượng
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Hạn trả sách
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Ngày hiện tại
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Xem chi tiết
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {books.map((book) => (
            <tr key={book.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {book.ticketId}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {book.borrowerId}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {book.quantity}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {book.dueDate}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {book.currentDate}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <button
                  onClick={() => onViewDetails(book.id)}
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                  title="Xem chi tiết"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2zM3 16a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2z"/>
                  </svg>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {books.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          Không có sách quá hạn nào
        </div>
      )}
    </div>
  );
};

export default BorrowedBooks;
