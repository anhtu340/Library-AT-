import React from 'react';
import StatCard from '../../components/ui/StatCard';
import PieChart from '../../components/charts/PieChart';
import UserCard from '../../components/ui/UserCard';
import OverdueBookCard from '../../components/ui/OverdueBookCard';

const Dashboard = () => {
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

  const librarians = [
    { name: 'Nguyễn Văn A', id: 1, status: 'Đang hoạt động' },
    { name: 'Nguyễn Văn A', id: 2, status: 'Đang hoạt động' },
    { name: 'Nguyễn Văn A', id: 3, status: 'Đang hoạt động' },
    { name: 'Nguyễn Văn A', id: 4, status: 'Đang hoạt động' },
  ];

  const overdueBooks = [
    { name: 'Nguyễn Anh Minh', id: 123, bookCount: 10 },
    { name: 'Nguyễn Anh Minh', id: 124, bookCount: 8 },
    { name: 'Nguyễn Anh Minh', id: 125, bookCount: 12 },
    { name: 'Nguyễn Anh Minh', id: 126, bookCount: 5 },
    { name: 'Nguyễn Anh Minh', id: 127, bookCount: 7 },
  ];

  const handleRefresh = (type, id) => {
    console.log(`Refreshing ${type} with ID: ${id}`);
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
            onClick={() => window.location.href = '/admin'}
            className="text-xs bg-green-500 text-white px-3 py-1 rounded"
          >
            Refresh Admin
          </button>
          <button 
            onClick={() => window.location.href = '/'}
            className="text-xs bg-gray-500 text-white px-3 py-1 rounded"
          >
            Go to Root
          </button>
        </div>
      </div>

      {/* Main Content Grid - Layout giống hệt ảnh */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column - Pie Chart */}
        <div className="lg:col-span-1">
          <PieChart data={pieData} />
        </div>

        {/* Right Column - 3 Sections xếp dọc */}
        <div className="lg:col-span-1 space-y-6">
          {/* Section 1: Stats Cards */}
          <div className="space-y-4">
            {stats.map((stat, index) => (
              <StatCard
                key={index}
                icon={stat.icon}
                value={stat.value}
                label={stat.label}
              />
            ))}
          </div>

          {/* Section 2: Overdue Books */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-black mb-4">Sách quá hạn</h3>
            <div className="space-y-3">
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

          {/* Section 3: Librarian Management */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-black mb-4">Quản lý thủ thư</h3>
            <div className="space-y-3">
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
        </div>
      </div>
    </div>
  );
};

export default Dashboard;