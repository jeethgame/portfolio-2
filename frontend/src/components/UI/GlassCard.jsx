import React from 'react';
import { cn } from '../../lib/utils';

const GlassCard = ({
  children,
  className = "",
  hover = false,
  glow = false,
  onClick,
  ...props
}) => {
  return (
    <div
      className={`
        relative overflow-hidden rounded-xl
        bg-black/40 backdrop-blur-2xl border border-white/10
        transition-all duration-300
        ${hover ? 'hover:bg-white/5 hover:border-white/20 hover:scale-[1.02] hover:shadow-2xl hover:shadow-cyan-500/10' : ''}
        ${glow ? 'shadow-lg shadow-cyan-500/5' : ''}
        ${className}
      `}
      onClick={onClick}
      {...props}
    >
      {glow && (
        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/5 via-purple-500/5 to-cyan-500/5 opacity-50" />
      )}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default GlassCard;