// src/components/Logo.js
import React from 'react';

const Logo = () => {
  return (
    <div className="flex items-center space-x-3 group cursor-pointer">
      {/* Logo Image */}
      <div className="relative">
        <img 
          src="./logo.svg" 
          alt="due.health logo" 
          className="h-20 w-auto transform group-hover:scale-110 transition-all duration-300 filter group-hover:brightness-110"
        />

      </div>
    </div>
  );
};

export default Logo;