import React, { useRef } from "react";
import { useAnimate } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * MouseImageTrail Component
 * Renders a sequence of images tracking the mouse cursor with smooth rotation and scale springs.
 * Ideal for certificate showcases, visual assets, or custom media trails.
 */
export default function MouseImageTrail({
  children,
  images = [],
  renderImageBuffer = 50, // Renders a new image every X pixels of movement
  rotationRange = 25,     // Alternating positive/negative max rotation
  className = "",
  imageClassName = "",
}) {
  const [scope, animate] = useAnimate();

  const lastRenderPosition = useRef({ x: 0, y: 0 });
  const imageRenderCount = useRef(0);

  const calculateDistance = (x1, y1, x2, y2) => {
    const deltaX = x2 - x1;
    const deltaY = y2 - y1;
    return Math.sqrt(deltaX * deltaX + deltaY * deltaY);
  };

  const renderNextImage = () => {
    if (!images || images.length === 0) return;

    const imageIndex = imageRenderCount.current % images.length;
    const selector = `[data-mouse-move-index="${imageIndex}"]`;

    const el = scope.current?.querySelector(selector);
    if (!el) return;

    // Position image center at mouse cursor
    el.style.top = `${lastRenderPosition.current.y}px`;
    el.style.left = `${lastRenderPosition.current.x}px`;
    el.style.zIndex = imageRenderCount.current.toString();

    const rotation = Math.random() * rotationRange;

    // Trigger scale-up and fade-in spring animation
    animate(
      selector,
      {
        opacity: [0, 1],
        transform: [
          `translate(-50%, -25%) scale(0.5) ${
            imageIndex % 2 ? `rotate(${rotation}deg)` : `rotate(-${rotation}deg)`
          }`,
          `translate(-50%, -50%) scale(1) ${
            imageIndex % 2 ? `rotate(-${rotation}deg)` : `rotate(${rotation}deg)`
          }`,
        ],
      },
      { type: "spring", damping: 15, stiffness: 200 }
    );

    // Trigger fade-out animation after delay
    animate(
      selector,
      { opacity: [1, 0] },
      { ease: "linear", duration: 0.5, delay: 4 }
    );

    imageRenderCount.current = imageRenderCount.current + 1;
  };

  const handleMouseMove = (e) => {
    if (!scope.current) return;
    const rect = scope.current.getBoundingClientRect();
    
    // Calculate cursor position relative to the container element
    const clientX = e.clientX - rect.left;
    const clientY = e.clientY - rect.top;

    const distance = calculateDistance(
      clientX,
      clientY,
      lastRenderPosition.current.x,
      lastRenderPosition.current.y
    );

    if (distance >= renderImageBuffer) {
      lastRenderPosition.current.x = clientX;
      lastRenderPosition.current.y = clientY;
      renderNextImage();
    }
  };

  return (
    <div
      ref={scope}
      onMouseMove={handleMouseMove}
      className={cn("relative overflow-hidden w-full", className)}
    >
      {children}

      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`Mouse trail element ${index}`}
          data-mouse-move-index={index}
          className={cn(
            "pointer-events-none absolute h-40 w-auto rounded-lg border-2 border-ink bg-paper-dark object-cover opacity-0 shadow-paper-sm transition-opacity duration-150",
            imageClassName
          )}
          style={{
            transform: "translate(-50%, -50%) scale(0)",
          }}
        />
      ))}
    </div>
  );
}
