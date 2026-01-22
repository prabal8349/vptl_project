import React from 'react';

const Button = ({ children, variant = 'primary', onClick, className = '' }) => {
  const variants = {
    primary: 'bg-primary-600 hover:bg-primary-700 text-white',
    secondary: 'border-2 border-white text-white hover:bg-white hover:text-primary-700',
    outline: 'border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white'
  };

  return (
    <button
      onClick={onClick}
      className={`px-8 py-3 rounded-lg font-semibold transition shadow-lg ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
