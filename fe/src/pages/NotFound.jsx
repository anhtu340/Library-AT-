import React from "react";

const NotFound = () => {
  const hasToken = () => !!window.localStorage.getItem("accessToken");

  const handleGoHome = () => {
    if (hasToken()) {
      // Lấy role để điều hướng về trang đúng
      try {
        const raw = window.localStorage.getItem("currentUser");
        if (raw) {
          const parsed = JSON.parse(raw);
          const roleCode = (parsed?.roleCode || "").toUpperCase();
          if (roleCode === "ADMIN") {
            window.history.pushState({}, "", "/admin");
            window.location.reload();
            return;
          } else if (roleCode === "LIBRARIAN") {
            window.history.pushState({}, "", "/librarian");
            window.location.reload();
            return;
          } else if (roleCode === "USER") {
            window.history.pushState({}, "", "/borrow");
            window.location.reload();
            return;
          }
        }
      } catch (e) {
        console.error("Error parsing currentUser:", e);
      }
    }
    // Mặc định về trang auth
    window.history.pushState({}, "", "/");
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        {/* 404 Number */}
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-black mb-4">404</h1>
          <div className="w-24 h-1 bg-black mx-auto"></div>
        </div>

        {/* Message */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-black mb-4">
            Trang không tồn tại
          </h2>
          <p className="text-gray-600 text-lg">
            Xin lỗi, trang bạn đang tìm kiếm không tồn tại hoặc đã bị xóa.
          </p>
        </div>

        {/* Actions */}
        <div className="space-y-4">
          <button
            onClick={handleGoHome}
            className="w-full bg-black text-white py-3 px-6 rounded-xl font-medium hover:bg-gray-800 transition-colors"
          >
            Về trang chủ
          </button>
          <button
            onClick={() => window.history.back()}
            className="w-full bg-transparent border-2 border-black text-black py-3 px-6 rounded-xl font-medium hover:bg-gray-100 transition-colors"
          >
            Quay lại
          </button>
        </div>

        {/* Decorative elements */}
        <div className="mt-12 opacity-10">
          <svg
            className="w-full h-32"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1}
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default NotFound;

