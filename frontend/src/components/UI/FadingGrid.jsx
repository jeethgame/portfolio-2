import React from "react";
import { cn } from "@/lib/utils";

/**
 * FadingGrid Component
 * Renders a radial-masked, fading background grid.
 * Fades out smoothly from the top center towards the edges and bottom.
 * Fully theme-responsive (using var(--border-thin) by default).
 */
export default function FadingGrid({
  color = "var(--border-thin)", // Matches your active portfolio light/dark modes
  sizeX = 20,                  // Grid cell width
  sizeY = 30,                  // Grid cell height
  className = "",
  maskOverride,                // Option to override mask-image properties
}) {
  const mask = maskOverride || "radial-gradient(ellipse 70% 60% at 50% 0%, #000 60%, transparent 100%)";

  return (
    <div className={cn("absolute inset-0 w-full h-full pointer-events-none overflow-hidden", className)}>
      <div
        style={{
          backgroundImage: `linear-gradient(to right, ${color} 1px, transparent 1px), linear-gradient(to bottom, ${color} 1px, transparent 1px)`,
          backgroundSize: `${sizeX}px ${sizeY}px`,
          WebkitMaskImage: mask,
          maskImage: mask,
        }}
        className="absolute inset-0 w-full h-full z-0 opacity-80"
      />
    </div>
  );
}
