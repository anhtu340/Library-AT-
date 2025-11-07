import React, { useState } from "react";
import Sidebar from "../../components/ui/Sidebar";
import Header from "../../components/ui/Header";
import Dashboard from "./Dashboard";
import Permissions from "./Permissions";
import BookManagement from "./BookManagement";
import BorrowedBooks from "./BorrowedBooks";

const ADMIN_PAGE_STORAGE_KEY = "adminCurrentPage";

const AdminLayout = ({ onLogout, currentUser, onProfileUpdated }) => {
  // Khởi tạo đồng bộ từ localStorage để tránh nháy trang
  const initialPage = (() => {
    try {
      const saved =
        typeof window !== "undefined" &&
        window.localStorage.getItem(ADMIN_PAGE_STORAGE_KEY);
      return saved || "dashboard";
    } catch {
      return "dashboard";
    }
  })();

  const [currentPage, setCurrentPage] = useState(initialPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    try {
      window.localStorage.setItem(ADMIN_PAGE_STORAGE_KEY, page);
    } catch {
      // ignore
    }
  };

  const handleLogoutClick = () => {
    try {
      window.localStorage.removeItem(ADMIN_PAGE_STORAGE_KEY);
    } catch {
      // ignore
    }
    if (onLogout) onLogout();
  };

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard />;
      case "permissions":
        return <Permissions />;
      case "books":
        return <BookManagement />;
      case "borrowed":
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
        <Header currentUser={currentUser} onProfileUpdated={onProfileUpdated} />

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto bg-gray-100">{renderPage()}</div>
      </div>
    </div>
  );
};

export default AdminLayout;
