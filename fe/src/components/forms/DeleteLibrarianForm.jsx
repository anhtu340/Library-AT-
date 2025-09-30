import React, { useState } from 'react';

const DeleteLibrarianForm = ({ onClose }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    id: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Deleting librarian:', formData);
    // Xử lý xóa thủ thư
    onClose();
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Họ và tên */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Họ và tên
        </label>
        <input
          type="text"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
          placeholder="Nhập họ và tên"
          required
        />
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Email
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
          placeholder="Nhập email"
          required
        />
      </div>

      {/* Mã số */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Mã số
        </label>
        <input
          type="text"
          name="id"
          value={formData.id}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
          placeholder="Nhập mã số"
          required
        />
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-6 pt-6">
        <button
          type="button"
          onClick={onClose}
          className="flex-1 px-6 py-4 bg-gray-200 text-black rounded-lg font-medium hover:bg-gray-300 transition-colors"
        >
          Hủy
        </button>
        <button
          type="submit"
          className="flex-1 px-6 py-4 bg-black text-white rounded-lg font-medium hover:bg-gray-800 transition-colors"
        >
          Xóa
        </button>
      </div>
    </form>
  );
};

export default DeleteLibrarianForm;
