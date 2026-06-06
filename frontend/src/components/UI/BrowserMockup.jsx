import React from "react";

export default function BrowserMockup({
  title = "Uiverse",
  url = "uiverse.io",
  children,
  className = "",
  width = "100%",
  height = "350px",
}) {
  return (
    <div
      style={{ width, height }}
      className={`bg-paper border border-ink rounded-md flex flex-col overflow-hidden relative shadow-[3px_3px_0_0_var(--ink)] ${className}`}
    >
      <div className="h-10 bg-paper-dark border-b border-ink/60 px-3 flex items-center gap-2">
        <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
        <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
        <span className="h-3 w-3 rounded-full bg-[#28C840]" />

        <div className="ml-3 min-w-0 flex-1 h-7 rounded-md border border-ink/40 bg-paper px-3 flex items-center">
          <span className="font-label text-[10px] uppercase tracking-wider text-ink/55 truncate">
            {url}
          </span>
        </div>
      </div>

      <div className="h-8 bg-paper-dark/50 border-b border-ink/20 px-3 flex items-center">
        <span className="font-label text-[9px] uppercase tracking-[0.16em] text-ink/45 truncate">
          {title}
        </span>
      </div>

      <div className="flex-1 relative overflow-y-auto bg-paper text-ink p-4">
        {children ?? (
          <div className="flex flex-col items-center justify-center h-full gap-2 text-center">
            <h3 className="font-headline font-bold text-lg">Web Showcase Workspace</h3>
            <p className="font-body text-xs text-ink/60 max-w-xs">
              Inject custom HTML, screenshot templates, or live layouts inside this browser mockup.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
