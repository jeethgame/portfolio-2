import React from "react";
import { cn } from "@/lib/utils";

/**
 * ProjectStructurePopover Component (adapted from Uiverse.io by 00Kubi)
 * Renders an interactive folder popover showing a repository structure.
 * Fully theme-responsive and dynamic—accepts custom structural hierarchies!
 */
export default function ProjectStructurePopover({
  label = "Project Structure",
  structure = [
    { name: "src", type: "folder", depth: 0 },
    { name: "app", type: "folder", depth: 1 },
    { name: "layout.js", type: "file", depth: 2 },
    { name: "page.js", type: "file", depth: 2 },
    { name: "components", type: "folder", depth: 1 },
    { name: "header.js", type: "file", depth: 2 },
    { name: "footer.js", type: "file", depth: 2 },
    { name: "styles", type: "folder", depth: 1 },
    { name: "globals.css", type: "file", depth: 2 },
  ],
  className = "",
  triggerClassName = "",
  dropdownClassName = "",
}) {
  return (
    <div className={cn("relative group inline-block", className)}>
      {/* ── Popover Trigger Button ── */}
      <div
        className={cn(
          "bg-paper border-2 border-ink py-2.5 px-4 rounded-md shadow-[3px_3px_0px_0px_var(--ink)] cursor-pointer flex justify-center items-center gap-3 transition-all duration-300 ease-out transform group-hover:-translate-y-0.5 group-hover:shadow-[4px_4px_0px_0px_var(--ink)] select-none",
          triggerClassName
        )}
      >
        {/* Animated Folder SVG */}
        <svg
          className="transition-transform duration-300 group-hover:scale-110"
          width="22"
          height="22"
          viewBox="0 0 18 14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16.2 1.75H8.1L6.3 0H1.8C0.81 0 0 0.7875 0 1.75V12.25C0 13.2125 0.81 14 1.8 14H15.165L18 9.1875V3.5C18 2.5375 17.19 1.75 16.2 1.75Z"
            fill="#FFA000"
          />
          <path
            d="M16.2 2H1.8C0.81 2 0 2.77143 0 3.71429V12.2857C0 13.2286 0.81 14 1.8 14H16.2C17.19 14 18 13.2286 18 12.2857V3.71429C18 2.77143 17.19 2 16.2 2Z"
            fill="#FFCA28"
          />
        </svg>
        <p className="font-headline font-bold text-sm tracking-wide text-ink uppercase">
          {label}
        </p>
      </div>

      {/* ── Tree View Dropdown Menu ── */}
      <div
        className={cn(
          "absolute left-0 mt-3 w-72 bg-paper border-2 border-ink rounded-md shadow-[6px_6px_0px_0px_rgba(0,0,0,0.15)] opacity-0 invisible scale-95 group-hover:opacity-100 group-hover:visible group-hover:scale-100 transition-all duration-300 ease-out z-50 p-4 pointer-events-none group-hover:pointer-events-auto",
          dropdownClassName
        )}
      >
        {/* Title Indicator inside popover */}
        <p className="font-label text-[9px] text-ink/40 uppercase tracking-widest border-b border-ink/10 pb-2 mb-3">
          // REPOSITORY_MAP
        </p>

        <ul className="space-y-1.5 text-ink/75 font-body text-xs select-none">
          {structure.map((item, idx) => (
            <li
              key={idx}
              className="flex items-center gap-2 hover:text-ink transition-colors duration-150 py-0.5"
              style={{
                paddingLeft: `${item.depth * 14}px`,
              }}
            >
              <span className="text-sm leading-none opacity-85">
                {item.type === "folder" ? "📁" : "📄"}
              </span>
              <span className={cn(
                "ml-0.5 font-medium tracking-wide",
                item.type === "folder" ? "text-ink/90 font-semibold" : "text-ink/65"
              )}>
                {item.name}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
