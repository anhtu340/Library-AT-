import React from 'react';
import Logo from '../../components/ui/Logo';

const Register = ({ onSwitchToLogin }) => {
  return (
    <div className="min-h-screen flex w-full">
      <div className="flex-1 bg-black rounded-r-8xl flex flex-col items-center justify-center p-8">
        <Logo className="text-white mb-6" />
        <h2 className="text-3xl font-bold text-white text-center mb-4">
          Thư viện Anh Tú
        </h2>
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
            <Logo className="text-black" />
          </div>
          <p className="text-gray-500 mb-8">Cung cấp thông tin để đăng ký</p>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <input
              type="text"
              placeholder="Tên"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
            />
            <input
              type="text"
              placeholder="Họ"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
            />
            <input
              type="tel"
              placeholder="Số điện thoại"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
            />
            <input
              type="password"
              placeholder="Mật khẩu"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
            />
            <input
              type="password"
              placeholder="Nhập lại mật khẩu"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
            />
          </div>
          
          <button className="w-full bg-black text-white py-3 rounded-xl font-medium hover:bg-gray-800 transition-colors">
            Đăng ký
          </button>
        </div>
      </div>
    </div>
  );
};

export default Register;
