import { api } from "./axiosCustom";

export async function login(email, password) {
  const payload = { email, password };
  const res = await api.post("/authentication/login", payload);
  // Kỳ vọng schema: { statusCode, message, data: { token } }
  const token = res?.data?.token;
  if (token) {
    window.localStorage.setItem("accessToken", token);
  }
  return res;
}

export async function register({
  firstName,
  lastName,
  phoneNumber,
  email,
  password,
  confirmPassword,
}) {
  const payload = {
    firstName,
    lastName,
    phoneNumber,
    email,
    password,
    confirmPassword,
  };
  const res = await api.post("/authentication/register", payload);
  // Một số API có thể trả token sau đăng ký
  const token = res?.data?.token;
  if (token) {
    window.localStorage.setItem("accessToken", token);
  }
  return res;
}

export async function logout() {
  const res = await api.post("/authentication/logout");
  return res;
}

export async function sendForgotPasswordOTP(email) {
  try {
    const res = await api.post("/user/forgot-password-1", { email });
    return res;
  } catch (e) {
    if (e?.data) {
      return e.data;
    }
    return { statusCode: 0, message: e?.message || "Gửi OTP thất bại" };
  }
}

export async function verifyForgotPasswordOTP({ email, otp }) {
  try {
    const res = await api.post("/user/valid-otp", { email, otp });
    return res;
  } catch (e) {
    if (e?.data) {
      return e.data;
    }
    return { statusCode: 0, message: e?.message || "OTP không hợp lệ" };
  }
}

export async function resetForgotPassword({
  email,
  newPassword,
  confirmPassword,
}) {
  try {
    const res = await api.post("/user/forgot-password-2", {
      email,
      newPassword,
      confirmPassword,
    });
    return res;
  } catch (e) {
    if (e?.data) {
      return e.data;
    }
    return {
      statusCode: 0,
      message: e?.message || "Đặt lại mật khẩu thất bại",
    };
  }
}

// Lấy thông tin tài khoản đang đăng nhập
export async function getCurrentUser({ persist = true } = {}) {
  try {
    const res = await api.get("/user");
    const statusCode = res?.statusCode ?? 0;
    const message = res?.message ?? "";
    const data = res?.data ?? null;

    if (persist && statusCode === 1 && data) {
      try {
        window.localStorage.setItem("currentUser", JSON.stringify(data));
      } catch (storageError) {
        // eslint-disable-next-line no-console
        console.error(
          "[getCurrentUser] Failed to persist currentUser:",
          storageError
        );
      }
    }

    return { statusCode, message, data };
  } catch (e) {
    const errorPayload = e?.data ||
      e?.response?.data || {
        statusCode: 0,
        message: e?.message || "Lấy thông tin người dùng thất bại",
      };

    if (persist) {
      window.localStorage.removeItem("currentUser");
    }

    return errorPayload;
  }
}

export async function updateCurrentUserProfile({
  id,
  firstName,
  lastName,
  phoneNumber,
  email,
  roleCode,
  password,
  file,
}) {
  try {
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

    const res = await api.post("/user", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res;
  } catch (e) {
    if (e?.data) return e.data;
    if (e?.response?.data) return e.response.data;
    return {
      statusCode: 0,
      message: e?.message || "Cập nhật thông tin cá nhân thất bại",
    };
  }
}
