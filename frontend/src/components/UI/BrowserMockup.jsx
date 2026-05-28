import React from "react";

/**
 * BrowserMockup Component
 * Renders a stylized high-fidelity simulated web browser window.
 * Useful for showcasing web demos, visual layouts, and web application screenshots.
 */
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
      className={`bg-paper-dark border-2 border-ink rounded-lg flex flex-col overflow-hidden relative shadow-paper-md ${className}`}
    >
      {/* ── Tabs Header (tabs-head) ── */}
      <div className="bg-[#353535] h-10 flex justify-between items-end pl-5 relative z-10">
        <div className="flex">
          {/* Active Tab */}
          <div className="w-[100px] h-[34px] rounded-t-md bg-[#515151] flex gap-[5px] items-start justify-between px-2.5 py-1 relative">
            {/* Left mask curve */}
            <div className="absolute bg-[#515151] w-2.5 h-4 bottom-0 left-0 -translate-x-full overflow-hidden">
              <div className="w-full h-full bg-[#353535] rounded-br-[7px]" />
            </div>

            {/* Tab Label */}
            <span className="text-white text-[10px] font-headline select-none truncate pr-1">
              {title}
            </span>

            {/* Close tab */}
            <div className="text-white text-[9px] px-1 hover:bg-[#5d5d5d] rounded-full cursor-pointer leading-none flex items-center justify-center h-3.5 w-3.5">
              ✕
            </div>

            {/* Right mask curve */}
            <div className="absolute bg-[#515151] w-2.5 h-4 bottom-0 right-0 translate-x-full overflow-hidden">
              <div className="w-full h-full bg-[#353535] rounded-bl-[7px]" />
            </div>
          </div>
        </div>

        {/* Window Options */}
        <div className="flex h-full items-center">
          <button className="h-[30px] w-[30px] border-none bg-transparent transition-colors duration-100 text-white hover:bg-[#515151c8] text-xs">
            -
          </button>
          <button className="h-[30px] w-[30px] border-none bg-transparent transition-colors duration-100 text-white hover:bg-[#515151c8] text-[10px]">
            □
          </button>
          <button className="h-[30px] w-[30px] border-none bg-transparent transition-colors duration-100 text-white hover:bg-red-500 text-xs">
            ✕
          </button>
        </div>
      </div>

      {/* ── Browser Header & Address Bar (head-browser) ── */}
      <div className="absolute top-[30px] left-0 w-full h-10 bg-[#515151] px-2.5 py-1.5 flex rounded-t-md gap-1.5 z-20">
        {/* Navigation Buttons */}
        <button className="w-[27px] h-[25px] border-none bg-transparent text-white rounded-full transition-colors duration-150 hover:bg-[#5d5d5d] flex items-center justify-center text-xs">
          ←
        </button>
        <button
          disabled
          className="w-[27px] h-[25px] border-none bg-transparent text-white rounded-full opacity-40 flex items-center justify-center text-xs"
        >
          →
        </button>

        {/* Address Input */}
        <input
          type="text"
          readOnly
          value={url}
          placeholder="Search Google or type URL"
          className="bg-[#3b3b3b] border-2 border-transparent h-[25px] rounded-full outline-none text-white px-4 flex-1 text-[11px] transition-colors duration-200 hover:bg-[#5d5d5d] focus:border-blue-300 focus:bg-[#3b3b3b]"
        />

        {/* Action Button & Star */}
        <button className="w-[27px] h-[25px] border-none bg-transparent text-white rounded-full transition-colors duration-150 hover:bg-[#5d5d5d] flex items-center justify-center text-xs">
          ⋮
        </button>

        <button className="text-white opacity-70 h-[25px] w-[25px] flex items-center justify-center hover:opacity-100 transition-opacity">
          ✰
        </button>
      </div>

      {/* ── Simulated Webpage Workspace Container ── */}
      <div className="flex-1 mt-[70px] relative overflow-y-auto bg-paper text-ink p-4 z-0">
        {children ?? (
          <div className="flex flex-col items-center justify-center h-full gap-2 text-center">
            <h3 className="font-headline font-bold text-lg">Web Showcase Workspace</h3>
            <p className="font-body text-xs text-ink-60 max-w-xs">
              Inject custom HTML, screenshot templates, or live layouts inside this browser mockup.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
