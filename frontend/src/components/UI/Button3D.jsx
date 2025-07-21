import React from 'react';
import { cn } from '../../lib/utils';

const Button3D = ({ 
  children, 
  variant = "primary", 
  size = "md", 
  className,
  disabled = false,
  onClick,
  ...props 
}) => {
  const baseStyles = "relative font-semibold rounded-lg transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden group";
  
  const variants = {
    primary: "bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg shadow-cyan-500/25 hover:shadow-xl hover:shadow-cyan-500/40 border border-cyan-400/30",
    secondary: "bg-gray-800 text-white border border-gray-600 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-400/25",
    outline: "bg-transparent border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };

  return (
    <button
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        className
      )}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
      <span className="relative z-10">
        {children}
      </span>
    </button>
  );
};

export default Button3D;