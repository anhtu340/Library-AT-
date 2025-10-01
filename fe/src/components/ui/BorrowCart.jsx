import React, { useState } from 'react';
import BorrowConfirmModal from '../modals/BorrowConfirmModal';
import BorrowSuccessModal from '../modals/BorrowSuccessModal';

const BorrowCart = ({ selectedBooks, onRemoveBook, onConfirmBorrow }) => {
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successData, setSuccessData] = useState(null);

  const handleCartClick = () => {
    if (selectedBooks.length > 0) {
      setShowConfirmModal(true);
    }
  };

  const handleConfirm = () => {
    // Calculate total quantity
    const totalQuantity = selectedBooks.reduce((sum, book) => sum + (book.quantity || 1), 0);
    
    // Generate ticket data
    const ticketData = {
      ticketId: '123ni',
      total: `${String(totalQuantity).padStart(2, '0')} Cuốn`,
      returnDate: '30-12-2025'
    };
    
    setSuccessData(ticketData);
    setShowConfirmModal(false);
    setShowSuccessModal(true);
    
    // Call parent callback if provided
    if (onConfirmBorrow) {
      onConfirmBorrow(selectedBooks, ticketData);
    }
  };

  const handleSuccessClose = () => {
    setShowSuccessModal(false);
    setSuccessData(null);
  };

  return (
    <>
      <div 
        className="w-16 bg-gray-800 flex flex-col items-center justify-center relative cursor-pointer hover:bg-gray-700 transition-colors"
        onClick={handleCartClick}
      >
        {/* Vertical Text - Each letter on separate line */}
        <div className="text-white font-bold text-lg tracking-wider flex flex-col items-center space-y-1">
          <div>M</div>
          <div>Ư</div>
          <div>Ợ</div>
          <div>N</div>
          <div>S</div>
          <div>Á</div>
          <div>C</div>
          <div>H</div>
        </div>
        
        {/* Book Count Badge */}
        {selectedBooks.length > 0 && (
          <div className="absolute top-4 right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
            {selectedBooks.length}
          </div>
        )}
      </div>

      {/* Confirm Modal */}
      <BorrowConfirmModal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        onConfirm={handleConfirm}
        onRemoveBook={onRemoveBook}
        selectedBooks={selectedBooks}
        ticketId="123ni"
        returnDate="30-12-2025"
      />

      {/* Success Modal */}
      <BorrowSuccessModal
        isOpen={showSuccessModal}
        onClose={handleSuccessClose}
        ticketData={successData}
      />
    </>
  );
};

export default BorrowCart;
