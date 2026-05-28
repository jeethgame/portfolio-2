import React from "react";

function Placeholder({ size = 20 }) {
  const widthSpread = 20;
  const heightSpread = 10;
  return (
    <div
      style={{
        // +1 to account for the border
        width: `${widthSpread * size + 1}px`,
        height: `${heightSpread * size + 1}px`,
      }}
      className="flex max-h-full max-w-full items-center justify-center pointer-events-none"
    >
      <div className="rounded border-2 border-ink bg-paper text-ink px-4 py-2 font-label text-xs shadow-paper-sm">
        Grid backdrop active
      </div>
    </div>
  );
}

/**
 * Grid Component (adapted from Animata Design)
 * Dynamically renders an engineering grid pattern that automatically
 * aligns with the Graphite Paper / Midnight Matrix design tokens.
 */
export default function Grid({
  color = "var(--border-thin)",
  size = 28, // Matches our native --grid-size
  children,
  className = "",
  style = {},
}) {
  return (
    <div
      style={{
        backgroundImage: `linear-gradient(${color} 1px, transparent 1px), linear-gradient(to right, ${color} 1px, transparent 1px)`,
        backgroundSize: `${size}px ${size}px`,
        ...style,
      }}
      className={`relative w-full h-full ${className}`}
    >
      {children}
    </div>
  );
}
