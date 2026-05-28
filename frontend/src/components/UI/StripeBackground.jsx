import React from "react";
import { cn } from "@/lib/utils";

/**
 * StripeBackground Component (adapted from Uiverse.io by lautyYT)
 * Renders a bold repeating diagonal stripe background pattern.
 * Supports static or seamless sliding marquee animation.
 */
export default function StripeBackground({
  color1 = "#0050fc",        // Main stripe color (Default: Electric Blue)
  color2 = "#0684fade",      // Alternating stripe color (Default: Sky/Indigo Blue)
  width = 20,                // Width of a single stripe block in pixels
  angle = "45deg",           // Diagonal rotation angle
  animate = false,           // Optional smooth diagonal marquee scrolling animation
  duration = "3s",           // Animation speed
  className = "",
  style = {},
}) {
  const doubleWidth = width * 2;

  return (
    <div className={cn("absolute inset-0 w-full h-full pointer-events-none overflow-hidden", className)}>
      {animate && (
        <style>{`
          @keyframes stripe-marquee {
            from { background-position: 0 0; }
            to { background-position: ${doubleWidth}px 0; }
          }
          .animate-stripe-scroll {
            animation: stripe-marquee var(--stripe-duration, 3s) infinite linear;
          }
        `}</style>
      )}

      <div
        style={{
          "--stripe-duration": duration,
          background: `repeating-linear-gradient(${angle}, ${color1}, ${color1} ${width}px, ${color2} ${width}px, ${color2} ${doubleWidth}px)`,
          backgroundSize: animate ? `${doubleWidth}px auto` : "auto",
          ...style,
        }}
        className={cn(
          "absolute inset-0 w-full h-full z-0",
          animate && "animate-stripe-scroll"
        )}
      />
    </div>
  );
}
