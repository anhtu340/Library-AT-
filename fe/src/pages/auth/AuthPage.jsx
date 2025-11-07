import React, { useState } from "react";
import { message } from "antd";
import Login from "./Login";
import Register from "./Register";
import ForgotPassword from "./ForgotPassword";
import OTPVerification from "./OTPVerification";
import ResetPassword from "./ResetPassword";
import {
  getCurrentUser,
  sendForgotPasswordOTP,
  verifyForgotPasswordOTP,
  resetForgotPassword,
} from "../../api/auth";

const ROLE_TO_PAGE = {
  USER: "borrow",
  LIBRARIAN: "librarian",
  ADMIN: "admin",
};

const AuthPage = ({ onLogin }) => {
  const [currentView, setCurrentView] = useState("login"); // 'login', 'register', 'forgot-password', 'otp-verification', 'reset-password'
  const [userEmail, setUserEmail] = useState("");

  const handleForgotPassword = () => {
    setCurrentView("forgot-password");
  };

  const handleSendOTP = async (email) => {
    if (!email) {
      message.warning("Vui lòng nhập email");
      return false;
    }

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      message.warning("Vui lòng nhập email hợp lệ");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      message.warning("Email không hợp lệ");
      return false;
    }

    const res = await sendForgotPasswordOTP(trimmedEmail);

    if (res?.statusCode === 1) {
      message.success(res?.message || "Đã gửi mã OTP tới email của bạn");
      setUserEmail(trimmedEmail);
      setCurrentView("otp-verification");
      return true;
    }

    message.error(res?.message || "Không thể gửi mã OTP. Vui lòng thử lại");
    return false;
  };

  const handleBackToLogin = () => {
    setCurrentView("login");
  };

  const handleBackToForgotPassword = () => {
    setCurrentView("forgot-password");
  };

  const handleVerifyOTP = async (otp) => {
    if (!userEmail) {
      message.error("Không tìm thấy email. Vui lòng gửi lại mã OTP");
      setCurrentView("forgot-password");
      return false;
    }

    const emailForReset = userEmail.trim();

    if (!emailForReset) {
      message.error("Email không hợp lệ. Vui lòng thực hiện lại bước gửi OTP");
      setCurrentView("forgot-password");
      return false;
    }

    const trimmedOtp = (otp || "").trim();
    if (!trimmedOtp) {
      message.warning("Vui lòng nhập mã OTP");
      return false;
    }

    const digitsOnly = trimmedOtp.replace(/\D/g, "");
    if (digitsOnly.length !== 6) {
      message.warning("Mã OTP phải gồm 6 chữ số");
      return false;
    }

    const res = await verifyForgotPasswordOTP({
      email: userEmail,
      otp: digitsOnly,
    });

    if (res?.statusCode === 1) {
      message.success(res?.message || "Xác thực OTP thành công");
      setCurrentView("reset-password");
      return true;
    }

    message.error(res?.message || "Mã OTP không hợp lệ");
    return false;
  };

  const handleResetPassword = async ({ newPassword, confirmPassword }) => {
    if (!userEmail) {
      message.error("Không tìm thấy email. Vui lòng gửi lại mã OTP");
      setCurrentView("forgot-password");
      return false;
    }

    const trimmedNew = (newPassword || "").trim();
    const trimmedConfirm = (confirmPassword || "").trim();

    if (!trimmedNew || !trimmedConfirm) {
      message.warning("Vui lòng nhập đầy đủ mật khẩu mới");
      return false;
    }

    if (trimmedNew !== trimmedConfirm) {
      message.error("Mật khẩu xác nhận không khớp");
      return false;
    }

    if (trimmedNew.length < 6) {
      message.warning("Mật khẩu phải có ít nhất 6 ký tự");
      return false;
    }

    const emailForReset = (userEmail || "").trim();

    if (!emailForReset) {
      message.error("Email không hợp lệ. Vui lòng thực hiện lại bước gửi OTP");
      setCurrentView("forgot-password");
      return false;
    }

    const res = await resetForgotPassword({
      email: emailForReset,
      newPassword: trimmedNew,
      confirmPassword: trimmedConfirm,
    });

    if (res?.statusCode === 1) {
      message.success(res?.message || "Đặt lại mật khẩu thành công");
      setCurrentView("login");
      setUserEmail("");
      return true;
    }

    message.error(res?.message || "Đặt lại mật khẩu thất bại");
    return false;
  };

  const handleLoginSuccess = async () => {
    // Sau khi login thành công, lấy thông tin user để xác định role và điều hướng
    try {
      const res = await getCurrentUser();
      console.log("AuthPage - getCurrentUser response:", res);

      if (res?.statusCode !== 1 || !res?.data) {
        message.error(res?.message || "Không lấy được thông tin người dùng");
        onLogin("borrow");
        return;
      }

      const userData = res.data;

      const code = (userData?.roleCode || "USER").toUpperCase();
      console.log("AuthPage - roleCode:", code);
      try {
        window.localStorage.setItem(
          "currentUser",
          JSON.stringify(userData || {})
        );
        console.log("AuthPage - Saved currentUser to localStorage:", userData);
      } catch (e) {
        console.error("AuthPage - Error saving to localStorage:", e);
      }
      const target = ROLE_TO_PAGE[code] || "borrow";
      console.log("AuthPage - Navigating to:", target);
      onLogin(target);
    } catch (e) {
      console.error("AuthPage - Error getting currentUser:", e);
      onLogin("borrow");
    }
  };

  const handleBackToOTP = () => {
    setCurrentView("otp-verification");
  };

  return (
    <div className="min-h-screen flex w-full relative overflow-hidden">
      {/* Login View */}
      <div
        className={`absolute inset-0 flex transition-transform duration-500 ease-in-out ${
          currentView === "login" ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Login
          onSwitchToRegister={() => setCurrentView("register")}
          onForgotPassword={handleForgotPassword}
          onLoginSuccess={handleLoginSuccess}
        />
      </div>

      {/* Register View */}
      <div
        className={`absolute inset-0 flex transition-transform duration-500 ease-in-out ${
          currentView === "register" ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <Register onSwitchToLogin={() => setCurrentView("login")} />
      </div>

      {/* Forgot Password View */}
      <div
        className={`absolute inset-0 flex transition-transform duration-500 ease-in-out ${
          currentView === "forgot-password"
            ? "translate-x-0"
            : "translate-x-full"
        }`}
      >
        <ForgotPassword onBack={handleBackToLogin} onSendOTP={handleSendOTP} />
      </div>

      {/* OTP Verification View */}
      <div
        className={`absolute inset-0 flex transition-transform duration-500 ease-in-out ${
          currentView === "otp-verification"
            ? "translate-x-0"
            : "translate-x-full"
        }`}
      >
        <OTPVerification
          onBack={handleBackToForgotPassword}
          onVerifyOTP={handleVerifyOTP}
          email={userEmail}
        />
      </div>

      {/* Reset Password View */}
      <div
        className={`absolute inset-0 flex transition-transform duration-500 ease-in-out ${
          currentView === "reset-password"
            ? "translate-x-0"
            : "translate-x-full"
        }`}
      >
        <ResetPassword
          onBack={handleBackToOTP}
          onResetPassword={handleResetPassword}
        />
      </div>
    </div>
  );
};

export default AuthPage;
