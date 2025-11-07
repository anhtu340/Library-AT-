import axios from "axios";
import { message } from "antd";

// Base URL lấy từ môi trường Vite, fallback sang "http://localhost:8080"
const BASE_URL = import.meta?.env?.VITE_API_BASE_URL || "http://localhost:8080";

// Hàm lấy token tập trung (có thể chỉnh sửa theo dự án)
function getAccessToken() {
  // Ưu tiên localStorage, sau đó sessionStorage
  return (
    window.localStorage.getItem("accessToken") ||
    window.sessionStorage.getItem("accessToken") ||
    null
  );
}

export const http = axios.create({
  baseURL: BASE_URL,
  timeout: 20000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  // Với credential nếu BE yêu cầu cookie
  withCredentials: false,
});

// Request interceptor: gắn Bearer token nếu có
http.interceptors.request.use(
  (config) => {
    const token = getAccessToken();
    if (token) {
      // Không ghi đè nếu đã có sẵn Authorization
      if (!config.headers?.Authorization) {
        // eslint-disable-next-line no-param-reassign
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: chuẩn hoá dữ liệu và lỗi
http.interceptors.response.use(
  (response) => {
    // Trả về trực tiếp phần data nếu tồn tại
    return response?.data !== undefined ? response.data : response;
  },
  (error) => {
    // Chuẩn hoá object lỗi để dễ dùng ở UI
    const status = error?.response?.status;
    const data = error?.response?.data;
    const errorMessage =
      data?.message || data?.error || error?.message || "Đã có lỗi xảy ra";

    // Xử lý 401 Unauthorized: xóa token và chuyển về trang login
    if (status === 401) {
      // Xóa token khỏi storage
      window.localStorage.removeItem("accessToken");
      window.sessionStorage.removeItem("accessToken");

      // Hiển thị thông báo (ưu tiên message từ server nếu có)
      message.error(
        data?.message || "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại."
      );

      // Chuyển về trang login (sử dụng window.navigateTo từ App.jsx)
      if (window.navigateTo) {
        window.navigateTo("auth");
      } else {
        // Fallback: redirect bằng window.location nếu không có navigateTo
        window.location.href = "/";
      }
      // Trả về lỗi đã được đánh dấu là đã xử lý 401 để tránh hiển thị trùng
      return Promise.reject({
        status,
        data,
        message: errorMessage,
        raw: error,
        handled401: true,
      });
    }

    return Promise.reject({ status, data, message: errorMessage, raw: error });
  }
);

// Các hàm tiện ích gọi API
export const api = {
  get: (url, config) => http.get(url, config),
  post: (url, body, config) => http.post(url, body, config),
  put: (url, body, config) => http.put(url, body, config),
  patch: (url, body, config) => http.patch(url, body, config),
  del: (url, config) => http.delete(url, config),
};

export default http;
