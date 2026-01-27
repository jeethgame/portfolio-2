import React from 'react';
import { cn } from '../../lib/utils';
import { useSound } from '../../context/SoundContext';
import { motion } from 'framer-motion';

const Button3D = ({
  children,
  variant = "primary",
  size = "md",
  className,
  disabled = false,
  onClick,
  ...props
}) => {
  const { playClick, playHover } = useSound();
  const [position, setPosition] = React.useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * 0.2; // Magnetic pull strength
    const y = (clientY - (top + height / 2)) * 0.2;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const baseStyles = "relative font-semibold rounded-lg transition-all overflow-hidden group";

  const variants = {
    primary: "bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg shadow-cyan-500/25 border border-cyan-400/30",
    secondary: "bg-gray-800 text-white border border-gray-600 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-400/25",
    outline: "bg-transparent border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };

  const handleClick = (e) => {
    if (!disabled) {
      playClick();
      onClick && onClick(e);
    }
  };

  return (
    <motion.button
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        className
      )}
      disabled={disabled}
      onClick={handleClick}
      onMouseEnter={() => !disabled && playHover()}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 120, damping: 14 }}
      {...props}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
      <span className="relative z-10">
        {children}
      </span>
    </motion.button>
  );
};
export default Button3D;