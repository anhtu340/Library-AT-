import React, { useState, useEffect } from "react";
import { Upload } from "antd";
import { InboxOutlined } from "@ant-design/icons";

const { Dragger } = Upload;

const UpdateBookModal = ({ isOpen, onClose, onSubmit, bookData }) => {
  const [formData, setFormData] = useState({
    name: "",
    language: "",
    genre: "",
    authorName: "",
    yop: null,
    totalQuantity: "",
  });

  const [fileList, setFileList] = useState([]);
  const [errors, setErrors] = useState({});

  const normalizeDateToYMD = (dateStr) => {
    if (!dateStr) return "";

    // Nếu đã là yyyy-MM-dd thì dùng luôn
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
      return dateStr;
    }

    // Nếu là dd/MM/yyyy
    if (/^\d{2}\/\d{2}\/\d{4}$/.test(dateStr)) {
      const [day, month, year] = dateStr.split("/");
      return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
    }

    return "";
  };


  useEffect(() => {
    if (bookData && isOpen) {
      setFormData({
        name: bookData.name || "",
        language: bookData.language || "",
        genre: bookData.genre || bookData.category || "",
        totalQuantity: bookData.totalQuantity || bookData.quantity || "",
        authorName: bookData.authorName || "",
        yop: normalizeDateToYMD(bookData.yop),
      });
      setFileList([]);
    }
  }, [bookData, isOpen]);


  console.log(">>>> Book data: ", bookData)

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };




  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Tên sách là bắt buộc";
    }

    if (!formData.authorName.trim()) {
      newErrors.name = "Tên tác giả là bắt buộc";
    }

    if (!formData.language.trim()) {
      newErrors.language = "Ngôn ngữ là bắt buộc";
    }

    if (!formData.genre.trim()) {
      newErrors.genre = "Thể loại là bắt buộc";
    }

    if (!formData.totalQuantity.trim()) {
      newErrors.totalQuantity = "Tổng số lượng là bắt buộc";
    } else if (
      isNaN(formData.totalQuantity) ||
      parseInt(formData.totalQuantity) <= 0
    ) {
      newErrors.totalQuantity = "Tổng số lượng phải là số dương";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFileChange = (info) => {
    let newFileList = [...info.fileList];
    // Chỉ giữ lại file cuối cùng
    newFileList = newFileList.slice(-1);
    setFileList(newFileList);
  };

  const beforeUpload = () => {
    // Ngăn chặn upload tự động
    return false;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const file = fileList.length > 0 ? fileList[0].originFileObj : null;
    console.log(">>> bookData: ", bookData);
    console.log(">>> formData: ", formData);
    onSubmit({ ...bookData, ...formData, file: file });
    setErrors({});
    if (validateForm()) {
    }
  };

  const convertToInputDate = (dateStr) => {
    if (!dateStr) return "";

    const [day, month, year] = dateStr.split("/");

    // đảm bảo luôn đúng thứ tự
    console.log(">>> final yop: ", `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`)
    return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  };



  const handleClose = () => {
    setFormData({ name: "", language: "", genre: "", totalQuantity: "" });
    setFileList([]);
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 bg-gray-200 rounded-t-lg">
          <h2 className="text-lg font-semibold text-gray-800">Cập nhật sách</h2>
          <button
            onClick={handleClose}
            className="p-1 text-gray-600 hover:text-gray-800 hover:bg-gray-300 rounded transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Tên sách */}
            <div>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Tên"
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent ${errors.name ? "border-red-500" : "border-gray-300"
                  }`}
              />
              {errors.name && (
                <p className="text-red-500 text-xs mt-1">{errors.name}</p>
              )}
            </div>

            {/* Ngôn ngữ */}
            <div>
              <input
                type="text"
                name="language"
                value={formData.language}
                onChange={handleChange}
                placeholder="Ngôn ngữ"
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent ${errors.language ? "border-red-500" : "border-gray-300"
                  }`}
              />
              {errors.language && (
                <p className="text-red-500 text-xs mt-1">{errors.language}</p>
              )}
            </div>


            {/* Tác giả và ngày xuất bản */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <input
                  type="text"
                  name="authorName"
                  value={formData.authorName}
                  onChange={handleChange}
                  placeholder="Tác giả"
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent ${errors.authorName ? "border-red-500" : "border-gray-300"
                    }`}
                />
                {errors.authorName && (
                  <p className="text-red-500 text-xs mt-1">{errors.authorName}</p>
                )}
              </div>
              <input
                type="date"
                name="yop"
                value={formData.yop}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent ${errors.yop ? "border-red-500" : "border-gray-300"
                  }`}
              />


            </div>

            {/* Thể loại và Số lượng */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <input
                  type="text"
                  name="genre"
                  value={formData.genre}
                  onChange={handleChange}
                  placeholder="Thể loại"
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent ${errors.genre ? "border-red-500" : "border-gray-300"
                    }`}
                />
                {errors.genre && (
                  <p className="text-red-500 text-xs mt-1">{errors.genre}</p>
                )}
              </div>
              <div>
                <input
                  type="number"
                  name="totalQuantity"
                  value={formData.totalQuantity}
                  onChange={handleChange}
                  placeholder="Tổng số lượng"
                  min="1"
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent ${errors.totalQuantity ? "border-red-500" : "border-gray-300"
                    }`}
                />
                {errors.totalQuantity && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.totalQuantity}
                  </p>
                )}
              </div>
            </div>

            {/* Upload File */}
            <div>
              <Dragger
                fileList={fileList}
                onChange={handleFileChange}
                beforeUpload={beforeUpload}
                accept="image/*"
                maxCount={1}
                className="w-full"
              >
                <p className="ant-upload-drag-icon">
                  <InboxOutlined />
                </p>
                <p className="ant-upload-text">
                  Click hoặc kéo thả file vào đây để upload
                </p>
                <p className="ant-upload-hint">
                  Hỗ trợ upload một file ảnh duy nhất
                </p>
              </Dragger>
            </div>

            {/* Buttons */}
            <div className="flex space-x-3 pt-4">
              <button
                type="button"
                onClick={handleClose}
                className="flex-1 px-6 py-2 bg-gray-200 text-gray-800 rounded-lg font-medium hover:bg-gray-300 transition-colors"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="flex-1 px-6 py-2 bg-black text-white rounded-lg font-medium hover:bg-gray-800 transition-colors"
              >
                Cập nhật
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UpdateBookModal;
