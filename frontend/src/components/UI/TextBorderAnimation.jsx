import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * TextBorderAnimation Component
 * Renders a sliding underline that draws when the text scrolls into view.
 */
export default function TextBorderAnimation({
  text = "Programming",
  className = "",
  underlineClassName = "bg-ink",
  once = true,
}) {
  const rootRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isHoveredIn, setIsHoveredIn] = useState(false);
  const [isHoveredOut, setIsHoveredOut] = useState(false);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.unobserve(entry.target);
          return;
        }

        if (!once) {
          setIsVisible(false);
        }
      },
      { threshold: 0.45 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [once]);

  useEffect(() => {
    if (!isHoveredOut) return undefined;

    const timer = setTimeout(() => {
      setIsHoveredOut(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [isHoveredOut]);

  const handleHover = () => {
    setIsHoveredIn(true);
  };

  const handleHoverExit = () => {
    setIsHoveredIn(false);
    setIsHoveredOut(true);
  };

  return (
    <div
      ref={rootRef}
      onMouseEnter={handleHover}
      onMouseLeave={handleHoverExit}
      className="overflow-hidden inline-block select-none"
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
        <div
          className={cn(
            "absolute left-0 top-0 h-full w-full transition-transform duration-700 ease-out",
            underlineClassName,
            isVisible || isHoveredIn
              ? "translate-x-0 transform opacity-100"
              : "-translate-x-full transform opacity-0"
          )}
        />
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
