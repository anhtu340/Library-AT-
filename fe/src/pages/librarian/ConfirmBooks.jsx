import React, { useState } from 'react';
import BorrowSuccessModal from '../../components/modals/BorrowSuccessModal';
import ReturnSuccessModal from '../../components/modals/ReturnSuccessModal';
import Pagination from '../../components/ui/Pagination';

const ConfirmBooks = () => {
  const [activeTab, setActiveTab] = useState('return');
  const [searchTerm, setSearchTerm] = useState('');
  const [showBorrowSuccessModal, setShowBorrowSuccessModal] = useState(false);
  const [showReturnSuccessModal, setShowReturnSuccessModal] = useState(false);
  const [successData, setSuccessData] = useState(null);
  
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  // Dữ liệu mẫu cho xác nhận mượn sách
  const borrowBooks = [
    { id: 1, ticketId: '001', userId: '001', quantity: '02 Cuốn', borrowDate: '27-09-2025', currentDate: '29-09-2025' },
    { id: 2, ticketId: '001', userId: '001', quantity: '02 Cuốn', borrowDate: '27-09-2025', currentDate: '29-09-2025' },
    { id: 3, ticketId: '001', userId: '001', quantity: '02 Cuốn', borrowDate: '27-09-2025', currentDate: '29-09-2025' },
    { id: 4, ticketId: '001', userId: '001', quantity: '02 Cuốn', borrowDate: '27-09-2025', currentDate: '29-09-2025' },
    { id: 5, ticketId: '001', userId: '001', quantity: '02 Cuốn', borrowDate: '27-09-2025', currentDate: '29-09-2025' },
    { id: 6, ticketId: '001', userId: '001', quantity: '02 Cuốn', borrowDate: '27-09-2025', currentDate: '29-09-2025' },
    { id: 7, ticketId: '001', userId: '001', quantity: '02 Cuốn', borrowDate: '27-09-2025', currentDate: '29-09-2025' },
    { id: 8, ticketId: '001', userId: '001', quantity: '02 Cuốn', borrowDate: '27-09-2025', currentDate: '29-09-2025' },
    { id: 9, ticketId: '001', userId: '001', quantity: '02 Cuốn', borrowDate: '27-09-2025', currentDate: '29-09-2025' },
    { id: 10, ticketId: '001', userId: '001', quantity: '02 Cuốn', borrowDate: '27-09-2025', currentDate: '29-09-2025' },
    { id: 11, ticketId: '001', userId: '001', quantity: '02 Cuốn', borrowDate: '27-09-2025', currentDate: '29-09-2025' },
    { id: 12, ticketId: '001', userId: '001', quantity: '02 Cuốn', borrowDate: '27-09-2025', currentDate: '29-09-2025' },
  ];

  // Dữ liệu mẫu cho xác nhận trả sách
  const returnBooks = [
    { id: 1, ticketId: '001', userId: '001', quantity: '02 Cuốn', returnDate: '27-09-2025', currentDate: '29-09-2025' },
    { id: 2, ticketId: '001', userId: '001', quantity: '02 Cuốn', returnDate: '27-09-2025', currentDate: '29-09-2025' },
    { id: 3, ticketId: '001', userId: '001', quantity: '02 Cuốn', returnDate: '27-09-2025', currentDate: '29-09-2025' },
    { id: 4, ticketId: '001', userId: '001', quantity: '02 Cuốn', returnDate: '27-09-2025', currentDate: '29-09-2025' },
    { id: 5, ticketId: '001', userId: '001', quantity: '02 Cuốn', returnDate: '27-09-2025', currentDate: '29-09-2025' },
    { id: 6, ticketId: '001', userId: '001', quantity: '02 Cuốn', returnDate: '27-09-2025', currentDate: '29-09-2025' },
    { id: 7, ticketId: '001', userId: '001', quantity: '02 Cuốn', returnDate: '27-09-2025', currentDate: '29-09-2025' },
    { id: 8, ticketId: '001', userId: '001', quantity: '02 Cuốn', returnDate: '27-09-2025', currentDate: '29-09-2025' },
    { id: 9, ticketId: '001', userId: '001', quantity: '02 Cuốn', returnDate: '27-09-2025', currentDate: '29-09-2025' },
    { id: 10, ticketId: '001', userId: '001', quantity: '02 Cuốn', returnDate: '27-09-2025', currentDate: '29-09-2025' },
    { id: 11, ticketId: '001', userId: '001', quantity: '02 Cuốn', returnDate: '27-09-2025', currentDate: '29-09-2025' },
    { id: 12, ticketId: '001', userId: '001', quantity: '02 Cuốn', returnDate: '27-09-2025', currentDate: '29-09-2025' },
  ];

  const handleConfirm = (bookId) => {
    console.log('Confirm action for book:', bookId);
    
    // Tạo dữ liệu thành công mẫu
    const successData = {
      ticketIds: '1,3,4,5',
      total: '04 phiếu',
      returnDate: '30-12-2025'
    };
    
    setSuccessData(successData);
    
    // Hiển thị modal thành công tương ứng
    if (activeTab === 'borrow') {
      setShowBorrowSuccessModal(true);
    } else {
      setShowReturnSuccessModal(true);
    }
  };

  // Filter data based on search term
  const filteredBorrowBooks = borrowBooks.filter(book =>
    book.ticketId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.userId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.quantity.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.borrowDate.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredReturnBooks = returnBooks.filter(book =>
    book.ticketId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.userId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.quantity.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.returnDate.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Get current data based on active tab
  const currentData = activeTab === 'borrow' ? filteredBorrowBooks : filteredReturnBooks;
  
  // Calculate pagination
  const totalPages = Math.ceil(currentData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentPageData = currentData.slice(startIndex, endIndex);

  // Reset to first page when search term changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, activeTab]);

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-black mb-6">
          {activeTab === 'borrow' ? 'Xác nhận mượn sách' : 'Xác nhận trả sách'}
        </h1>
        
        {/* Tab Navigation and Search Bar */}
        <div className="flex items-center justify-between mb-6">
          {/* Tab Navigation */}
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
            <button
              onClick={() => setActiveTab('borrow')}
              className={`px-6 py-3 rounded-md font-medium transition-colors ${
                activeTab === 'borrow'
                  ? 'bg-black text-white'
                  : 'bg-gray-200 text-black'
              }`}
            >
              Xác nhận mượn sách
            </button>
            <button
              onClick={() => setActiveTab('return')}
              className={`px-6 py-3 rounded-md font-medium transition-colors ${
                activeTab === 'return'
                  ? 'bg-black text-white'
                  : 'bg-gray-200 text-black'
              }`}
            >
              Xác nhận trả sách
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
        {activeTab === 'borrow' ? (
          <BorrowConfirmTable 
            books={currentPageData} 
            onConfirm={handleConfirm}
          />
        ) : (
          <ReturnConfirmTable 
            books={currentPageData} 
            onConfirm={handleConfirm}
          />
        )}
        
        {/* Pagination */}
        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            totalItems={currentData.length}
            itemsPerPage={itemsPerPage}
          />
        )}
      </div>

      {/* Success Modals */}
      <BorrowSuccessModal
        isOpen={showBorrowSuccessModal}
        onClose={() => {
          setShowBorrowSuccessModal(false);
          setSuccessData(null);
        }}
        ticketData={successData}
      />

      <ReturnSuccessModal
        isOpen={showReturnSuccessModal}
        onClose={() => {
          setShowReturnSuccessModal(false);
          setSuccessData(null);
        }}
        ticketData={successData}
      />
    </div>
  );
};

// Component cho bảng xác nhận mượn sách
const BorrowConfirmTable = ({ books, onConfirm }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              ID phiếu
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              ID người dùng
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Số lượng
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Ngày mượn sách
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Ngày mượn sách
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Xác nhận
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
                {book.userId}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {book.quantity}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {book.borrowDate}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {book.currentDate}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <button
                  onClick={() => onConfirm(book.id)}
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                  title="Xác nhận"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {books.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          Không có yêu cầu mượn sách nào
        </div>
      )}
    </div>
  );
};

// Component cho bảng xác nhận trả sách
const ReturnConfirmTable = ({ books, onConfirm }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              ID phiếu
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              ID người dùng
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Số lượng
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Ngày trả sách
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Ngày mượn sách
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Xác nhận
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
                {book.userId}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {book.quantity}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {book.returnDate}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {book.currentDate}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <button
                  onClick={() => onConfirm(book.id)}
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                  title="Xác nhận"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {books.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          Không có yêu cầu trả sách nào
        </div>
      )}
    </div>
  );
};

export default ConfirmBooks;
