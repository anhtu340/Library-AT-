import React, { useState } from "react";
import Logo from "../../components/ui/Logo";
import { register as registerApi } from "../../api/auth";
import { message } from "antd";

const Register = ({ onSwitchToLogin }) => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    setError("");
    const emailTrimmed = email.trim();
    const phoneTrimmed = phoneNumber.trim();
    if (
      !firstName ||
      !lastName ||
      !phoneTrimmed ||
      !emailTrimmed ||
      !password ||
      !confirmPassword
    ) {
      setError("Vui lòng nhập đầy đủ thông tin");
      return;
    }
    // Validate password ít nhất 6 ký tự
    if (password.length < 6) {
      setError("Mật khẩu phải có ít nhất 6 ký tự");
      return;
    }
    if (password !== confirmPassword) {
      setError("Mật khẩu xác nhận không khớp");
      return;
    }
    // Validate email cơ bản
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(emailTrimmed)) {
      setError("Email không hợp lệ");
      return;
    }
    // Validate số điện thoại VN: bắt đầu bằng 0 và 10-11 chữ số
    const phoneRegex = /^0\d{9,10}$/;
    if (!phoneRegex.test(phoneTrimmed)) {
      setError("Số điện thoại không hợp lệ");
      return;
    }
    try {
      setLoading(true);
      const res = await registerApi({
        firstName,
        lastName,
        phoneNumber: phoneTrimmed,
        email: emailTrimmed,
        password,
        confirmPassword,
      });
      if (res?.statusCode === 1) {
        message.success(res?.message || "Đăng ký thành công");
        onSwitchToLogin?.();
      } else {
        message.error(res?.message || "Đăng ký thất bại");
      }
    } catch (e) {
      message.error(e?.message || "Đăng ký thất bại");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex w-full">
      <div className="flex-1 bg-black rounded-r-8xl flex flex-col items-center justify-center p-8">
        <Logo className="mb-6" />
        <p className="text-white text-center mb-8">
          Đã có mật khẩu? Đăng nhập ngay
        </p>
        <button
          onClick={onSwitchToLogin}
          className="w-full max-w-xs bg-transparent border-2 border-white text-white py-3 rounded-xl font-medium hover:bg-white hover:text-black transition-colors"
        >
          Đăng nhập
        </button>
      </div>

      <div className="flex-1 bg-white flex items-center justify-center p-8">
        <div className="w-full max-w-2xl">
          <div className="flex items-center mb-4">
            <h1 className="text-3xl font-bold text-black mr-4">Đăng ký</h1>
            <Logo />
          </div>
          <p className="text-gray-500 mb-8">Cung cấp thông tin để đăng ký</p>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <input
              type="text"
              placeholder="Tên"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
            <input
              type="text"
              placeholder="Họ"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
            <input
              type="tel"
              placeholder="Số điện thoại"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
            />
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
            <input
              type="password"
              placeholder="Nhập lại mật khẩu"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>
          {error ? (
            <div className="text-red-600 text-sm mb-3">{error}</div>
          ) : null}

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-black text-white py-3 rounded-xl font-medium hover:bg-gray-800 transition-colors disabled:opacity-60"
          >
            Đăng ký
          </button>
        </div>
      </div>
    </div>
  );
};

export default Register;
