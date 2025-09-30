import React from 'react';

const Logo = ({ className = "" }) => {
  return (
    <div className={`w-16 h-16 ${className}`}>
      <svg viewBox="0 0 64 64" className="w-full h-full">
        {/* Abstract circular logo design */}
        <circle cx="32" cy="20" r="8" fill="currentColor" opacity="0.8"/>
        <circle cx="20" cy="35" r="6" fill="currentColor" opacity="0.6"/>
        <circle cx="44" cy="35" r="6" fill="currentColor" opacity="0.6"/>
        <circle cx="32" cy="45" r="5" fill="currentColor" opacity="0.4"/>
        <circle cx="15" cy="25" r="4" fill="currentColor" opacity="0.5"/>
        <circle cx="49" cy="25" r="4" fill="currentColor" opacity="0.5"/>
        <circle cx="25" cy="50" r="3" fill="currentColor" opacity="0.3"/>
        <circle cx="39" cy="50" r="3" fill="currentColor" opacity="0.3"/>
      </svg>
    </div>
  );
};

export default Logo;
