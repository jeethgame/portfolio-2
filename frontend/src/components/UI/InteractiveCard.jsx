import React, { useRef, useState } from "react";
import { cn } from "../../lib/utils";

export const InteractiveCard = ({
  children,
  className,
  tiltStrength = 8, // Max rotation degrees
}) => {
  const cardRef = useRef(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [glow, setGlow] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Relative mouse coordinate from -0.5 to 0.5
    const mouseX = (e.clientX - rect.left) / width - 0.5;
    const mouseY = (e.clientY - rect.top) / height - 0.5;

    // Calculate rotation: mouse Y controls rotation around X-axis, mouse X controls around Y-axis
    const rotX = -mouseY * tiltStrength;
    const rotY = mouseX * tiltStrength;

    // Calculate light reflection coordinate percentage (0 - 100)
    const glowX = ((e.clientX - rect.left) / width) * 100;
    const glowY = ((e.clientY - rect.top) / height) * 100;

    setRotate({ x: rotX, y: rotY });
    setGlow({ x: glowX, y: glowY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotate({ x: 0, y: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(800px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
        transition: isHovered
          ? "transform 0.08s cubic-bezier(0.25, 1, 0.5, 1)"
          : "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
      className={cn(
        "relative paper-card overflow-hidden will-change-transform",
        className
      )}
    >
      {isHovered && (
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-40 transition-opacity duration-300 mix-blend-overlay"
          style={{
            background: `radial-gradient(circle 180px at ${glow.x}% ${glow.y}%, rgba(255, 255, 255, 0.25), transparent 80%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full w-full">{children}</div>
    </div>
  );
};
export default InteractiveCard;
