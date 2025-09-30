import React, { useState } from 'react';
import Sidebar from '../../components/ui/Sidebar';
import Header from '../../components/ui/Header';
import Dashboard from './Dashboard';
import Permissions from './Permissions';
import BookManagement from './BookManagement';
import BorrowedBooks from './BorrowedBooks';

const AdminLayout = ({ onLogout }) => {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleLogoutClick = () => {
    // Xử lý đăng xuất
    console.log('Logging out...');
    if (onLogout) {
      onLogout();
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'permissions':
        return <Permissions />;
      case 'books':
        return <BookManagement />;
      case 'borrowed':
        return <BorrowedBooks />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar 
        currentPage={currentPage}
        onPageChange={handlePageChange}
        onLogout={handleLogoutClick}
      />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden bg-gray-100">
        {/* Header */}
        <Header />
        
        {/* Page Content */}
        <div className="flex-1 overflow-y-auto bg-gray-100">
          {renderPage()}
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
