import React, { useState } from "react";
import { message } from "antd";
import Logo from "../../components/ui/Logo";

const ResetPassword = ({ onBack, onResetPassword }) => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    if (!newPassword || !confirmPassword) {
      message.warning("Vui lòng nhập đầy đủ mật khẩu");
      return;
    }

    if (newPassword !== confirmPassword) {
      message.error("Mật khẩu xác nhận không khớp");
      return;
    }

    if (newPassword.length < 6) {
      message.warning("Mật khẩu phải có ít nhất 6 ký tự");
      return;
    }

    setLoading(true);
    try {
      const success = await onResetPassword({
        newPassword,
        confirmPassword,
      });
      if (success) {
        setNewPassword("");
        setConfirmPassword("");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex w-full">
      {/* Left Panel - Dark */}
      <div className="flex-1 bg-black rounded-r-8xl flex flex-col items-center justify-center p-8">
        <Logo className="mb-6" />
        <p className="text-white text-center text-sm leading-relaxed">
          "Cổng thông tin và mượn sách điện tử thông minh, hiện đại"
        </p>
      </div>

      {/* Right Panel - Light */}
      <div className="flex-1 bg-white flex flex-col p-8">
        {/* Back Button - Top Right */}
        <div className="flex justify-end mb-8">
          <button 
            onClick={onBack}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Quay lại
          </button>
        </div>

        {/* Main Content - Centered */}
        <div className="flex-1 flex items-center justify-center">
          <div className="w-full max-w-md">
            <h1 className="text-3xl font-bold text-black text-center mb-8">
              Đặt lại mật khẩu
            </h1>
            
            <p className="text-gray-600 text-center mb-8">
              Nhập mật khẩu mới
            </p>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                  placeholder="Mật khẩu mới"
                  required
                />
              </div>
              
              <div>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                  placeholder="Xác nhận mật khẩu mới"
                  required
                />
              </div>
              
              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-black text-white py-3 rounded-xl font-medium hover:bg-gray-800 transition-colors disabled:opacity-60"
              >
                {loading ? "Đang xử lý..." : "Đặt lại mật khẩu"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
