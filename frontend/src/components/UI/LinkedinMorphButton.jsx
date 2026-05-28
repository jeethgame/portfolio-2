import React from "react";
import { cn } from "@/lib/utils";

/**
 * LinkedinMorphButton Component (adapted from Uiverse.io by akshat-patel28)
 * Renders an animated LinkedIn icon button that morphs shape from square to circular,
 * shifts color from brand blue to deep wine-red, and slides a dynamic "Linkedin" label upwards on hover.
 */
export default function LinkedinMorphButton({
  href = "https://linkedin.com",
  target = "_blank",
  rel = "noopener noreferrer",
  label = "Linkedin",
  className = "",
  buttonClassName = "",
  onClick,
}) {
  const isLink = !!href && href !== "#";

  const renderInner = () => (
    <>
      {/* LinkedIn SVG Icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="1em"
        height="1.1em"
        viewBox="0 0 512 512"
        strokeWidth="0"
        fill="currentColor"
        stroke="currentColor"
        className="w-5 h-5 transition-transform duration-500 group-hover:scale-110"
      >
        <path d="M444.17 32H70.28C49.85 32 32 46.7 32 66.89v374.72C32 461.91 49.85 480 70.28 480h373.78c20.54 0 35.94-18.21 35.94-38.39V66.89C480.12 46.7 464.6 32 444.17 32zm-273.3 373.43h-64.18V205.88h64.18zM141 175.54h-.46c-20.54 0-33.84-15.29-33.84-34.43 0-19.49 13.65-34.42 34.65-34.42s33.85 14.82 34.31 34.42c-.01 19.14-13.31 34.43-34.66 34.43zm264.43 229.89h-64.18V296.32c0-26.14-9.34-44-32.56-44-17.74 0-28.24 12-32.91 23.69-1.75 4.2-2.22 9.92-2.22 15.76v113.66h-64.18V205.88h64.18v27.77c9.34-13.3 23.93-32.44 57.88-32.44 42.13 0 74 27.77 74 87.64z" />
      </svg>

      {/* Floating rising text label */}
      <span
        className="absolute opacity-0 pointer-events-none group-hover:opacity-100 text-[10px] sm:text-[11px] font-label font-bold uppercase tracking-widest translate-y-0 group-hover:-translate-y-8 duration-500 text-ink dark:text-ink/80"
        style={{
          left: "50%",
          transform: "translateX(-50%)",
        }}
      >
        {label}
      </span>
    </>
  );

  const containerClasses = cn(
    "group relative flex justify-center items-center p-3 rounded-md drop-shadow-xl bg-gradient-to-r from-gray-800 to-[#0077b5] text-white font-semibold hover:translate-y-1.5 hover:rounded-[50%] transition-all duration-500 hover:from-[#331029] hover:to-[#310413] border border-ink/20 cursor-pointer select-none",
    buttonClassName
  );

  return (
    <div className={cn("inline-block", className)}>
      {isLink ? (
        <a
          href={href}
          target={target}
          rel={rel}
          className={containerClasses}
          onClick={onClick}
        >
          {renderInner()}
        </a>
      ) : (
        <button type="button" className={containerClasses} onClick={onClick}>
          {renderInner()}
        </button>
      )}
    </div>
  );
}
