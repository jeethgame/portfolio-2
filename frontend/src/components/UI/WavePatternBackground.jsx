import React from "react";
import { cn } from "@/lib/utils";

/**
 * WavePatternBackground Component (adapted from Uiverse.io by PriyanshSinghBisht)
 * Renders an animated, tiled wavy arch/ripple background.
 * Uses repeat radial gradients and seamless shifting translation keyframes.
 */
export default function WavePatternBackground({
  size = "100px",
  cInner = "rgba(173, 216, 230, 0.25)",  // Default semi-transparent ice-blue
  cOuter = "rgba(135, 206, 235, 0.15)",  // Default semi-transparent sky-blue
  cOuter2 = "transparent",                // Default blends into core background
  duration = "8s",                        // Smooth slower speed by default
  className = "",
  style = {},
}) {
  return (
    <div className={cn("absolute inset-0 w-full h-full pointer-events-none overflow-hidden", className)}>
      {/* Seamless local animation injection */}
      <style>{`
        @keyframes wave-pattern-move {
          from { background-position: 0 0; }
          to { background-position: var(--s) 0; }
        }
        .animate-wave-pattern {
          animation: wave-pattern-move var(--duration) infinite linear;
        }
      `}</style>

      <div
        style={{
          "--s": size,
          "--c-inner": cInner,
          "--c-outer": cOuter,
          "--c-outer2": cOuter2,
          "--duration": duration,
          background: "radial-gradient(circle at 50% 99%, transparent 10%, var(--c-inner) 10% 30%, var(--c-outer) 30% 60%, var(--c-outer2) 60% 100%, transparent 100%)",
          backgroundSize: "var(--s) var(--s)",
          ...style,
        }}
        className="absolute inset-0 w-full h-full z-0 animate-wave-pattern"
      />
    </div>
  );
}
