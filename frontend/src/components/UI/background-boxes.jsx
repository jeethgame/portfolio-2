import React from "react";
import { cn } from "@/lib/utils";

export function Boxes({ className = "" }) {
  const rows = Array.from({ length: 18 });
  const cols = Array.from({ length: 52 });
  const colors = ["#00FF41", "#0A66C2", "#EC4899", "#A855F7", "#FFA116", "#22D3EE"];

  return (
    <div
      className={cn(
        "absolute inset-0 grid opacity-80",
        className
      )}
      style={{
        gridTemplateColumns: `repeat(${cols.length}, minmax(22px, 1fr))`,
        gridTemplateRows: `repeat(${rows.length}, minmax(22px, 1fr))`,
      }}
      aria-hidden
    >
      {rows.map((_, rowIndex) => (
        cols.map((_, colIndex) => (
          <div
            key={`${rowIndex}-${colIndex}`}
            className="border transition-colors duration-500"
            style={{
              "--box-color": colors[(rowIndex * 3 + colIndex) % colors.length],
              animation: "box-color-pulse 7s linear infinite",
              animationDelay: `${(rowIndex * 0.18 + colIndex * 0.09).toFixed(2)}s`,
            }}
          />
        ))
      ))}
      <style>{`
        @keyframes box-color-pulse {
          0%, 60%, 100% {
            background-color: transparent;
            border-color: rgba(17, 17, 17, 0.10);
          }
          64% {
            background-color: color-mix(in srgb, var(--box-color) 24%, transparent);
            border-color: color-mix(in srgb, var(--box-color) 78%, transparent);
          }
          68% {
            background-color: transparent;
            border-color: rgba(17, 17, 17, 0.16);
          }
        }
      `}</style>
    </div>
  );
}
