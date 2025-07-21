import React from 'react';
import { cn } from '../../lib/utils';

const GlassCard = ({ 
  children, 
  className, 
  hover = true, 
  glow = false,
  onClick,
  ...props 
}) => {
  return (
    <div
      className={cn(
        "relative rounded-xl border border-gray-700/50 bg-black/20 backdrop-blur-xl p-6",
        "shadow-lg shadow-black/20",
        hover && "transition-all duration-500 hover:border-cyan-400/50 hover:shadow-xl hover:shadow-cyan-400/10 hover:-translate-y-1",
        glow && "ring-1 ring-cyan-400/20 shadow-cyan-400/20",
        className
      )}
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