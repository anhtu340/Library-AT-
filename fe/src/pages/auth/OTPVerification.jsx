import React, { useState } from "react";
import { message } from "antd";
import Logo from "../../components/ui/Logo";

const OTPVerification = ({ onBack, onVerifyOTP, email }) => {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const handleOtpChange = (value) => {
    const digitsOnly = value.replace(/\D/g, "");
    setOtp(digitsOnly.slice(0, 6));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    if (otp.length !== 6) {
      message.warning("Mã OTP phải gồm 6 chữ số");
      return;
    }

    setLoading(true);
    try {
      await onVerifyOTP(otp);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex w-full">
      {/* Left Panel - Light */}
      <div className="flex-1 bg-white rounded-l-8xl flex flex-col p-8">
        {/* Back Button - Top Right */}
        <div className="flex justify-start mb-8">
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
            <div className="flex items-center mb-8">
              <span className="text-sm text-gray-500">Gửi mã OTP</span>
            </div>
            
            <h1 className="text-3xl font-bold text-black text-center mb-8">
              Kiểm tra hòm thư
            </h1>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <p className="text-sm text-gray-600 mb-4">
                Nhập mã OTP được gửi tới email
                {email ? (
                  <span className="font-medium"> {email}</span>
                ) : null}
              </p>
              <input
                type="text"
                value={otp}
                onChange={(e) => handleOtpChange(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent text-center text-lg tracking-widest"
                placeholder="OTP"
                maxLength="6"
                disabled={loading}
                inputMode="numeric"
                pattern="[0-9]*"
              />
            </div>
            
            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white py-3 rounded-xl font-medium hover:bg-gray-800 transition-colors disabled:opacity-60"
            >
              {loading ? "Đang kiểm tra..." : "Xác nhận"}
            </button>
          </form>
          </div>
        </div>
      </div>

      {/* Right Panel - Dark */}
      <div className="flex-1 bg-black rounded-l-8xl flex flex-col items-center justify-center p-8">
        <Logo className="mb-6" />
        <p className="text-white text-center text-sm leading-relaxed">
          "Cổng thông tin và mượn sách điện tử thông minh, hiện đại"
        </p>
      </div>
    </div>
  );
};

export default OTPVerification;
