import React, { useState, useEffect } from "react";
import { Cpu, Eye } from "lucide-react";
import { cn } from "../../lib/utils";

export const ThemeToggle = ({ className }) => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("pj-theme");
    return saved === "colorful" ? "colorful" : "mono";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("pj-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === "mono" ? "colorful" : "mono"));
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
        style={{ color: theme === "colorful" ? "var(--accent)" : undefined }}
      />
      <span>SYS: {theme === "mono" ? "BLACK_WHITE" : "COLOR_SOLID"}</span>
    </button>
  );
};
export default ThemeToggle;
