import React from "react";
import { cn } from "@/lib/utils";

/**
 * BrutalTooltip Component (adapted from Uiverse.io by lautyYT)
 * Renders a bold, neo-brutalist button with a loud hover tooltip.
 * Ideal for high-impact call-to-actions (e.g., "HIRE ME" -> "HIRE ME IF YOU CAN!").
 */
export default function BrutalTooltip({
  text = "Hover For Info",
  tooltipText = "I AM A LOUD TOOLTIP!",
  href = "#",
  target = "_blank",
  rel = "noopener noreferrer",
  className = "",
  buttonClassName = "",
  tooltipClassName = "",
  onClick,
}) {
  const isLink = !!href && href !== "#";

  const renderButton = () => (
    <button
      onClick={onClick}
      className={cn(
        "brutal-tooltip-target bg-paper text-ink font-headline text-lg sm:text-xl font-black uppercase tracking-wider px-6 py-3 border-[4px] border-ink shadow-[4px_4px_0px_0px_var(--ink)] hover:shadow-[6px_6px_0px_0px_var(--ink)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_var(--ink)] transition-all duration-100 cursor-pointer outline-none select-none",
        buttonClassName
      )}
    >
      {text}
    </button>
  );

  return (
    <div className={cn("brutal-tooltip-wrapper relative inline-block group", className)}>
      {/* Self-contained styling for the custom tooltip borders and arrows */}
      <style>{`
        .brutal-tooltip-arrow::after {
          content: "";
          position: absolute;
          top: 100%;
          left: 50%;
          margin-left: -8px;
          border-width: 8px;
          border-style: solid;
          border-color: var(--ink) transparent transparent transparent;
        }
        .brutal-tooltip-arrow::before {
          content: "";
          position: absolute;
          top: 100%;
          left: 50%;
          margin-left: -8px;
          border-width: 8px;
          border-style: solid;
          border-color: #38bdf8 transparent transparent transparent;
          transform: translateY(4px);
          z-index: -1;
        }
      `}</style>

      {/* ── Outer Trigger ── */}
      {isLink ? (
        <a href={href} target={target} rel={rel} className="inline-block">
          {renderButton()}
        </a>
      ) : (
        renderButton()
      )}

      {/* ── Loud Hover Tooltip ── */}
      <div
        className={cn(
          "brutal-tooltip brutal-tooltip-arrow absolute bottom-[125%] left-50% -translate-x-1/2 translate-y-3 bg-ink text-paper px-4 py-3 text-sm sm:text-base font-headline font-extrabold tracking-wide uppercase whitespace-nowrap border-[4px] border-[#38bdf8] shadow-[4px_4px_0px_0px_rgba(0,0,0,0.85)] opacity-0 invisible group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 ease-out z-50 pointer-events-none",
          tooltipClassName
        )}
        style={{
          left: "50%",
        }}
      >
        {tooltipText}
      </div>
    </div>
  );
}
