import React, { useState } from 'react';
import Logo from '../../components/ui/Logo';

const OTPVerification = ({ onBack, onVerifyOTP, email }) => {
  const [otp, setOtp] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Xử lý xác thực OTP
    onVerifyOTP(otp);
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
                Nhập mã OTP vào ô dưới đây
              </p>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent text-center text-lg tracking-widest"
                placeholder="OTP"
                maxLength="6"
              />
            </div>
            
            <button 
              type="submit"
              className="w-full bg-black text-white py-3 rounded-xl font-medium hover:bg-gray-800 transition-colors"
            >
              Xác nhận
            </button>
          </form>
          </div>
        </div>
      </div>

      {/* Right Panel - Dark */}
      <div className="flex-1 bg-black rounded-l-8xl flex flex-col items-center justify-center p-8">
        <Logo className="text-white mb-6" />
        <h2 className="text-3xl font-bold text-white text-center mb-4">
          Thư viện Anh Tú
        </h2>
        <p className="text-white text-center text-sm leading-relaxed">
          "Cổng thông tin và mượn sách điện tử thông minh, hiện đại"
        </p>
      </div>
    </div>
  );
};

export default OTPVerification;
