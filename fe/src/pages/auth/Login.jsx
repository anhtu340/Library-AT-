import React, { useState } from "react";
import { message } from "antd";
import Logo from "../../components/ui/Logo";
import { login } from "../../api/auth";

const Login = ({ onSwitchToRegister, onForgotPassword, onLoginSuccess }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      message.warning("Vui lòng nhập email và mật khẩu");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      message.warning("Email không hợp lệ");
      return;
    }
    try {
      setLoading(true);
      const res = await login(trimmedEmail, password);
      const resMessage =
        res?.message ||
        (res?.statusCode === 1
          ? "Đăng nhập thành công"
          : "Đăng nhập thất bại");

      if (res?.statusCode === 1) {
        message.success(resMessage);
        // Nếu cần truyền dữ liệu ra ngoài
        onLoginSuccess?.(res);
      } else {
        message.error(resMessage);
      }
    } catch (e) {
      const errorMessage = e?.message || "Đăng nhập thất bại";
      if (!e?.handled401) {
        message.error(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex w-full">
      <div className="flex-1 bg-white flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <h1 className="text-3xl font-bold text-black text-center mb-2">
            Chào mừng trở lại !!
          </h1>
          <p className="text-gray-500 text-center mb-8">
            Điền thông tin để đăng nhập
          </p>

          <div className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="Mật khẩu"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <div className="text-left">
              <button
                onClick={onForgotPassword}
                className="text-black text-sm hover:underline bg-transparent border-none cursor-pointer"
              >
                Quên mật khẩu?
              </button>
            </div>
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full bg-black text-white py-3 rounded-xl font-medium hover:bg-gray-800 transition-colors disabled:opacity-60"
            >
              {loading ? "Đang đăng nhập..." : "Đăng nhập"}
            </button>

            {/* Debug Navigation */}
            {/* <div className="mt-4 p-2 bg-gray-100 rounded-lg">
              <p className="text-xs text-gray-600 mb-2">Debug Navigation:</p>
              <button
                onClick={() => window.navigateTo("admin")}
                className="text-xs bg-blue-500 text-white px-2 py-1 rounded mr-2"
              >
                Go to Admin
              </button>
            </div> */}
          </div>
        </div>
      </div>

      <div className="flex-1 bg-black rounded-l-8xl flex flex-col items-center justify-center p-8">
        <Logo className="mb-6" />
        <p className="text-white text-center mb-8">
          Bạn là người mới? Tạo tài khoản ngay
        </p>
        <button
          onClick={onSwitchToRegister}
          className="w-full max-w-xs bg-transparent border-2 border-white text-white py-3 rounded-xl font-medium hover:bg-white hover:text-black transition-colors"
        >
          Đăng ký
        </button>
      </div>
    </div>
  );
};

export default Login;
