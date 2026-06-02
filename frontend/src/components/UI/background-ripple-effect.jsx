"use client";
import React, { useEffect, useRef, useState } from "react";
import { cn } from "../../lib/utils";

/**
 * BackgroundRippleEffect – Canvas-based Interactive Grid
 * Draws a grid that reacts to mouse movement with a trailing glow effect.
 * When idle, random cells wander autonomously.
 * Fully theme-aware (detects dark mode via <html class="dark">).
 * Fading is applied via a CSS radial mask on the container.
 */
export const BackgroundRippleEffect = ({
  gridSize = 80,
  gridColor = "rgba(17,17,17,0.08)",
  darkGridColor = "rgba(253,251,247,0.08)",
  vibrantGridColor = "rgba(255,65,108,0.15)",
  effectColor = "rgba(17,17,17,0.5)",
  darkEffectColor = "rgba(253,251,247,0.5)",
  vibrantEffectColor = "rgba(0,255,200,0.5)",
  trailLength = 4,
  fadeDuration = 520,
  glow = true,
  glowRadius = 18,
  maskImage = "radial-gradient(ellipse 85% 680px at 50% 0%, #000 40%, transparent 100%)",
  className,
}) => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const trailRef = useRef([]);
  const [themeMode, setThemeMode] = useState('mono');

  // ── Theme detection ──────────────────────────────
  useEffect(() => {
    const update = () => {
      const theme = document.documentElement.getAttribute("data-theme");
      if (theme === "dark") setThemeMode("dark");
      else if (theme === "colorful") setThemeMode("colorful");
      else setThemeMode("mono");
    };
    update();
    const obs = new MutationObserver(update);
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "class"],
    });
    return () => obs.disconnect();
  }, []);

  // ── Mouse tracking (snapped to grid cells) ───────────
  useEffect(() => {
    const handleMouseMove = (e) => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const rawX = e.clientX - rect.left;
      const rawY = e.clientY - rect.top;

      if (rawX < 0 || rawY < 0 || rawX > rect.width || rawY > rect.height) {
        trailRef.current = [];
        return;
      }


      const snappedX = Math.floor(rawX / gridSize);
      const snappedY = Math.floor(rawY / gridSize);

      const last = trailRef.current[0];
      if (!last || last.x !== snappedX || last.y !== snappedY) {
        trailRef.current.unshift({ x: snappedX, y: snappedY, createdAt: performance.now() });
        if (trailRef.current.length > trailLength) trailRef.current.pop();
      }
    };

    const handleMouseLeave = () => {
      trailRef.current = [];
    };

    const container = containerRef.current;
    window.addEventListener("mousemove", handleMouseMove);
    container?.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      container?.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [gridSize, trailLength]);

  // ── Canvas drawing loop ──────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId;

    const resize = () => {
      const container = containerRef.current;
      if (!container) return;
      canvas.width = container.clientWidth;
      canvas.height = container.clientHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    let lineColor, glowColor;
    if (themeMode === "colorful") {
      lineColor = vibrantGridColor;
      glowColor = vibrantEffectColor;
    } else {
      lineColor = themeMode === "dark" ? darkGridColor : gridColor;
      glowColor = themeMode === "dark" ? darkEffectColor : effectColor;
    }

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // ── Draw grid lines ──────────────────────────────
      ctx.lineWidth = 1;
      if (themeMode === "colorful") {
        for (let x = 0; x <= w; x += gridSize) {
          const hue = (x / w) * 360;
          ctx.strokeStyle = `hsla(${hue}, 90%, 60%, 0.15)`;
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, h);
          ctx.stroke();
        }
        for (let y = 0; y <= h; y += gridSize) {
          const hue = (y / h) * 360 + 180;
          ctx.strokeStyle = `hsla(${hue % 360}, 90%, 60%, 0.15)`;
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.stroke();
        }
      } else {
        ctx.strokeStyle = lineColor;
        for (let x = 0; x <= w; x += gridSize) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, h);
          ctx.stroke();
        }
        for (let y = 0; y <= h; y += gridSize) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.stroke();
        }
      }

      // ── Draw trail glow on active cells ──────────────
      const now = performance.now();
      trailRef.current = trailRef.current.filter(
        (cell) => now - cell.createdAt < fadeDuration
      );

      trailRef.current.forEach((cell, idx) => {
        const ageProgress = (now - cell.createdAt) / fadeDuration;
        const trailAlpha = 1 - idx * (1 / (trailLength + 1));
        const alpha = Math.max(0, trailAlpha * (1 - ageProgress));

        if (themeMode === "colorful") {
          const hue = (cell.x * 47 + cell.y * 73) % 360;
          ctx.fillStyle = `hsla(${hue}, 100%, 65%, ${alpha * 0.7})`;
          if (glow) {
            ctx.shadowColor = `hsla(${hue}, 100%, 65%, ${alpha * 0.5})`;
            ctx.shadowBlur = glowRadius * 1.5;
          }
        } else {
          const rgbaColor = glowColor.replace(/[\d.]+\)$/g, `${alpha})`);
          ctx.fillStyle = rgbaColor;
          if (glow) {
            ctx.shadowColor = rgbaColor;
            ctx.shadowBlur = glowRadius;
          } else {
            ctx.shadowBlur = 0;
          }
        }

        ctx.fillRect(
          cell.x * gridSize,
          cell.y * gridSize,
          gridSize,
          gridSize
        );
      });

      ctx.shadowBlur = 0;
      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animId);
    };
  }, [
    gridSize,
    gridColor,
    darkGridColor,
    vibrantGridColor,
    effectColor,
    darkEffectColor,
    vibrantEffectColor,
    themeMode,
    trailLength,
    fadeDuration,
    glow,
    glowRadius,
  ]);

  return (
    <div
      ref={containerRef}
      className={cn("absolute inset-0 w-full h-full", className)}
      style={{
        WebkitMaskImage: maskImage,
        maskImage,
      }}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />
    </div>
  );
};
