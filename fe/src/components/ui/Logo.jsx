import React from 'react';

const Logo = ({ className = "" }) => {
  return (
    <div className={`w-38 h-3838 ${className}`}>
      <img 
        src="/image/logo.png" 
        alt="Thư viện Anh Tú" 
        className="w-full h-full object-contain"
      />
    </div>
  );
};

export default Logo;
