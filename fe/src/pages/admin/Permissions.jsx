import React, { useState, useEffect } from "react";
import Modal from "../../components/ui/Modal";
import AddLibrarianForm from "../../components/forms/AddLibrarianForm";
import DeleteLibrarianForm from "../../components/forms/DeleteLibrarianForm";
import PermissionsTable from "../../components/books/PermissionsTable";
import EditRoleModal from "../../components/modals/EditRoleModal";
import UserDetailModal from "../../components/modals/UserDetailModal";
import Pagination from "../../components/ui/Pagination";
import { getUserList, createUser, updateUser } from "../../api/admin/books";
import { deleteUser as deleteUserApi } from "../../api/admin/books";
import { message as antdMessage } from "antd";
import ConfirmDeleteUserModal from "../../components/modals/ConfirmDeleteUserModal";

const Permissions = () => {
  const [activeTab, setActiveTab] = useState("add"); // 'add' or 'delete'
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [showEditRoleModal, setShowEditRoleModal] = useState(false);
  const [showUserDetailModal, setShowUserDetailModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [roleFilter, setRoleFilter] = useState("");
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showDeleteUserModal, setShowDeleteUserModal] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);

  const fetchUsers = async (targetPage = 1) => {
    setLoading(true);
    try {
      const res = await getUserList({
        name: searchTerm,
        roleCode: roleFilter,
        page: targetPage - 1,
        size: 10,
      });
      if (res?.statusCode === 1) {
        const raw = Array.isArray(res?.data?.data) ? res.data.data : [];
        const mapped = raw.map((user) => ({
          id: user.id,
          name: user.fullName,
          fullName: user.fullName,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          phoneNumber: user.phoneNumber,
          role: user.roleName,
          roleName: user.roleName,
          roleCode: user.roleCode,
          status: user.status,
          statusName: user.statusName,
          avatarUrl: user.avtUrl || user.avatarUrl || "",
        }));
        setUsers(mapped);
        setTotal(Number(res?.data?.total ?? mapped.length));
        setTotalPages(Number(res?.data?.totalPage ?? 1));
      } else {
        setUsers([]);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers(1);
  }, []);

  const handleAddLibrarian = () => {
    setActiveTab("add");
    setIsModalOpen(true);
  };

  const handleDeleteLibrarian = () => {
    setActiveTab("delete");
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleEditUser = (user) => {
    setSelectedUser(user);
    setShowEditRoleModal(true);
  };

  const handleDetailUser = (user) => {
    // Chuẩn hoá lại data cho modal chi tiết
    const detailData = {
      ...user,
      username: user.username ?? user.email ?? "",
      status:
        user.status === 1 || user.statusName === "Hoạt động"
          ? "active"
          : "inactive",
      // đảm bảo có các trường modal cần
      role: user.role || user.roleName || "",
      name: user.name || user.fullName || "",
      avatarUrl: user.avatarUrl || "",
    };
    setSelectedUser(detailData);
    setShowUserDetailModal(true);
  };

  const handleSaveRole = async (userId, newRole) => {
    if (!userId) return;
    try {
      // Tìm user đang chỉnh sửa để lấy đầy đủ thông tin
      const user = users.find((u) => u.id === userId);
      if (!user) throw new Error("Không tìm thấy người dùng");
      // Gửi api cập nhật
      const res = await updateUser({
        id: userId,
        firstName: user.firstName,
        lastName: user.lastName,
        phoneNumber: user.phoneNumber,
        email: user.email,
        roleCode: newRole,
      });
      if (res?.statusCode === 1) {
        antdMessage.success(res?.message || "Cập nhật thủ thư thành công");
        fetchUsers(page); // reload danh sách ở page hiện tại
      } else {
        antdMessage.error(res?.message || "Cập nhật thủ thư thất bại");
      }
    } catch (e) {
      antdMessage.error(e?.message || "Cập nhật thủ thư thất bại");
    } finally {
      setShowEditRoleModal(false);
      setSelectedUser(null);
    }
  };

  const handleCloseEditModal = () => {
    setShowEditRoleModal(false);
    setSelectedUser(null);
  };

  const handleCloseDetailModal = () => {
    setShowUserDetailModal(false);
    setSelectedUser(null);
  };

  const handleCreateLibrarian = async (payload) => {
    try {
      const res = await createUser(payload);
      if (res?.statusCode === 1) {
        antdMessage.success(res?.message || "Tạo thủ thư thành công");
        setIsModalOpen(false);
        fetchUsers(1);
      } else {
        antdMessage.error(res?.message || "Tạo thủ thư thất bại");
      }
    } catch (e) {
      antdMessage.error(e?.message || "Tạo thủ thư thất bại");
    }
  };

  const handleDeleteUser = async (userId) => {
    const user = users.find((u) => u.id === userId);
    setUserToDelete(user || null);
    setShowDeleteUserModal(true);
  };

  const confirmDeleteUser = async () => {
    if (!userToDelete?.id) return;
    try {
      const res = await deleteUserApi(userToDelete.id);
      if (res?.statusCode === 1) {
        antdMessage.success(res?.message || "Xóa thủ thư thành công");
        setShowDeleteUserModal(false);
        setUserToDelete(null);
        fetchUsers(page);
      } else {
        antdMessage.error(res?.message || "Xóa thủ thư thất bại");
      }
    } catch (e) {
      antdMessage.error(e?.message || "Xóa thủ thư thất bại");
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Debug Navigation */}
      {/* <div className="bg-blue-100 border border-blue-300 rounded-lg p-4 mb-6">
        <h3 className="text-sm font-semibold text-blue-800 mb-2">
          Debug Navigation:
        </h3>
        <div className="flex space-x-2">
          <button
            onClick={() => window.navigateTo("auth")}
            className="text-xs bg-blue-500 text-white px-3 py-1 rounded"
          >
            Go to Auth
          </button>
          <button
            onClick={() => window.navigateTo("admin")}
            className="text-xs bg-green-500 text-white px-3 py-1 rounded"
          >
            Go to Admin
          </button>
        </div>
      </div> */}

      {/* Header Section */}
      <div className="rounded-lg p-6 ">
        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0 mt-6">
          <div className="flex space-x-4">
            <button
              onClick={handleAddLibrarian}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === "add"
                  ? "bg-black text-white"
                  : "bg-gray-200 text-black hover:bg-gray-300"
              }`}
            >
              Thêm thủ thư
            </button>
          </div>

          {/* Search Bar */}
          <div className="relative flex items-center">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg
                className="h-5 w-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  setPage(1);
                  fetchUsers(1);
                }
              }}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent w-full sm:w-64"
              placeholder="Tìm kiếm"
            />
            <button
              onClick={() => {
                setPage(1);
                fetchUsers(1);
              }}
              className="ml-4 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Tìm
            </button>
            <div className="relative ml-2">
              <button
                onClick={() => setShowRoleMenu((v) => !v)}
                className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
                title="Lọc theo role"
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
                    d="M3 4h18M6 8h12M9 12h6m-3 4v4"
                  />
                </svg>
              </button>
              {showRoleMenu && (
                <div className="absolute right-0 mt-2 w-44 bg-white border border-gray-200 rounded-md shadow-lg z-10">
                  {[
                    { code: "", label: "Tất cả" },
                    { code: "ADMIN", label: "Quản trị viên" },
                    { code: "LIBRARIAN", label: "Thủ thư" },
                    { code: "USER", label: "Người dùng" },
                  ].map((opt) => (
                    <button
                      key={opt.code + opt.label}
                      onClick={() => {
                        setRoleFilter(opt.code);
                        setShowRoleMenu(false);
                        setPage(1);
                        fetchUsers(1);
                      }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                        roleFilter === opt.code ? "font-semibold" : ""
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Librarians Table */}
      <div className="mt-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Danh sách thủ thư
        </h3>
        <PermissionsTable
          librarians={users}
          onDelete={handleDeleteUser}
          onEdit={handleEditUser}
          onDetail={handleDetailUser}
        />
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={(p) => {
            setPage(p);
            fetchUsers(p);
          }}
          totalItems={total}
          itemsPerPage={10}
        />
      </div>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={activeTab === "add" ? "Thêm thủ thư" : "Xóa thủ thư"}
      >
        {activeTab === "add" ? (
          <AddLibrarianForm
            onClose={handleCloseModal}
            onSubmit={handleCreateLibrarian}
          />
        ) : (
          <DeleteLibrarianForm onClose={handleCloseModal} />
        )}
      </Modal>

      {/* Edit Role Modal */}
      <EditRoleModal
        isOpen={showEditRoleModal}
        onClose={handleCloseEditModal}
        user={selectedUser}
        onSave={handleSaveRole}
      />

      {/* User Detail Modal */}
      <UserDetailModal
        isOpen={showUserDetailModal}
        onClose={handleCloseDetailModal}
        user={selectedUser}
      />

      <ConfirmDeleteUserModal
        isOpen={showDeleteUserModal}
        onClose={() => {
          setShowDeleteUserModal(false);
          setUserToDelete(null);
        }}
        onConfirm={confirmDeleteUser}
        userName={userToDelete?.fullName || userToDelete?.name}
      />
    </div>
  );
};

export default Permissions;
