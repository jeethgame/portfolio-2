import { useRef, useState } from "react";

import { cn } from "@/lib/utils";

export default function SplitText({
  text = "ANIMATA",
  className,
}) {
  const [activeIndex, setIndex] = useState();
  const timer = useRef(undefined);

  const letterClassName =
    "inline h-1/2 select-none overflow-y-hidden leading-none transition duration-300 ease-out whitespace-pre";

  return (
    <span
      className={cn(
        "relative inline-block font-black uppercase leading-none text-ink",
        className
      )}
    >
      <span className="invisible leading-none">{text}</span>
      <span className="absolute left-0 top-0 flex h-full" aria-hidden>
        {text.split("").map((letter, index) => (
          <span
            onMouseEnter={() => {
              if (timer.current) {
                clearTimeout(timer.current);
              }
              setIndex(index);
            }}
            onMouseLeave={() => {
              timer.current = setTimeout(() => {
                setIndex(undefined);
              }, 120);
            }}
            key={`${letter}-${index}`}
            className="relative inline-flex h-full flex-col leading-none"
          >
            <span
              className={cn(letterClassName, {
                "-translate-y-5": index === activeIndex,
                "-translate-y-3":
                  activeIndex !== undefined &&
                  (index === activeIndex - 1 || index === activeIndex + 1),
                "-translate-y-1":
                  activeIndex !== undefined &&
                  (index === activeIndex - 2 || index === activeIndex + 2),
              })}
            >
              {letter}
            </span>

            <span
              className={cn(letterClassName, {
                "translate-y-5": index === activeIndex,
                "translate-y-3":
                  activeIndex !== undefined &&
                  (index === activeIndex - 1 || index === activeIndex + 1),
                "translate-y-1":
                  activeIndex !== undefined &&
                  (index === activeIndex - 2 || index === activeIndex + 2),
              })}
            >
              <span className="absolute -translate-y-1/2 leading-none">{letter}</span>
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}
