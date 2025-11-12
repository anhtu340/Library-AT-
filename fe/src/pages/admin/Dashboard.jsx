import React, { useState, useEffect } from "react";
import StatCard from "../../components/ui/StatCard";
import PieChart from "../../components/charts/PieChart";
import UserCard from "../../components/ui/UserCard";
import OverdueBookCard from "../../components/ui/OverdueBookCard";
import {
  getTotalUsers,
  getTotalBooks,
  getTotalLibrarians,
  getTotalBorrow,
  getTotalReturn,
  getUserList,
  getOverdueBooks,
} from "../../api/admin/books";
import { message } from "antd";

const Dashboard = () => {
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalBooks, setTotalBooks] = useState(0);
  const [totalLibrarians, setTotalLibrarians] = useState(0);
  const [totalBorrow, setTotalBorrow] = useState(0);
  const [totalReturn, setTotalReturn] = useState(0);
  const [librarians, setLibrarians] = useState([]);
  const [overdueBooks, setOverdueBooks] = useState([]);

  // Format số thành chuỗi với số 0 ở đầu (ví dụ: 11 -> "0011")
  const formatStatValue = (value) => {
    return String(value).padStart(4, "0");
  };

  useEffect(() => {
    const fetchDashboardData = async () => {
      // Fetch total users
      try {
        console.log("[Dashboard] Fetching total users...");
        const resUsers = await getTotalUsers();
        console.log("[Dashboard] getTotalUsers response:", resUsers);
        if (resUsers?.statusCode === 1) {
          console.log("[Dashboard] Total users:", resUsers?.data);
          setTotalUsers(resUsers?.data || 0);
        } else {
          console.error("[Dashboard] getTotalUsers failed:", resUsers);
          message.error(
            resUsers?.message || "Không tải được tổng số người dùng"
          );
        }
      } catch (e) {
        console.error("[Dashboard] getTotalUsers error:", e);
        message.error(e?.message || "Không tải được tổng số người dùng");
      }

      // Fetch total books
      try {
        console.log("[Dashboard] Fetching total books...");
        const resBooks = await getTotalBooks();
        console.log("[Dashboard] getTotalBooks response:", resBooks);
        if (resBooks?.statusCode === 1) {
          console.log("[Dashboard] Total books:", resBooks?.data);
          setTotalBooks(resBooks?.data || 0);
        } else {
          console.error("[Dashboard] getTotalBooks failed:", resBooks);
          message.error(resBooks?.message || "Không tải được tổng số sách");
        }
      } catch (e) {
        console.error("[Dashboard] getTotalBooks error:", e);
        message.error(e?.message || "Không tải được tổng số sách");
      }

      // Fetch total librarians
      try {
        console.log("[Dashboard] Fetching total librarians...");
        const resLibrarians = await getTotalLibrarians();
        console.log("[Dashboard] getTotalLibrarians response:", resLibrarians);
        if (resLibrarians?.statusCode === 1) {
          console.log("[Dashboard] Total librarians:", resLibrarians?.data);
          setTotalLibrarians(resLibrarians?.data || 0);
        } else {
          console.error(
            "[Dashboard] getTotalLibrarians failed:",
            resLibrarians
          );
          message.error(
            resLibrarians?.message || "Không tải được tổng số thủ thư"
          );
        }
      } catch (e) {
        console.error("[Dashboard] getTotalLibrarians error:", e);
        message.error(e?.message || "Không tải được tổng số thủ thư");
      }

      // Fetch total borrow
      try {
        console.log("[Dashboard] Fetching total borrow...");
        const resBorrow = await getTotalBorrow();
        console.log("[Dashboard] getTotalBorrow response:", resBorrow);
        if (resBorrow?.statusCode === 1) {
          console.log("[Dashboard] Total borrow:", resBorrow?.data);
          setTotalBorrow(resBorrow?.data || 0);
        } else {
          console.error("[Dashboard] getTotalBorrow failed:", resBorrow);
          message.error(
            resBorrow?.message || "Không tải được tổng số sách đang mượn"
          );
        }
      } catch (e) {
        console.error("[Dashboard] getTotalBorrow error:", e);
        message.error(e?.message || "Không tải được tổng số sách đang mượn");
      }

      // Fetch total return
      try {
        console.log("[Dashboard] Fetching total return...");
        const resReturn = await getTotalReturn();
        console.log("[Dashboard] getTotalReturn response:", resReturn);
        if (resReturn?.statusCode === 1) {
          console.log("[Dashboard] Total return:", resReturn?.data);
          setTotalReturn(resReturn?.data || 0);
        } else {
          console.error("[Dashboard] getTotalReturn failed:", resReturn);
          message.error(
            resReturn?.message || "Không tải được tổng số sách đã trả"
          );
        }
      } catch (e) {
        console.error("[Dashboard] getTotalReturn error:", e);
        message.error(e?.message || "Không tải được tổng số sách đã trả");
      }

      // Fetch librarians list
      try {
        console.log("[Dashboard] Fetching librarians...");
        const resLibrarians = await getUserList({
          name: "",
          roleCode: "LIBRARIAN",
          page: 0,
          size: 6,
        });
        console.log("[Dashboard] getUserList response:", resLibrarians);
        if (resLibrarians?.statusCode === 1) {
          const list = Array.isArray(resLibrarians?.data?.data)
            ? resLibrarians.data.data
            : [];
          const mapped = list.map((user) => ({
            name:
              user.fullName ||
              `${user.firstName || ""} ${user.lastName || ""}`.trim() ||
              "",
            id: user.id || 0,
            status:
              user.statusName ||
              (user.status === "1" || user.status === 1
                ? "Đang hoạt động"
                : "Ngừng hoạt động"),
            avatarUrl: user.avtUrl || user.avatarUrl || "",
          }));
          console.log("[Dashboard] Mapped librarians:", mapped);
          setLibrarians(mapped);
        } else {
          console.error("[Dashboard] getUserList failed:", resLibrarians);
          message.error(
            resLibrarians?.message || "Không tải được danh sách thủ thư"
          );
        }
      } catch (e) {
        console.error("[Dashboard] getUserList error:", e);
        message.error(e?.message || "Không tải được danh sách thủ thư");
      }

      // Fetch overdue books list
      try {
        console.log("[Dashboard] Fetching overdue books...");
        const resOverdue = await getOverdueBooks({
          fullName: "",
          name: "",
          category: "",
          language: "",
          page: 0,
          size: 10,
        });
        console.log("[Dashboard] getOverdueBooks response:", resOverdue.data);
        const list = resOverdue.data;
        console.log("[Dashboard] getOverdueBooks list:", list);

        const mapped = list.map((item) => ({
          name: item.userName || "",
          id: item.id || "",
          bookCount: item.quantity || 0,
          avatarUrl: item.avtUrl || item.avatarUrl || "",
        }));
        console.log("[Dashboard] Mapped overdue books:", mapped);
        setOverdueBooks(mapped);
      } catch (e) {
        console.error("[Dashboard] getOverdueBooks error:", e);
        message.error(e?.message || "Không tải được danh sách sách quá hạn");
      }
    };
    fetchDashboardData();
  }, []);

  // Sample data - giống hệt ảnh
  const stats = [
    {
      iconUrl:
        "https://static.vecteezy.com/system/resources/previews/026/960/765/non_2x/profile-icon-simple-flat-style-person-people-user-avatar-pictogram-message-office-business-man-concept-illustration-isolated-on-white-background-eps-10-vector.jpg",
      value: formatStatValue(totalUsers),
      label: "Tổng số người dùng",
    },
    {
      iconUrl: "https://cdn-icons-png.flaticon.com/512/29/29302.png",
      value: formatStatValue(totalBooks),
      label: "Tổng số sách",
    },
    {
      iconUrl: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
      value: formatStatValue(totalLibrarians),
      label: "Tổng số thủ thư",
    },
  ];

  // Pie chart data từ API
  const pieData = [
    {
      label: "Tổng số sách đang mượn",
      value: totalBorrow,
      color: "#6B7280",
    },
    {
      label: "Tổng số sách đã hoàn trả",
      value: totalReturn,
      color: "#000000",
    },
  ];

  const handleRefresh = (type, id) => {
    console.log(`Refreshing ${type} with ID: ${id}`);
  };

  // Giới hạn hiển thị để vừa khung, tránh cuộn
  const OVERDUE_LIMIT = 6;
  const displayOverdueBooks = overdueBooks.slice(0, OVERDUE_LIMIT);

  return (
    <div className="h-full p-4 md:p-6 bg-gray-50">
      {/* Main Content Grid - Layout giống ảnh */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Left Column - Pie Chart Full Height */}
        <div className="lg:col-span-1 h-full">
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm h-full flex flex-col">
            <h3 className="text-xl font-semibold text-black mb-6 text-center">
              Thống kê sách
            </h3>
            <div className="flex-1 flex items-center justify-center">
              <PieChart data={pieData} />
            </div>
          </div>
        </div>

        {/* Right Column - 3 Sections */}
        <div className="lg:col-span-1 flex flex-col space-y-4 h-full">
          {/* Section 1: Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {stats.map((stat, index) => (
              <StatCard
                key={index}
                icon={stat.icon}
                iconUrl={stat.iconUrl}
                value={stat.value}
                label={stat.label}
              />
            ))}
          </div>

          {/* Section 2 & 3: Librarian Management và Overdue Books - Xếp ngang */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Quản lý thủ thư */}
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
              <div className="p-4">
                <h3 className="text-lg font-semibold text-black mb-4">
                  Quản lý thủ thư
                </h3>
                <div className="space-y-2">
                  {librarians.length > 0 ? (
                    librarians.map((librarian, index) => (
                      <UserCard
                        key={librarian.id || index}
                        name={librarian.name}
                        id={librarian.id}
                        status={librarian.status}
                        avatarUrl={librarian.avatarUrl}
                        onRefresh={() =>
                          handleRefresh("librarian", librarian.id)
                        }
                      />
                    ))
                  ) : (
                    <div className="text-center py-4 text-gray-500">
                      Không có thủ thư nào
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Sách quá hạn */}
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
              <div className="p-4">
                <h3 className="text-lg font-semibold text-black mb-4">
                  Sách quá hạn
                </h3>
                <div className="space-y-2">
                  {displayOverdueBooks.length > 0 ? (
                    displayOverdueBooks.map((book, index) => (
                      <OverdueBookCard
                        key={book.id || index}
                        name={book.name}
                        id={book.id}
                        bookCount={book.bookCount}
                        avatarUrl={book.avatarUrl}
                        onRefresh={() => handleRefresh("overdue", book.id)}
                      />
                    ))
                  ) : (
                    <div className="text-center py-4 text-gray-500">
                      Không có sách quá hạn
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
