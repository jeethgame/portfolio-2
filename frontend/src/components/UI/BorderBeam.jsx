import React from "react";
import { cn } from "../../lib/utils";

export const BorderBeam = ({
  className,
  size = 200,
  duration = 15,
  anchor = 90,
  borderWidth = 2,
  colorFrom = "var(--ink)",
  colorTo = "transparent",
}) => {
  return (
    <div
      style={{
        "--size": `${size}px`,
        "--duration": `${duration}s`,
        "--anchor": `${anchor}deg`,
        "--border-width": `${borderWidth}px`,
        "--color-from": colorFrom,
        "--color-to": colorTo,
      }}
      className={cn(
        "pointer-events-none absolute inset-0 rounded-[inherit] [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]",
        "after:absolute after:aspect-square after:w-[var(--size)] after:animate-border-beam after:background-[conic-gradient(from_var(--anchor),var(--color-from),var(--color-to)_50%,transparent_100%)] after:[offset-anchor:50%_50%] after:[offset-path:rect(0_auto_auto_0_round_calc(var(--size)/2))]",
        className
      )}
    />
  );
};
