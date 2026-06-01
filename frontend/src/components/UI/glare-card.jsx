import React, { useRef } from "react";
import { cn } from "../../lib/utils";

export const GlareCard = ({ children, className }) => {
  const cardRef = useRef(null);
  const frameRef = useRef(null);

  const handleMouseMove = (event) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const x = px * 100;
    const y = py * 100;
    const rotateX = (0.5 - py) * 12;
    const rotateY = (px - 0.5) * 12;
    const shadowX = (0.5 - px) * 22;
    const shadowY = (0.5 - py) * 28;

    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      if (!cardRef.current) return;
      cardRef.current.style.setProperty("--glare-x", `${x}%`);
      cardRef.current.style.setProperty("--glare-y", `${y}%`);
      cardRef.current.style.setProperty("--glare-opacity", "1");
      cardRef.current.style.setProperty("--tilt-x", `${rotateX.toFixed(2)}deg`);
      cardRef.current.style.setProperty("--tilt-y", `${rotateY.toFixed(2)}deg`);
      cardRef.current.style.setProperty("--tilt-shadow-x", `${shadowX.toFixed(2)}px`);
      cardRef.current.style.setProperty("--tilt-shadow-y", `${shadowY.toFixed(2)}px`);
    });
  };

  const handleMouseLeave = () => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    if (!cardRef.current) return;
    cardRef.current.style.setProperty("--glare-opacity", "0");
    cardRef.current.style.setProperty("--tilt-x", "0deg");
    cardRef.current.style.setProperty("--tilt-y", "0deg");
    cardRef.current.style.setProperty("--tilt-shadow-x", "8px");
    cardRef.current.style.setProperty("--tilt-shadow-y", "8px");
  };

  return (
    <div
      ref={cardRef}
      className={cn(
        "group relative overflow-hidden border-2 border-ink bg-ink shadow-paper-lg",
        className
      )}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        "--glare-x": "50%",
        "--glare-y": "50%",
        "--glare-opacity": 0,
        "--tilt-x": "0deg",
        "--tilt-y": "0deg",
        "--tilt-shadow-x": "8px",
        "--tilt-shadow-y": "8px",
      }}
    >
      <div className="relative z-10 h-full w-full">{children}</div>
      <div
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        style={{
          opacity: "var(--glare-opacity)",
          background: "radial-gradient(circle at var(--glare-x) var(--glare-y), rgba(255,255,255,0.54), rgba(255,255,255,0.18) 18%, transparent 42%)",
          mixBlendMode: "screen",
        }}
      />
      <div className="pointer-events-none absolute inset-0 z-30 bg-gradient-to-br from-white/18 via-transparent to-black/28 opacity-70" />
    </div>
  );
};
