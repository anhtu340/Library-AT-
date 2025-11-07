import React, { useEffect, useState } from "react";
import { Upload } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import Modal from "../ui/Modal";

const initialState = {
  id: "",
  firstName: "",
  lastName: "",
  phoneNumber: "",
  email: "",
  roleCode: "",
};

const ProfileModal = ({
  isOpen,
  onClose,
  user,
  onSubmit,
  loading = false,
}) => {
  const [formState, setFormState] = useState(initialState);
  const [avatarPreview, setAvatarPreview] = useState("");
  const [fileList, setFileList] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);

  const getRoleName = (roleCode) => {
    const roleMap = {
      ADMIN: "Quản trị viên",
      LIBRARIAN: "Thủ thư",
      USER: "Người dùng",
    };
    return roleMap[roleCode] || roleCode || "";
  };

  useEffect(() => {
    if (isOpen && user) {
      // Parse fullName thành lastName và firstName nếu cần
      let firstName = user.firstName ?? "";
      let lastName = user.lastName ?? "";
      
      if (!firstName && !lastName && user.fullName) {
        const fullNameParts = user.fullName.trim().split(/\s+/);
        if (fullNameParts.length > 0) {
          // Phần đầu là họ, phần còn lại là tên
          lastName = fullNameParts[0] ?? "";
          firstName = fullNameParts.slice(1).join(" ") ?? "";
        }
      }
      
      setFormState({
        id: user.id ?? "",
        firstName: firstName,
        lastName: lastName,
        phoneNumber: user.phoneNumber ?? "",
        email: user.email ?? "",
        roleCode: user.roleCode ?? "",
      });
      setAvatarPreview(user.avtUrl || user.avatarUrl || "");
      setSelectedFile(null);
      setFileList([]);
    }
    if (!isOpen) {
      setSelectedFile(null);
      setFileList([]);
    }
  }, [isOpen, user]);

  useEffect(() => {
    return () => {
      if (avatarPreview && avatarPreview.startsWith("blob:")) {
        URL.revokeObjectURL(avatarPreview);
      }
    };
  }, [avatarPreview]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (info) => {
    let newFileList = [...info.fileList];
    // Chỉ giữ lại file cuối cùng
    newFileList = newFileList.slice(-1);
    setFileList(newFileList);

    const file = newFileList.length > 0 ? newFileList[0].originFileObj : null;
    setSelectedFile(file);

    if (file) {
      const preview = URL.createObjectURL(file);
      setAvatarPreview(preview);
    } else if (user) {
      setAvatarPreview(user.avtUrl || user.avatarUrl || "");
    } else {
      setAvatarPreview("");
    }
  };

  const beforeUpload = () => {
    // Ngăn chặn upload tự động
    return false;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loading) return;
    onSubmit?.({ ...formState, file: selectedFile });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Thông tin cá nhân">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex items-center space-x-4">
          <div className="w-20 h-20 rounded-full border border-gray-200 bg-gray-100 flex items-center justify-center overflow-hidden">
            {avatarPreview ? (
              <img
                src={avatarPreview}
                alt="Avatar preview"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-lg font-semibold text-gray-500">
                {(formState.firstName || formState.lastName || formState.email || "U")
                  .trim()
                  .charAt(0)
                  .toUpperCase()}
              </span>
            )}
          </div>
          <div className="flex flex-col">
            <span className="text-sm text-gray-600 mb-2">Ảnh đại diện</span>
            <Upload
              fileList={fileList}
              onChange={handleFileChange}
              beforeUpload={beforeUpload}
              accept="image/*"
              maxCount={1}
              showUploadList={false}
            >
              <button
                type="button"
                className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors flex items-center space-x-2"
              >
                <UploadOutlined />
                <span>Chọn ảnh</span>
              </button>
            </Upload>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Họ
            </label>
            <input
              type="text"
              name="lastName"
              value={formState.lastName}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              placeholder="Nhập họ"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tên
            </label>
            <input
              type="text"
              name="firstName"
              value={formState.firstName}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              placeholder="Nhập tên"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Số điện thoại
            </label>
            <input
              type="tel"
              name="phoneNumber"
              value={formState.phoneNumber}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              placeholder="Nhập số điện thoại"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formState.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              placeholder="Nhập email"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Vai trò
          </label>
          <input
            type="text"
            value={getRoleName(formState.roleCode)}
            readOnly
            className="w-full px-4 py-2 border border-gray-200 rounded-lg bg-gray-100 text-gray-600"
          />
        </div>

        <div className="flex justify-end space-x-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
            disabled={loading}
          >
            Hủy
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-60"
          >
            {loading ? "Đang lưu..." : "Lưu thay đổi"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default ProfileModal;

