import { useState, useEffect } from "react";
import AuthPage from "./pages/auth/AuthPage";
import AdminLayout from "./pages/admin/AdminLayout";
import LibrarianLayout from "./pages/librarian/LibrarianLayout";
import BookBorrowPage from "./pages/borrower/BookBorrowPage";
import BorrowedBooksPage from "./pages/borrower/BorrowedBooksPage";
import NotFound from "./pages/NotFound";
import { logout as logoutApi } from "./api/auth";
import { message } from "antd";

function App() {
  const [currentPage, setCurrentPage] = useState("auth");
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const raw = window.localStorage.getItem("currentUser");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const getDefaultPageForRole = (roleCode = "") => {
    const role = (roleCode || "").toUpperCase();
    if (role === "ADMIN") return "admin";
    if (role === "LIBRARIAN") return "librarian";
    if (role === "USER") return "borrow";
    return null;
  };

  const getPathForPage = (page) => {
    if (page === "admin") return "/admin";
    if (page === "librarian") return "/librarian";
    if (page === "borrow") return "/borrow";
    if (page === "borrowed-books") return "/borrower/borrowed-books";
    if (page === "auth") return "/";
    return "/not-found";
  };

  const redirectToRoleHome = (roleCode) => {
    const targetPage = getDefaultPageForRole(roleCode);
    if (!targetPage) return false;
    const targetPath = getPathForPage(targetPage) || "/";
    setCurrentPage(targetPage);
    window.history.pushState({}, "", targetPath);
    return true;
  };

  // Kiểm tra quyền truy cập page dựa trên roleCode
  const checkRoleAccess = (page, userRole) => {
    if (page === "auth") return true; // Auth page luôn được truy cập

    const role = (userRole || "").toUpperCase();

    // ADMIN chỉ được vào admin pages
    if (role === "ADMIN") {
      return page === "admin";
    }

    // LIBRARIAN chỉ được vào librarian pages
    if (role === "LIBRARIAN") {
      return page === "librarian";
    }

    // USER chỉ được vào borrower pages
    if (role === "USER") {
      return page === "borrow" || page === "borrowed-books";
    }

    // Nếu không có role hoặc role không hợp lệ, không cho truy cập
    return false;
  };

  // Lấy roleCode từ currentUser
  const getUserRole = () => {
    try {
      const raw = window.localStorage.getItem("currentUser");
      if (raw) {
        const parsed = JSON.parse(raw);
        const roleCode = parsed?.roleCode || "";
        console.log(
          "App.jsx - getUserRole roleCode:",
          roleCode,
          "from user:",
          parsed
        );
        return roleCode;
      }
    } catch (e) {
      console.error("App.jsx - getUserRole error:", e);
      return "";
    }
    console.log("App.jsx - getUserRole: No currentUser in localStorage");
    return "";
  };

  useEffect(() => {
    const hasToken = () => !!window.localStorage.getItem("accessToken");

    const mapPathToPage = (path) => {
      if (path === "/admin" || path === "/admin/") return "admin";
      if (path === "/librarian" || path === "/librarian/") return "librarian";
      if (path === "/borrow" || path === "/borrow/") return "borrow";
      if (
        path === "/borrower/borrowed-books" ||
        path === "/borrower/borrowed-books/"
      )
        return "borrowed-books";
      if (path === "/" || path === "") return "auth";
      // Tất cả các path khác trả về not-found
      return "not-found";
    };

    const syncRoute = () => {
      const path = window.location.pathname;
      const page = mapPathToPage(path);

      if (!hasToken() && page !== "auth") {
        // Chặn truy cập trang bảo vệ khi chưa đăng nhập
        setCurrentPage("auth");
        if (path !== "/") window.history.pushState({}, "", "/");
        return;
      }

      if (page === "auth" && hasToken()) {
        const roleCode = getUserRole();
        if (roleCode) {
          redirectToRoleHome(roleCode);
          return;
        }
      }

      // Kiểm tra quyền truy cập dựa trên roleCode (chỉ khi đã có roleCode)
      if (page !== "auth") {
        const userRole = getUserRole();
        // Nếu đã có roleCode thì mới kiểm tra, nếu chưa có thì cho phép (đang load)
        if (userRole && !checkRoleAccess(page, userRole)) {
          // Nếu không có quyền, redirect về trang đúng với role
          const role = userRole.toUpperCase();
          if (role === "ADMIN") {
            redirectToRoleHome(role);
            return;
          } else if (role === "LIBRARIAN") {
            redirectToRoleHome(role);
            return;
          } else if (role === "USER") {
            redirectToRoleHome(role);
            return;
          } else {
            // Không có role hợp lệ, về auth
            setCurrentPage("auth");
            window.history.pushState({}, "", "/");
            return;
          }
        }
      }

      setCurrentPage(page);
    };

    // Lần đầu vào app
    syncRoute();

    // Lắng nghe hành động back/forward
    window.addEventListener("popstate", syncRoute);
    return () => window.removeEventListener("popstate", syncRoute);
  }, []);

  // Refresh currentUser từ localStorage
  const refreshUser = () => {
    try {
      const raw = window.localStorage.getItem("currentUser");
      console.log("App.jsx - refreshUser localStorage raw:", raw);
      if (raw) {
        const parsed = JSON.parse(raw);
        console.log("App.jsx - refreshUser parsed currentUser:", parsed);
        setCurrentUser(parsed);
        console.log("App.jsx - refreshUser setCurrentUser state:", parsed);
      } else {
        console.log("App.jsx - refreshUser: No currentUser in localStorage");
      }
    } catch (e) {
      console.error("App.jsx - refreshUser error:", e);
      setCurrentUser(null);
    }
  };

  // Hàm để chuyển trang (có thể gọi từ console hoặc button)
  const navigateTo = (page, skipRoleCheck = false) => {
    const hasToken = !!window.localStorage.getItem("accessToken");
    const isProtected = page !== "auth";

    // Nếu chưa đăng nhập và cố truy cập trang bảo vệ
    if (!hasToken && isProtected) {
      setCurrentPage("auth");
      window.history.pushState({}, "", "/");
      return;
    }

    if (page === "auth" && hasToken) {
      const role = getUserRole();
      if (redirectToRoleHome(role)) {
        refreshUser();
        return;
      }
    }

    // Kiểm tra quyền truy cập dựa trên roleCode (bỏ qua khi vừa login)
    if (isProtected && !skipRoleCheck) {
      const userRole = getUserRole();
      // Chỉ kiểm tra khi đã có roleCode, nếu chưa có thì cho phép navigate (đang trong quá trình login/load)
      if (userRole && !checkRoleAccess(page, userRole)) {
        // Nếu không có quyền, redirect về trang đúng với role
        const role = userRole.toUpperCase();
        if (role === "ADMIN") {
          redirectToRoleHome(role);
          message.warning("Bạn không có quyền truy cập trang này");
          return;
        } else if (role === "LIBRARIAN") {
          redirectToRoleHome(role);
          message.warning("Bạn không có quyền truy cập trang này");
          return;
        } else if (role === "USER") {
          redirectToRoleHome(role);
          message.warning("Bạn không có quyền truy cập trang này");
          return;
        } else {
          // Không có role hợp lệ, về auth
          setCurrentPage("auth");
          window.history.pushState({}, "", "/");
          return;
        }
      }
    }

    setCurrentPage(page);
    const targetPath = getPathForPage(page) || "/";
    window.history.pushState({}, "", targetPath);
    // Reload currentUser sau khi navigate
    refreshUser();
  };

  // Thêm vào window để có thể gọi từ console
  window.navigateTo = navigateTo;

  // Hàm xử lý logout: gọi API, xóa token và chuyển về trang login
  const handleLogout = async () => {
    try {
      await logoutApi();
      message.success("Đăng xuất thành công");
    } catch (error) {
      // Vẫn xóa token và chuyển về login dù API fail
      message.error(error?.message || "Đăng xuất thất bại");
    } finally {
      // Luôn xóa token và chuyển về trang login
      window.localStorage.removeItem("accessToken");
      window.localStorage.removeItem("currentUser");
      window.sessionStorage.removeItem("accessToken");
      navigateTo("auth");
      setCurrentUser(null);
    }
  };

  // Kiểm tra và redirect nếu không có quyền (tránh infinite loop)
  useEffect(() => {
    if (currentPage === "auth") return;

    // Chỉ kiểm tra quyền khi đã có currentUser (đã load xong sau khi login)
    if (!currentUser) return;

    const userRole = getUserRole();
    // Nếu chưa có roleCode, không kiểm tra (có thể đang trong quá trình load)
    if (!userRole) return;

    const hasAccess = checkRoleAccess(currentPage, userRole);

    if (!hasAccess) {
      const role = userRole.toUpperCase();
      let targetPage = "auth";

      if (role === "ADMIN") {
        targetPage = "admin";
      } else if (role === "LIBRARIAN") {
        targetPage = "librarian";
      } else if (role === "USER") {
        targetPage = "borrow";
      }

      // Chỉ redirect nếu đang ở trang sai
      if (currentPage !== targetPage) {
        setCurrentPage(targetPage);
        const targetPath = getPathForPage(targetPage) || "/";
        window.history.pushState({}, "", targetPath);
        message.warning("Bạn không có quyền truy cập trang này");
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, currentUser]);

  // Kiểm tra quyền trước khi render
  const userRole = getUserRole();
  // Cho phép render nếu:
  // - Trang auth (luôn cho phép)
  // - Chưa có currentUser (đang load)
  // - Chưa có roleCode (đang load)
  // - Có quyền truy cập
  const hasAccess =
    currentPage === "auth" ||
    !currentUser ||
    !userRole ||
    checkRoleAccess(currentPage, userRole);

  console.log("App.jsx - Render state:", {
    currentPage,
    currentUser,
    userRole,
    hasAccess,
  });

  return (
    <div className="min-h-screen">
      {currentPage === "auth" ? (
        <AuthPage
          onLogin={(target) => {
            refreshUser();
            // Bỏ qua kiểm tra quyền khi vừa login (skipRoleCheck = true)
            setTimeout(() => navigateTo(target, true), 100);
          }}
        />
      ) : currentPage === "admin" ? (
        hasAccess ? (
          <AdminLayout
            onLogout={handleLogout}
            currentUser={currentUser}
            onProfileUpdated={refreshUser}
          />
        ) : (
          <div className="flex items-center justify-center h-screen">
            <p>Đang kiểm tra quyền truy cập...</p>
          </div>
        )
      ) : currentPage === "librarian" ? (
        hasAccess ? (
          <LibrarianLayout
            onLogout={handleLogout}
            currentUser={currentUser}
            onProfileUpdated={refreshUser}
          />
        ) : (
          <div className="flex items-center justify-center h-screen">
            <p>Đang kiểm tra quyền truy cập...</p>
          </div>
        )
      ) : currentPage === "borrowed-books" ? (
        hasAccess ? (
          <BorrowedBooksPage
            currentUser={currentUser}
            onLogout={handleLogout}
            onProfileUpdated={refreshUser}
          />
        ) : (
          <div className="flex items-center justify-center h-screen">
            <p>Đang kiểm tra quyền truy cập...</p>
          </div>
        )
      ) : currentPage === "borrow" ? (
        hasAccess ? (
          <BookBorrowPage
            currentUser={currentUser}
            onLogout={handleLogout}
            onProfileUpdated={refreshUser}
          />
        ) : (
          <div className="flex items-center justify-center h-screen">
            <p>Đang kiểm tra quyền truy cập...</p>
          </div>
        )
      ) : currentPage === "not-found" ? (
        <NotFound />
      ) : (
        <AuthPage
          onLogin={(target) => {
            refreshUser();
            setTimeout(() => navigateTo(target, true), 100);
          }}
        />
      )}
    </div>
  );
}

export default App;
