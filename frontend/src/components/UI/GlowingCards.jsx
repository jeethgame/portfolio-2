import React, { useRef, useState } from "react";
import { cn } from "../../lib/utils";

export const GlowingCards = ({ children, className }) => {
  return (
    <div className={cn("grid gap-6", className)}>
      {children}
    </div>
  );
};

export const GlowingCard = ({
  children,
  className,
  glowColor = "rgba(17, 17, 17, 0.06)",
  borderColor = "rgba(17, 17, 17, 0.22)",
  ...props
}) => {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      {...props}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "relative overflow-hidden paper-card transition-all duration-300",
        className
      )}
    >
      <div
        className={cn(
          "pointer-events-none absolute inset-0 z-0 transition-opacity duration-300",
          isHovered ? "opacity-100" : "opacity-0"
        )}
        style={{
          background: `radial-gradient(260px circle at ${coords.x}px ${coords.y}px, ${glowColor}, transparent 72%)`,
        }}
      />
      <div
        className={cn(
          "pointer-events-none absolute inset-0 z-0 border-2 transition-all duration-300",
          isHovered ? "opacity-100" : "opacity-0"
        )}
        style={{
          borderColor,
          boxShadow: isHovered ? `inset 0 0 0 1px ${borderColor}, 0 0 22px ${glowColor}` : "none",
        }}
      />
      <div className="relative z-10 h-full w-full">{children}</div>
    </div>
  );
};
