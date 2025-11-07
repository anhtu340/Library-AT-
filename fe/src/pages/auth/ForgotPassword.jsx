import React, { useState } from 'react';
import { message } from 'antd';
import Logo from '../../components/ui/Logo';

const ForgotPassword = ({ onBack, onSendOTP }) => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      message.warning('Vui lòng nhập email');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      message.warning('Email không hợp lệ');
      return;
    }

    setLoading(true);
    try {
      await onSendOTP(trimmedEmail);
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
            BACK
          </button>
        </div>

        {/* Main Content - Centered */}
        <div className="flex-1 flex items-center justify-center">
          <div className="w-full max-w-md">
            <h1 className="text-3xl font-bold text-black text-center mb-8">
              Quên mật khẩu
            </h1>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nhập email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent text-gray-500"
                placeholder="Nhập email của bạn"
              />
            </div>
            
            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white py-3 rounded-xl font-medium hover:bg-gray-800 transition-colors disabled:opacity-60"
            >
              {loading ? 'Đang gửi...' : 'Đặt lại mật khẩu'}
            </button>
          </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
