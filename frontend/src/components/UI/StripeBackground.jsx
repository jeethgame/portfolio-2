import React from "react";
import { cn } from "@/lib/utils";

/**
 * StripeBackground Component (adapted from Uiverse.io by lautyYT)
 * Renders a bold repeating diagonal stripe background pattern.
 * Supports static or seamless sliding marquee animation.
 */
export default function StripeBackground({
  color1 = "#0050fc",        // Main stripe color (Default: Electric Blue)
  color2 = "#0684fade",      // Alternating stripe color (Default: Sky/Indigo Blue)
  width = 20,                // Width of a single stripe block in pixels
  angle = "45deg",           // Diagonal rotation angle
  animate = false,           // Optional smooth diagonal marquee scrolling animation
  duration = "3s",           // Animation speed
  variant = "simple",
  className = "",
  style = {},
}) {
  const doubleWidth = width * 2;

  if (variant === "lattice") {
    return (
      <div
        className={cn("relative h-14 overflow-hidden border-2 border-ink bg-[#252a29]", className)}
        style={style}
        aria-hidden
      >
        <style>{`
          @keyframes stripe-lattice-scroll {
            to {
              background-position-y: 800px, 800px, 1040px, 1040px, 1360px, 1360px, 1040px, 1040px;
            }
          }

          @keyframes stripe-lattice-before-opacity {
            0%, 10.4% { opacity: 1; }
            9.9%, 10.3999%, 30%, 100% { opacity: 0; }
          }

          @keyframes stripe-lattice-after-opacity {
            5% { opacity: 1; }
            0%, 4.99%, 20%, 100% { opacity: 0; }
          }

          @keyframes stripe-lattice-before-bg {
            0%, 9.9%, 99% {
              background-image: none, none, none, none,
                linear-gradient(45deg, var(--c) 0% 30.769%, transparent 30.769% 61.538%, var(--c) 61.538% 92.307%, transparent 92.307%),
                linear-gradient(-45deg, var(--c) 0% 30.769%, transparent 30.769% 61.538%, var(--c) 61.538% 92.307%, transparent 92.307%);
            }
            10%, 40% {
              background-image:
                linear-gradient(45deg, var(--c) 0% 14.285%, transparent 14.285% 28.571%, var(--c) 28.571% 42.857%, transparent 42.857% 57.142%, var(--c) 57.142% 71.428%, transparent 71.428% 85.714%, var(--c) 85.714% 100%),
                linear-gradient(-45deg, var(--c) 0% 14.285%, transparent 14.285% 28.571%, var(--c) 28.571% 42.857%, transparent 42.857% 57.142%, var(--c) 57.142% 71.428%, transparent 71.428% 85.714%, var(--c) 85.714% 100%),
                none, none, none, none, none, none,
                linear-gradient(45deg, var(--c) 0% 14.285%, transparent 14.285% 28.571%, var(--c) 28.571% 42.857%, transparent 42.857% 57.142%, var(--c) 57.142% 71.428%, transparent 71.428% 85.714%, var(--c) 85.714% 100%),
                linear-gradient(-45deg, var(--c) 0% 14.285%, transparent 14.285% 28.571%, var(--c) 28.571% 42.857%, transparent 42.857% 57.142%, var(--c) 57.142% 71.428%, transparent 71.428% 85.714%, var(--c) 85.714% 100%);
            }
          }

          .stripe-lattice-track,
          .stripe-lattice-track::before,
          .stripe-lattice-track::after {
            position: absolute;
            inset: 0;
            background-repeat: repeat;
            background-size: 50px 20px, 50px 20px, 50px 80px, 50px 80px, 50px 80px, 50px 80px, 50px 80px, 50px 80px;
            background-position-x:
              4px, 54px, calc(var(--w) * 1 + 4px), calc(var(--w) * 1 + 54px),
              calc(var(--w) * 2 + 4px), calc(var(--w) * 2 + 54px),
              calc(var(--w) * 3 + 4px), calc(var(--w) * 3 + 54px),
              calc(var(--w) * 4 + 4px), calc(var(--w) * 4 + 54px);
          }

          .stripe-lattice-track {
            --w: 104px;
            --l: #8825ec;
            --b: #252a29;
            --c: #fffdfd;
            width: 100%;
            background-color: var(--b);
            animation: stripe-lattice-scroll 10s linear infinite;
            background-image:
              linear-gradient(45deg, var(--l) 0% 14.285%, transparent 14.285% 28.571%, var(--l) 28.571% 42.857%, transparent 42.857% 57.142%, var(--l) 57.142% 71.428%, transparent 71.428% 85.714%, var(--l) 85.714% 100%),
              linear-gradient(-45deg, var(--l) 0% 14.285%, transparent 14.285% 28.571%, var(--l) 28.571% 42.857%, transparent 42.857% 57.142%, var(--l) 57.142% 71.428%, transparent 71.428% 85.714%, var(--l) 85.714% 100%),
              linear-gradient(45deg, var(--l) 0% 30.769%, transparent 30.769% 61.538%, var(--l) 61.538% 92.307%, transparent 92.307%),
              linear-gradient(-45deg, var(--l) 0% 30.769%, transparent 30.769% 61.538%, var(--l) 61.538% 92.307%, transparent 92.307%),
              linear-gradient(45deg, var(--l) 0% 30.769%, transparent 30.769% 61.538%, var(--l) 61.538% 92.307%, transparent 92.307%),
              linear-gradient(-45deg, var(--l) 0% 30.769%, transparent 30.769% 61.538%, var(--l) 61.538% 92.307%, transparent 92.307%),
              linear-gradient(45deg, var(--l) 0% 30.769%, transparent 30.769% 61.538%, var(--l) 61.538% 92.307%, transparent 92.307%),
              linear-gradient(-45deg, var(--l) 0% 30.769%, transparent 30.769% 61.538%, var(--l) 61.538% 92.307%, transparent 92.307%);
          }

          .stripe-lattice-track::before {
            content: "";
            animation:
              stripe-lattice-before-opacity 5s linear infinite,
              stripe-lattice-before-bg 5s step-start infinite,
              stripe-lattice-scroll 10s linear infinite;
          }

          .stripe-lattice-track::after {
            content: "";
            opacity: 0;
            animation:
              stripe-lattice-after-opacity 5s linear infinite,
              stripe-lattice-scroll 10s linear infinite;
            background-image: none, none,
              linear-gradient(45deg, var(--c) 0% 30.769%, transparent 30.769% 61.538%, var(--c) 61.538% 92.307%, transparent 92.307%),
              linear-gradient(-45deg, var(--c) 0% 30.769%, transparent 30.769% 61.538%, var(--c) 61.538% 92.307%, transparent 92.307%),
              none, none,
              linear-gradient(45deg, var(--c) 0% 30.769%, transparent 30.769% 61.538%, var(--c) 61.538% 92.307%, transparent 92.307%),
              linear-gradient(-45deg, var(--c) 0% 30.769%, transparent 30.769% 61.538%, var(--c) 61.538% 92.307%, transparent 92.307%);
          }
        `}</style>
        <div className="stripe-lattice-track" />
      </div>
    );
  }

  return (
    <div className={cn("absolute inset-0 w-full h-full pointer-events-none overflow-hidden", className)}>
      {animate && (
        <style>{`
          @keyframes stripe-marquee {
            from { background-position: 0 0; }
            to { background-position: ${doubleWidth}px 0; }
          }
          .animate-stripe-scroll {
            animation: stripe-marquee var(--stripe-duration, 3s) infinite linear;
          }
        `}</style>
      )}

      <div
        style={{
          "--stripe-duration": duration,
          background: `repeating-linear-gradient(${angle}, ${color1}, ${color1} ${width}px, ${color2} ${width}px, ${color2} ${doubleWidth}px)`,
          backgroundSize: animate ? `${doubleWidth}px auto` : "auto",
          ...style,
        }}
        className={cn(
          "absolute inset-0 w-full h-full z-0",
          animate && "animate-stripe-scroll"
        )}
      />
    </div>
  );
}
