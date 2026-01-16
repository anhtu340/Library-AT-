import { api } from "../axiosCustom";

// Tạo sách mới cho admin
export async function createBookAdmin({
  name,
  category,
  language,
  quantity,
  authorName,
  yop,
  file,
}) {
  const formData = new FormData();
  formData.append("name", name);
  formData.append("category", category);
  formData.append("language", language);
  formData.append("authorName", authorName);
  formData.append("yop", yop);
  formData.append("quantity", quantity);
  // Nếu có file, append file, nếu không, append Blob rỗng
  if (file) {
    formData.append("file", file);
  } else {
    formData.append("file", new Blob(), "");
  }

  return await api.post("/admin/book", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
}

// Lấy danh sách sách cho admin (filter + pagination)
export async function getAdminBooksList({
  name,
  category,
  language,
  page,
  size,
} = {}) {
  const payload = { name, category, language, page, size };
  // Thử GET với body theo curl; nếu server không hỗ trợ, fallback sang POST
  try {
    return await api.get("/admin/book/get-list", {
      data: payload,
      headers: { "Content-Type": "application/json" },
    });
  } catch (e) {
    // Log chi tiết lỗi để debug
    // eslint-disable-next-line no-console
    console.error("[getAdminBooksList][GET] error:", {
      status: e?.status,
      message: e?.message,
      data: e?.data,
      rawData: e?.raw?.response?.data,
    });
    if (e?.status === 400 || e?.status === 415) {
      try {
        const res = await api.post("/admin/book/get-list", payload);
        return res;
      } catch (e2) {
        // eslint-disable-next-line no-console
        console.error("[getAdminBooksList][POST fallback] error:", {
          status: e2?.status,
          message: e2?.message,
          data: e2?.data,
          rawData: e2?.raw?.response?.data,
        });
        throw e2;
      }
    }
    throw e;
  }
}

// Lấy danh sách user cho quản trị/phân quyền
export async function getUserList({
  name = "",
  roleCode = "",
  page = 0,
  size = 10,
} = {}) {
  return await api.post("/user/get-list", { name, roleCode, page, size });
}

// Cập nhật thông tin sách cho admin (theo chuẩn curl: category thay vì type)
export async function updateBookAdmin({
  id,
  name,
  genre,
  language,
  imgUrl,
  quantity,
  authorName,
  yop,
  file,
}) {
  const category = genre;
  const formData = new FormData();
  formData.append("id", id);
  formData.append("name", name);
  formData.append("category", category);
  formData.append("language", language);
  formData.append("quantity", quantity);
  formData.append("authorName", authorName);
  formData.append("yop", yop);
  if (imgUrl) {
    formData.append("imgUrl", imgUrl);
  }
  // Nếu có file, append file, nếu không, append Blob rỗng
  if (file) {
    formData.append("file", file);
  } else {
    formData.append("file", new Blob(), "");
  }

  return await api.put("/admin/book", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
}

// Lấy chi tiết sách theo id (endpoint public theo curl)
export async function getBookDetail(id) {
  return await api.get(`/book/${id}`);
}

// Xóa sách theo id (admin)
export async function deleteAdminBook(id) {
  return await api.del(`/admin/book/${id}`);
}

export async function createUser({
  firstName,
  lastName,
  phoneNumber,
  email,
  roleCode,
  password,
  file,
}) {
  const formData = new FormData();
  if (firstName !== undefined) formData.append("firstName", firstName ?? "");
  if (lastName !== undefined) formData.append("lastName", lastName ?? "");
  if (phoneNumber !== undefined)
    formData.append("phoneNumber", phoneNumber ?? "");
  if (email !== undefined) formData.append("email", email ?? "");
  if (roleCode !== undefined) formData.append("roleCode", roleCode ?? "");
  if (password !== undefined) formData.append("password", password ?? "");
  if (file) {
    formData.append("file", file);
  } else {
    formData.append("file", new Blob([]), "");
  }

  return await api.post("/user", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
}

export async function updateUser({
  id,
  firstName,
  lastName,
  phoneNumber,
  email,
  roleCode,
  password,
  file,
}) {
  const formData = new FormData();
  if (id !== undefined && id !== null) formData.append("id", id);
  if (firstName !== undefined) formData.append("firstName", firstName ?? "");
  if (lastName !== undefined) formData.append("lastName", lastName ?? "");
  if (phoneNumber !== undefined)
    formData.append("phoneNumber", phoneNumber ?? "");
  if (email !== undefined) formData.append("email", email ?? "");
  if (roleCode !== undefined) formData.append("roleCode", roleCode ?? "");
  if (password !== undefined) formData.append("password", password ?? "");
  if (file) {
    formData.append("file", file);
  } else {
    formData.append("file", new Blob([]), "");
  }

  return await api.post("/user", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
}

export async function deleteUser(id) {
  return await api.del(`/user/${id}`);
}

export async function preBorrow(id) {
  return await api.post("/pre-borrow", { id });
}

export async function preBorrowList() {
  return await api.get("/pre-borrow/list");
}

export async function preBorrowDelete(id) {
  return await api.del(`/pre-borrow/${id}`);
}

export async function borrowBooks(ids) {
  return await api.post(`/borrow`, { id: ids });
}

export async function getBorrowList({
  isWaiteToConfirmReturn,
  isWaitToConfirmation,
  isBorrowingAdmin,
  isBorrowing,
  isOverdue,
  isBorrowingNotUser,
  isReturn,
  fullName,
  name,
  category,
  language,
  page,
  size,
}) {
  return await api.post(`/borrow/list`, {
    isWaiteToConfirmReturn: !!isWaiteToConfirmReturn,
    isWaitToConfirmation: !!isWaitToConfirmation,
    isBorrowingAdmin: !!isBorrowingAdmin,
    isBorrowing: !!isBorrowing,
    isOverdue: !!isOverdue,
    isBorrowingNotUser: !!isBorrowingNotUser,
    isReturn: !!isReturn,
    fullName: fullName ?? "",
    name: name ?? "",
    category: category ?? "",
    language: language ?? "",
    page: Number.isFinite(page) ? page : 0,
    size: Number.isFinite(size) ? size : 10,
  });
}

export async function getBorrowDetail(code) {
  return await api.get(`/borrow/${code}`);
}

export async function returnBorrow(code) {
  return await api.post(`/book/return/${code}`);
}

export async function getAdminBorrowList({
  isWaiteToConfirmReturn,
  isWaitToConfirmation,
  isBorrowingAdmin,
  isBorrowing,
  isOverdue,
  isBorrowingNotUser,
  isReturn,
  fullName,
  name,
  category,
  language,
  page,
  size,
}) {
  return await api.post(`/admin/borrow/list`, {
    isWaiteToConfirmReturn: !!isWaiteToConfirmReturn,
    isWaitToConfirmation: !!isWaitToConfirmation,
    isBorrowingAdmin: !!isBorrowingAdmin,
    isBorrowing: !!isBorrowing,
    isOverdue: !!isOverdue,
    isBorrowingNotUser: !!isBorrowingNotUser,
    isReturn: !!isReturn,
    fullName: fullName ?? "",
    name: name ?? "",
    category: category ?? "",
    language: language ?? "",
    page: Number.isFinite(page) ? page : 0,
    size: Number.isFinite(size) ? size : 10,
  });
}

// Librarian confirm borrow ticket
export async function confirmBorrowTicket(ticketId) {
  try {
    const res = await api.post(
      `/librarian/confirm/${encodeURIComponent(ticketId)}`
    );
    return res?.data ?? res;
  } catch (e) {
    // chuẩn hóa lỗi trả về giống các API khác
    return (
      e?.response?.data || {
        statusCode: 0,
        message: e?.message || "Lỗi xác nhận phiếu",
      }
    );
  }
}

// Librarian confirm return ticket
export async function confirmReturnTicket(ticketId) {
  try {
    const res = await api.post(
      `/librarian/return/${encodeURIComponent(ticketId)}`
    );
    return res?.data ?? res;
  } catch (e) {
    // chuẩn hóa lỗi trả về giống các API khác
    return (
      e?.response?.data || {
        statusCode: 0,
        message: e?.message || "Lỗi xác nhận trả sách",
      }
    );
  }
}

// Get total users for admin dashboard
export async function getTotalUsers() {
  try {
    const res = await api.post("/admin/dashboard/total-user", {});
    console.log("[getTotalUsers] Response:", res);
    console.log("[getTotalUsers] Data:", res?.data);
    // Trả về toàn bộ response object để Dashboard có thể check statusCode
    return res;
  } catch (e) {
    console.error("[getTotalUsers] Error:", e);
    console.error("[getTotalUsers] Error response:", e?.response);
    console.error("[getTotalUsers] Error data:", e?.response?.data);
    // chuẩn hóa lỗi trả về giống các API khác
    return (
      e?.response?.data || {
        statusCode: 0,
        message: e?.message || "Lỗi lấy tổng số người dùng",
        data: 0,
      }
    );
  }
}

// Get total books for admin dashboard
export async function getTotalBooks() {
  try {
    const res = await api.post("/admin/dashboard/total-book", {});
    console.log("[getTotalBooks] Response:", res);
    console.log("[getTotalBooks] Data:", res?.data);
    // Trả về toàn bộ response object để Dashboard có thể check statusCode
    return res;
  } catch (e) {
    console.error("[getTotalBooks] Error:", e);
    console.error("[getTotalBooks] Error response:", e?.response);
    console.error("[getTotalBooks] Error data:", e?.response?.data);
    // chuẩn hóa lỗi trả về giống các API khác
    return (
      e?.response?.data || {
        statusCode: 0,
        message: e?.message || "Lỗi lấy tổng số sách",
        data: 0,
      }
    );
  }
}

// Get total librarians for admin dashboard
export async function getTotalLibrarians() {
  try {
    const res = await api.post("/admin/dashboard/total-librarian", {});
    console.log("[getTotalLibrarians] Response:", res);
    console.log("[getTotalLibrarians] Data:", res?.data);
    // Trả về toàn bộ response object để Dashboard có thể check statusCode
    return res;
  } catch (e) {
    console.error("[getTotalLibrarians] Error:", e);
    console.error("[getTotalLibrarians] Error response:", e?.response);
    console.error("[getTotalLibrarians] Error data:", e?.response?.data);
    // chuẩn hóa lỗi trả về giống các API khác
    return (
      e?.response?.data || {
        statusCode: 0,
        message: e?.message || "Lỗi lấy tổng số thủ thư",
        data: 0,
      }
    );
  }
}

// Get total borrow for admin dashboard
export async function getTotalBorrow() {
  try {
    const res = await api.post("/admin/dashboard/total-borrow", {});
    console.log("[getTotalBorrow] Response:", res);
    console.log("[getTotalBorrow] Data:", res?.data);
    // Trả về toàn bộ response object để Dashboard có thể check statusCode
    return res;
  } catch (e) {
    console.error("[getTotalBorrow] Error:", e);
    console.error("[getTotalBorrow] Error response:", e?.response);
    console.error("[getTotalBorrow] Error data:", e?.response?.data);
    // chuẩn hóa lỗi trả về giống các API khác
    return (
      e?.response?.data || {
        statusCode: 0,
        message: e?.message || "Lỗi lấy tổng số sách đang mượn",
        data: 0,
      }
    );
  }
}

// Get total return for admin dashboard
export async function getTotalReturn() {
  try {
    const res = await api.post("/admin/dashboard/total-return", {});
    console.log("[getTotalReturn] Response:", res);
    console.log("[getTotalReturn] Data:", res?.data);
    // Trả về toàn bộ response object để Dashboard có thể check statusCode
    return res;
  } catch (e) {
    console.error("[getTotalReturn] Error:", e);
    console.error("[getTotalReturn] Error response:", e?.response);
    console.error("[getTotalReturn] Error data:", e?.response?.data);
    // chuẩn hóa lỗi trả về giống các API khác
    return (
      e?.response?.data || {
        statusCode: 0,
        message: e?.message || "Lỗi lấy tổng số sách đã trả",
        data: 0,
      }
    );
  }
}

// Lấy danh sách sách quá hạn (admin)
export async function getOverdueBooks({
  fullName = "",
  name = "",
  category = "",
  language = "",
  page = 0,
  size = 10,
} = {}) {
  try {
    const res = await api.post("/admin/borrow/list", {
      isWaitToConfirmation: false,
      isBorrowingAdmin: false,
      isBorrowing: false,
      isOverdue: true,
      isWaiteToConfirmReturn: false,
      isBorrowingNotUser: true,
      isReturn: false,
      fullName,
      name,
      category,
      language,
      page: Number.isFinite(page) ? page : 0,
      size: Number.isFinite(size) ? size : 10,
    });
    return res?.data ?? res;
  } catch (e) {
    return (
      e?.response?.data || {
        statusCode: 0,
        message: e?.message || "Lỗi lấy danh sách sách quá hạn",
        data: [],
      }
    );
  }
}
