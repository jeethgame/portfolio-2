import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * TextBorderAnimation Component (adapted from Animata Design)
 * Renders a high-fidelity sliding underline animation on hover.
 * Integrates directly with the Graphite Paper & Midnight Matrix palette.
 */
export default function TextBorderAnimation({
  text = "Programming",
  className = "",
  underlineClassName = "bg-ink", // Uses the theme-aware design system ink
}) {
  const [isHoveredIn, setIsHoveredIn] = useState(false);
  const [isHoveredOut, setIsHoveredOut] = useState(false);

  const handleHover = () => {
    setIsHoveredIn(true);
  };

  const handleHoverExit = () => {
    setIsHoveredIn(false);
    setIsHoveredOut(true);
  };

  useEffect(() => {
    if (isHoveredOut) {
      const timer = setTimeout(() => {
        setIsHoveredOut(false);
      }, 300);

      return () => clearTimeout(timer);
    }
  }, [isHoveredOut]);

  return (
    <div
      onMouseEnter={handleHover}
      onMouseLeave={handleHoverExit}
      className="overflow-hidden inline-block cursor-pointer select-none"
      aria-hidden
    >
      <span
        className={cn(
          "text-xl xl:text-5xl font-headline font-bold text-ink uppercase tracking-tight",
          className
        )}
      >
        {text}
      </span>
      <div className="relative mt-1 h-0.5 w-full overflow-hidden">
        {/* Underline Slide-In */}
        <div
          className={cn(
            "absolute left-0 top-0 h-full w-full transition-transform duration-300",
            underlineClassName,
            isHoveredIn
              ? "translate-x-0 transform opacity-100"
              : "-translate-x-full transform opacity-0"
          )}
        />
        {/* Underline Slide-Out */}
        <div
          className={cn(
            "absolute left-0 top-0 h-full w-full translate-x-0 transform opacity-0 transition-transform duration-300",
            underlineClassName,
            isHoveredOut && "translate-x-full opacity-100"
          )}
        />
      </div>
    </div>
  );
}
