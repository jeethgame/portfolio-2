import React, { useState, useEffect } from "react";
import { Cpu, Eye } from "lucide-react";
import { cn } from "../../lib/utils";

export const ThemeToggle = ({ className }) => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("pj-theme") || "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("pj-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        "flex items-center gap-2 px-3 py-1.5 border-2 border-ink bg-paper shadow-sm hover:shadow-md active:translate-x-[1.5px] active:translate-y-[1.5px] transition-all group font-label text-[9px] font-bold uppercase tracking-widest leading-none select-none",
        className
      )}
      title="Switch System Interface Theme"
    >
      <Cpu
        className="w-3.5 h-3.5 text-ink shrink-0"
        style={{ color: theme === "dark" ? "#00FF41" : undefined }}
      />
      <span>SYS: {theme === "light" ? "GRAPHITE_PAPER" : "MIDNIGHT_MATRIX"}</span>
    </button>
  );
};
export default ThemeToggle;
