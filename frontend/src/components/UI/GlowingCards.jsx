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
          "pointer-events-none absolute inset-0 z-0 border-2 transition-colors duration-300",
          isHovered ? "border-ink/20" : "border-transparent"
        )}
      />
      <div className="relative z-10 h-full w-full">{children}</div>
    </div>
  );
};
