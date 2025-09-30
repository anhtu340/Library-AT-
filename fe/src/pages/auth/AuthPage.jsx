import React, { useState } from 'react';
import Login from './Login';
import Register from './Register';
import ForgotPassword from './ForgotPassword';
import OTPVerification from './OTPVerification';
import ResetPassword from './ResetPassword';

const AuthPage = ({ onLogin }) => {
  const [currentView, setCurrentView] = useState('login'); // 'login', 'register', 'forgot-password', 'otp-verification', 'reset-password'
  const [userEmail, setUserEmail] = useState('');

  const handleForgotPassword = () => {
    setCurrentView('forgot-password');
  };

  const handleSendOTP = (email) => {
    setUserEmail(email);
    setCurrentView('otp-verification');
  };

  const handleBackToLogin = () => {
    setCurrentView('login');
  };

  const handleBackToForgotPassword = () => {
    setCurrentView('forgot-password');
  };

  const handleVerifyOTP = (otp) => {
    // Xử lý xác thực OTP
    console.log('Verifying OTP:', otp, 'for email:', userEmail);
    // Sau khi xác thực thành công, chuyển đến trang đặt lại mật khẩu
    setCurrentView('reset-password');
  };

  const handleResetPassword = (newPassword) => {
    // Xử lý đặt lại mật khẩu
    console.log('Resetting password for email:', userEmail, 'with new password');
    // Sau khi đặt lại thành công, chuyển về trang đăng nhập
    setCurrentView('login');
  };

  const handleLoginSuccess = (role = 'admin') => {
    // Xử lý đăng nhập thành công
    onLogin(role);
  };

  const handleBackToOTP = () => {
    setCurrentView('otp-verification');
  };

  return (
    <div className="min-h-screen flex w-full relative overflow-hidden">
      {/* Login View */}
      <div 
        className={`absolute inset-0 flex transition-transform duration-500 ease-in-out ${
          currentView === 'login' ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <Login 
          onSwitchToRegister={() => setCurrentView('register')}
          onForgotPassword={handleForgotPassword}
          onLoginSuccess={handleLoginSuccess}
        />
      </div>
      
      {/* Register View */}
      <div 
        className={`absolute inset-0 flex transition-transform duration-500 ease-in-out ${
          currentView === 'register' ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <Register onSwitchToLogin={() => setCurrentView('login')} />
      </div>

      {/* Forgot Password View */}
      <div 
        className={`absolute inset-0 flex transition-transform duration-500 ease-in-out ${
          currentView === 'forgot-password' ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <ForgotPassword 
          onBack={handleBackToLogin}
          onSendOTP={handleSendOTP}
        />
      </div>

      {/* OTP Verification View */}
      <div 
        className={`absolute inset-0 flex transition-transform duration-500 ease-in-out ${
          currentView === 'otp-verification' ? 'translate-x-0' : 'translate-x-full'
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
          currentView === 'reset-password' ? 'translate-x-0' : 'translate-x-full'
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
