import React, { useState } from "react";
import LibrarianSidebar from "../../components/ui/LibrarianSidebar";
import LibrarianHeader from "../../components/ui/LibrarianHeader";
import LibrarianBookManagement from "./LibrarianBookManagement";
import BorrowedBooks from "../admin/BorrowedBooks";
import ConfirmBooks from "./ConfirmBooks";

const LibrarianLayout = ({ onLogout, currentUser, onProfileUpdated }) => {
  const [currentPage, setCurrentPage] = useState("books");

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleLogoutClick = () => {
    console.log("Librarian logging out...");
    if (onLogout) {
      onLogout();
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case "books":
        return <LibrarianBookManagement />;
      case "borrowed":
        return <BorrowedBooks />;
      case "confirm":
        return <ConfirmBooks />;
      default:
        return <LibrarianBookManagement />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <LibrarianSidebar
        currentPage={currentPage}
        onPageChange={handlePageChange}
        onLogout={handleLogoutClick}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden bg-gray-100">
        {/* Header */}
        <LibrarianHeader
          currentUser={currentUser}
          onProfileUpdated={onProfileUpdated}
        />

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto bg-gray-100">{renderPage()}</div>
      </div>
    </div>
  );
};

export default LibrarianLayout;
