import React, { useState } from 'react';

const AddBookForm = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    genre: '',
    language: '',
    author: '',
    isbn: '',
    publisher: '',
    publishYear: '',
    description: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Tên sách là bắt buộc';
    }
    
    if (!formData.genre.trim()) {
      newErrors.genre = 'Thể loại là bắt buộc';
    }
    
    if (!formData.language.trim()) {
      newErrors.language = 'Ngôn ngữ là bắt buộc';
    }
    
    if (!formData.author.trim()) {
      newErrors.author = 'Tác giả là bắt buộc';
    }
    
    if (!formData.isbn.trim()) {
      newErrors.isbn = 'ISBN là bắt buộc';
    }
    
    if (!formData.publisher.trim()) {
      newErrors.publisher = 'Nhà xuất bản là bắt buộc';
    }
    
    if (!formData.publishYear.trim()) {
      newErrors.publishYear = 'Năm xuất bản là bắt buộc';
    } else if (isNaN(formData.publishYear) || formData.publishYear < 1000 || formData.publishYear > new Date().getFullYear()) {
      newErrors.publishYear = 'Năm xuất bản không hợp lệ';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Tên sách */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Tên sách *
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-black focus:border-transparent ${
              errors.name ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Nhập tên sách"
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
        </div>

        {/* Tác giả */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Tác giả *
          </label>
          <input
            type="text"
            name="author"
            value={formData.author}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-black focus:border-transparent ${
              errors.author ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Nhập tên tác giả"
          />
          {errors.author && <p className="text-red-500 text-xs mt-1">{errors.author}</p>}
        </div>

        {/* ISBN */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            ISBN *
          </label>
          <input
            type="text"
            name="isbn"
            value={formData.isbn}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-black focus:border-transparent ${
              errors.isbn ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Nhập ISBN"
          />
          {errors.isbn && <p className="text-red-500 text-xs mt-1">{errors.isbn}</p>}
        </div>

        {/* Thể loại */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Thể loại *
          </label>
          <select
            name="genre"
            value={formData.genre}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-black focus:border-transparent ${
              errors.genre ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            <option value="">Chọn thể loại</option>
            <option value="Tâm lý">Tâm lý</option>
            <option value="Khoa học">Khoa học</option>
            <option value="Lịch sử">Lịch sử</option>
            <option value="Văn học">Văn học</option>
            <option value="Kinh tế">Kinh tế</option>
            <option value="Công nghệ">Công nghệ</option>
            <option value="Giáo dục">Giáo dục</option>
            <option value="Khác">Khác</option>
          </select>
          {errors.genre && <p className="text-red-500 text-xs mt-1">{errors.genre}</p>}
        </div>

        {/* Ngôn ngữ */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Ngôn ngữ *
          </label>
          <select
            name="language"
            value={formData.language}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-black focus:border-transparent ${
              errors.language ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            <option value="">Chọn ngôn ngữ</option>
            <option value="Việt">Tiếng Việt</option>
            <option value="Anh">Tiếng Anh</option>
            <option value="Trung">Tiếng Trung</option>
            <option value="Nhật">Tiếng Nhật</option>
            <option value="Hàn">Tiếng Hàn</option>
            <option value="Pháp">Tiếng Pháp</option>
            <option value="Đức">Tiếng Đức</option>
            <option value="Khác">Khác</option>
          </select>
          {errors.language && <p className="text-red-500 text-xs mt-1">{errors.language}</p>}
        </div>

        {/* Nhà xuất bản */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nhà xuất bản *
          </label>
          <input
            type="text"
            name="publisher"
            value={formData.publisher}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-black focus:border-transparent ${
              errors.publisher ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Nhập tên nhà xuất bản"
          />
          {errors.publisher && <p className="text-red-500 text-xs mt-1">{errors.publisher}</p>}
        </div>

        {/* Năm xuất bản */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Năm xuất bản *
          </label>
          <input
            type="number"
            name="publishYear"
            value={formData.publishYear}
            onChange={handleChange}
            min="1000"
            max={new Date().getFullYear()}
            className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-black focus:border-transparent ${
              errors.publishYear ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Nhập năm xuất bản"
          />
          {errors.publishYear && <p className="text-red-500 text-xs mt-1">{errors.publishYear}</p>}
        </div>

        {/* Mô tả */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Mô tả
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
            placeholder="Nhập mô tả về sách"
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
        >
          Hủy
        </button>
        <button
          type="submit"
          className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
        >
          Thêm sách
        </button>
      </div>
    </form>
  );
};

export default AddBookForm;
