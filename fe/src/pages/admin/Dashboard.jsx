import React, { useState } from 'react';
import StatCard from '../../components/ui/StatCard';
import PieChart from '../../components/charts/PieChart';
import UserCard from '../../components/ui/UserCard';
import OverdueBookCard from '../../components/ui/OverdueBookCard';
import Pagination from '../../components/ui/Pagination';

const Dashboard = () => {
  // Pagination states
  const [librarianPage, setLibrarianPage] = useState(1);
  const [overduePage, setOverduePage] = useState(1);
  const itemsPerPage = 10;

  // Sample data - giống hệt ảnh
  const stats = [
    { icon: '👥', value: '0150', label: 'Tổng số người dùng' },
    { icon: '📚', value: '01500', label: 'Tổng số sách' },
    { icon: '🏢', value: '0010', label: 'Tổng số thủ thư' },
  ];

  const pieData = [
    { label: 'Tổng số sách đang mượn', value: 750, color: '#6B7280' },
    { label: 'Tổng số sách đã hoàn trả', value: 250, color: '#000000' },
  ];

  // Generate more sample data for pagination testing
  const allLibrarians = Array.from({ length: 25 }, (_, i) => ({
    name: `Nguyễn Văn ${String.fromCharCode(65 + i)}`,
    id: i + 1,
    status: 'Đang hoạt động'
  }));

  const allOverdueBooks = Array.from({ length: 30 }, (_, i) => ({
    name: `Nguyễn Anh Minh ${i + 1}`,
    id: 123 + i,
    bookCount: Math.floor(Math.random() * 15) + 1
  }));

  // Paginate data
  const librarians = allLibrarians.slice(
    (librarianPage - 1) * itemsPerPage,
    librarianPage * itemsPerPage
  );

  const overdueBooks = allOverdueBooks.slice(
    (overduePage - 1) * itemsPerPage,
    overduePage * itemsPerPage
  );

  const handleRefresh = (type, id) => {
    console.log(`Refreshing ${type} with ID: ${id}`);
  };

  return (
    <div className="h-full p-4 md:p-6 overflow-hidden bg-gray-50">
      {/* Main Content Grid - Layout giống ảnh */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
        {/* Left Column - Pie Chart Full Height */}
        <div className="lg:col-span-1 flex flex-col h-full">
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm h-full flex flex-col">
            <h3 className="text-xl font-semibold text-black mb-6 text-center">Thống kê sách</h3>
            <div className="flex-1 flex flex-col justify-center">
              <PieChart data={pieData} />
            </div>
          </div>
        </div>

        {/* Right Column - 3 Sections */}
        <div className="lg:col-span-1 flex flex-col space-y-4 h-full">
          {/* Section 1: Stats Cards */}
          <div className="space-y-3">
            {stats.map((stat, index) => (
              <StatCard
                key={index}
                icon={stat.icon}
                value={stat.value}
                label={stat.label}
              />
            ))}
          </div>

          {/* Section 2 & 3: Librarian Management và Overdue Books - Xếp ngang */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1 min-h-0">
            {/* Quản lý thủ thư */}
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm flex flex-col">
              <div className="p-4">
                <h3 className="text-lg font-semibold text-black mb-4">Quản lý thủ thư</h3>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {librarians.map((librarian, index) => (
                    <UserCard
                      key={index}
                      name={librarian.name}
                      id={librarian.id}
                      status={librarian.status}
                      onRefresh={() => handleRefresh('librarian', librarian.id)}
                    />
                  ))}
                </div>
              </div>
              <Pagination
                currentPage={librarianPage}
                totalPages={Math.ceil(allLibrarians.length / itemsPerPage)}
                onPageChange={setLibrarianPage}
                totalItems={allLibrarians.length}
                itemsPerPage={itemsPerPage}
              />
            </div>

            {/* Sách quá hạn */}
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm flex flex-col">
              <div className="p-4">
                <h3 className="text-lg font-semibold text-black mb-4">Sách quá hạn</h3>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {overdueBooks.map((book, index) => (
                    <OverdueBookCard
                      key={index}
                      name={book.name}
                      id={book.id}
                      bookCount={book.bookCount}
                      onRefresh={() => handleRefresh('overdue', book.id)}
                    />
                  ))}
                </div>
              </div>
              <Pagination
                currentPage={overduePage}
                totalPages={Math.ceil(allOverdueBooks.length / itemsPerPage)}
                onPageChange={setOverduePage}
                totalItems={allOverdueBooks.length}
                itemsPerPage={itemsPerPage}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;