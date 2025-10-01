import React, { useState } from 'react';
import Modal from '../../components/ui/Modal';
import AddLibrarianForm from '../../components/forms/AddLibrarianForm';
import DeleteLibrarianForm from '../../components/forms/DeleteLibrarianForm';
import PermissionsTable from '../../components/books/PermissionsTable';
import EditRoleModal from '../../components/modals/EditRoleModal';
import UserDetailModal from '../../components/modals/UserDetailModal';

const Permissions = () => {
  const [activeTab, setActiveTab] = useState('add'); // 'add' or 'delete'
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showEditRoleModal, setShowEditRoleModal] = useState(false);
  const [showUserDetailModal, setShowUserDetailModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  // Generate sample librarians data
  const librarians = Array.from({ length: 50 }, (_, i) => {
    const roles = ['Admin', 'Librarian', 'User', 'Manager'];
    const statuses = ['active', 'inactive'];
    const usernames = ['admin', 'librarian', 'user', 'manager', 'staff', 'member'];
    
    return {
      id: i + 1,
      name: `Nguyễn Văn ${String.fromCharCode(65 + (i % 26))}`,
      email: `librarian${i + 1}@library.com`,
      username: `${usernames[i % usernames.length]}${i + 1}`,
      role: roles[i % roles.length],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      avatarUrl: `https://i.pravatar.cc/40?img=${(i % 70) + 1}` // Random user avatars
    };
  });

  const handleAddLibrarian = () => {
    setActiveTab('add');
    setIsModalOpen(true);
  };

  const handleDeleteLibrarian = () => {
    setActiveTab('delete');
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
    setSelectedUser(user);
    setShowUserDetailModal(true);
  };

  const handleSaveRole = async (userId, newRole) => {
    console.log('Updating role for user:', userId, 'to:', newRole);
    // Here you would typically make an API call to update the user's role
    // For now, we'll just close the modal
    setShowEditRoleModal(false);
    setSelectedUser(null);
  };

  const handleCloseEditModal = () => {
    setShowEditRoleModal(false);
    setSelectedUser(null);
  };

  const handleCloseDetailModal = () => {
    setShowUserDetailModal(false);
    setSelectedUser(null);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Debug Navigation */}
      <div className="bg-blue-100 border border-blue-300 rounded-lg p-4 mb-6">
        <h3 className="text-sm font-semibold text-blue-800 mb-2">Debug Navigation:</h3>
        <div className="flex space-x-2">
          <button 
            onClick={() => window.navigateTo('auth')}
            className="text-xs bg-blue-500 text-white px-3 py-1 rounded"
          >
            Go to Auth
          </button>
          <button 
            onClick={() => window.navigateTo('admin')}
            className="text-xs bg-green-500 text-white px-3 py-1 rounded"
          >
            Go to Admin
          </button>
        </div>
      </div>

      {/* Header Section */}
      <div className="bg-white rounded-lg p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          {/* User Info */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-black">Nguyễn Văn B</p>
              <p className="text-xs text-gray-500">Quản lý thư viện</p>
            </div>
          </div>

          {/* Library Name and Settings */}
          <div className="flex items-center space-x-4">
            <h1 className="text-lg font-semibold text-black">Thư viện Anh Tú</h1>
            <button className="p-2 text-gray-600 hover:text-black hover:bg-gray-100 rounded-lg transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0 mt-6">
          <div className="flex space-x-4">
            <button
              onClick={handleAddLibrarian}
              className={`px-8 py-3 rounded-lg font-medium transition-colors ${
                activeTab === 'add'
                  ? 'bg-black text-white'
                  : 'bg-gray-200 text-black hover:bg-gray-300'
              }`}
            >
              Thêm thủ thư
            </button>
            <button
              onClick={handleDeleteLibrarian}
              className={`px-8 py-3 rounded-lg font-medium transition-colors ${
                activeTab === 'delete'
                  ? 'bg-black text-white'
                  : 'bg-gray-200 text-black hover:bg-gray-300'
              }`}
            >
              Xóa thủ thư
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
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent w-full sm:w-80"
              placeholder="Tìm kiếm"
            />
          </div>
        </div>
      </div>

      {/* Librarians Table */}
      <div className="mt-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Danh sách thủ thư</h3>
        <PermissionsTable 
          librarians={librarians.filter(librarian => 
            librarian.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            librarian.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            librarian.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
            librarian.role.toLowerCase().includes(searchTerm.toLowerCase())
          )}
          onDelete={(id) => console.log('Delete librarian:', id)}
          onEdit={handleEditUser}
          onDetail={handleDetailUser}
        />
      </div>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={activeTab === 'add' ? 'Thêm thủ thư' : 'Xóa thủ thư'}
      >
        {activeTab === 'add' ? (
          <AddLibrarianForm onClose={handleCloseModal} />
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
    </div>
  );
};

export default Permissions;
