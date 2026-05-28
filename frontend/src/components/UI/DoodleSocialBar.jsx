import React from "react";
import { cn } from "@/lib/utils";

/**
 * DoodleSocialBar Component (adapted from Uiverse.io by mamyapro123)
 * Renders a highly artistic, hand-drawn "doodle notebook" style social links bar.
 * Uses fractal noise filters for shaky pencil outlines, paper backgrounds, and crayon hovers.
 */
export default function DoodleSocialBar({
  items = [
    {
      label: "GitHub",
      href: "https://github.com",
      bgClass: "bg-[#caffbf] hover:bg-[#00f5d4]",
      tooltipBg: "bg-[#00f5d4]",
      svgPath: "M29.059 15.085C29.058 7.322 22.764 1.028 15 1.028S0.941 7.323 0.941 15.087c0 6.989 5.1 12.787 11.781 13.875l0.081 0.011V19.15H9.232v-4.065h3.57v-3.096a4.962 4.962 0 0 1 5.329 -5.469l-0.017 -0.001c1.124 0.016 2.212 0.115 3.273 0.292l-0.126 -0.018v3.459h-1.774a2.033 2.033 0 0 0 -2.291 2.204l-0.001 -0.008v2.636h3.899l-0.623 4.065h-3.276v9.823c6.762 -1.101 11.862 -6.899 11.863 -13.888",
      viewBox: "0 0 30 30"
    },
    {
      label: "Linkedin",
      href: "https://linkedin.com",
      bgClass: "bg-[#a0c4ff] hover:bg-[#00bbf9]",
      tooltipBg: "bg-[#00bbf9]",
      svgPath: "M27.2 2H4.8C3.3 2 2 3.3 2 4.8v22.4C2 28.7 3.3 30 4.8 30h22.4c1.5 0 2.8-1.3 2.8-2.8V4.8C30 3.3 28.7 2 27.2 2zM10.4 24.4H6.2V11.8h4.2v12.6zM8.3 10.1c-1.3 0-2.4-1.1-2.4-2.4s1.1-2.4 2.4-2.4S10.7 6.4 10.7 7.7s-1.1 2.4-2.4 2.4zm16.1 14.3h-4.2v-6.6c0-1.6 0-3.6-2.2-3.6-2.2 0-2.6 1.7-2.6 3.5v6.7H11.2V11.8h4v1.7h.1c.6-1.1 2-2.2 4-2.2 4.3 0 5.1 2.8 5.1 6.5v6.6z",
      viewBox: "0 0 32 32"
    },
    {
      label: "Mail",
      href: "mailto:contact@example.com",
      bgClass: "bg-[#fdffb6] hover:bg-[#fcd22a]",
      tooltipBg: "bg-[#fcd22a]",
      svgPath: "M20 80A12 12 0 0 1 8 68v-40A12 12 0 0 1 20 16h56A12 12 0 0 1 88 28v40A12 12 0 0 1 76 80zm10.5 -47.12a4 4 0 1 0 -5.001 6.24l15.001 12.004a12 12 0 0 0 15.001 0l15.001 -12a4 4 0 1 0 -5.001 -6.247l-15.001 12a4 4 0 0 1 -5.001 0z",
      viewBox: "0 0 100 100"
    }
  ],
  className = "",
}) {
  return (
    <div className={cn("flex flex-col items-center justify-center py-8", className)}>
      {/* ── Rough Pencil Texture SVG Filters ── */}
      <svg
        style={{ visibility: "hidden", position: "absolute", width: 0, height: 0 }}
        xmlns="http://www.w3.org/2000/svg"
        version="1.1"
      >
        <defs>
          <filter id="pencil-texture" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.04"
              numOctaves="3"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="3"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* ── CSS Styles Injection for notebook textures & crayon animations ── */}
      <style>{`
        .doodle-notebook {
          list-style: none;
          margin: 0;
          padding: 22px 32px;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 20px;
          background-color: #fdfbf7;
          background-image: repeating-linear-gradient(
            transparent,
            transparent 22px,
            #8ef0ce 22px,
            #8ef0ce 24px
          );
          border: 4px solid #1e1e24;
          border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px;
          box-shadow: 8px 10px 0px rgba(30, 30, 36, 0.15);
          filter: url(#pencil-texture);
        }

        .doodle-item {
          margin: 0;
          position: relative;
          font-family: "Patrick Hand", "Comic Sans MS", cursive;
        }

        .doodle-anchor {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 48px;
          height: 48px;
          text-decoration: none;
          border: 4px solid #1e1e24;
          border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
          box-shadow: 3px 4px 0px #1e1e24;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .doodle-icon {
          fill: #1e1e24;
          transform: rotate(-5deg);
          transition: all 0.3s ease;
        }

        .doodle-anchor:hover {
          transform: translateY(-8px) scale(1.1);
          box-shadow: 6px 10px 0px #1e1e24;
          animation: crayon-wiggle 0.3s ease-in-out infinite alternate;
        }

        .doodle-anchor:hover .doodle-icon {
          fill: #ffffff;
          filter: drop-shadow(2px 2px 0px #1e1e24) drop-shadow(-1px -1px 0px #1e1e24);
          transform: rotate(15deg) scale(1.2);
        }

        @keyframes crayon-wiggle {
          0% { transform: translateY(-8px) scale(1.1) rotate(-4deg); }
          100% { transform: translateY(-8px) scale(1.1) rotate(4deg); }
        }

        .doodle-bubble {
          position: absolute;
          top: 0px;
          left: 50%;
          transform: translateX(-50%) rotate(-5deg);
          padding: 6px 14px;
          color: #1e1e24;
          border: 4px solid #1e1e24;
          border-radius: 255px 25px 225px 25px / 25px 225px 25px 255px;
          box-shadow: 4px 6px 0px #1e1e24;
          opacity: 0;
          visibility: hidden;
          font-size: 14px;
          font-weight: 900;
          letter-spacing: 1px;
          transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
          pointer-events: none;
          z-index: 10;
        }

        .doodle-bubble::after {
          content: "";
          position: absolute;
          bottom: -11px;
          left: 50%;
          transform: translateX(-50%) rotate(15deg) skewX(25deg);
          width: 12px;
          height: 12px;
          border-bottom: 4px solid #1e1e24;
          border-right: 4px solid #1e1e24;
        }

        .doodle-item:hover .doodle-bubble {
          opacity: 1;
          visibility: visible;
          top: -65px;
          transform: translateX(-50%) rotate(3deg);
        }
      `}</style>

      {/* ── Lined Paper Doodle Container ── */}
      <ul className="doodle-notebook">
        {items.map((item, idx) => (
          <li key={idx} className="doodle-item">
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              className={cn("doodle-anchor", item.bgClass)}
            >
              <svg
                className="doodle-icon w-6 h-6"
                xmlns="http://www.w3.org/2000/svg"
                viewBox={item.viewBox || "0 0 24 24"}
              >
                <path d={item.svgPath} />
              </svg>
            </a>
            
            {/* Crooked Crayon Bubble Tooltip */}
            <div className={cn("doodle-bubble", item.tooltipBg)}>
              <style>{`
                .bubble-arrow-${idx}::after {
                  background-color: var(--bubble-color);
                }
              `}</style>
              {item.label}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
