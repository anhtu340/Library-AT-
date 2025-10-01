import React, { useState } from 'react';

const SelectBookQuantityModal = ({ isOpen, onClose, onConfirm, book }) => {
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const handleConfirm = async () => {
    if (quantity < 1 || quantity > book.totalQuantity) return;
    
    setIsLoading(true);
    try {
      await onConfirm(book, quantity);
      onClose();
    } catch (error) {
      console.error('Error selecting book:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setQuantity(1);
    onClose();
  };

  if (!isOpen || !book) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Chọn số lượng mượn</h2>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Book Info */}
          <div className="mb-6">
            <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
              <img
                src={book.imageUrl || 'https://via.placeholder.com/60x80?text=No+Image'}
                alt={book.name}
                className="w-16 h-20 object-cover rounded border border-gray-200"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/60x80?text=No+Image';
                }}
              />
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900">{book.name}</h3>
                <p className="text-sm text-gray-600">{book.genre}</p>
                <p className="text-sm text-gray-600">{book.language}</p>
                <p className="text-sm font-medium text-gray-800">
                  Tổng số sách: {book.totalQuantity} cuốn
                </p>
              </div>
            </div>
          </div>

          {/* Quantity Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Số lượng muốn mượn
            </label>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
                className="w-10 h-10 rounded-full bg-gray-200 text-gray-600 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                </svg>
              </button>
              
              <div className="flex-1">
                <input
                  type="number"
                  min="1"
                  max={book.totalQuantity}
                  value={quantity}
                  onChange={(e) => {
                    const value = parseInt(e.target.value) || 1;
                    setQuantity(Math.max(1, Math.min(book.totalQuantity, value)));
                  }}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-center text-lg font-semibold focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <button
                onClick={() => setQuantity(Math.min(book.totalQuantity, quantity + 1))}
                disabled={quantity >= book.totalQuantity}
                className="w-10 h-10 rounded-full bg-gray-200 text-gray-600 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </button>
            </div>
            
            <p className="text-xs text-gray-500 mt-2 text-center">
              Tối đa {book.totalQuantity} cuốn
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <button
              onClick={handleClose}
              className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
              disabled={isLoading}
            >
              Hủy
            </button>
            <button
              onClick={handleConfirm}
              disabled={quantity < 1 || quantity > book.totalQuantity || isLoading}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Đang thêm...' : 'Thêm vào giỏ'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelectBookQuantityModal;
