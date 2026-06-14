"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const ring = ringRef.current;
    const glow = glowRef.current;
    if (!cursor || !ring || !glow) return;

    // Check if device has fine pointer (mouse)
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!hasFinePointer) return;

    let mouseX = -100;
    let mouseY = -100;
    let cursorX = -100;
    let cursorY = -100;
    let ringX = -100;
    let ringY = -100;
    let glowX = -100;
    let glowY = -100;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.closest(".interactive") ||
        target.closest(".glass-card") ||
        target.closest(".filter-tab")
      ) {
        ring.classList.add("hovering");
      }
    };

    const handleMouseOut = () => {
      ring.classList.remove("hovering");
    };

    // Smooth follow animations with different spring speeds for lag/trail effect
    const animate = () => {
      // Main cursor (instant or very fast)
      const dxC = mouseX - cursorX;
      const dyC = mouseY - cursorY;
      cursorX += dxC * 0.4;
      cursorY += dyC * 0.4;
      cursor.style.left = `${cursorX}px`;
      cursor.style.top = `${cursorY}px`;

      // Cursor ring (slight lag)
      const dxR = mouseX - ringX;
      const dyR = mouseY - ringY;
      ringX += dxR * 0.15;
      ringY += dyR * 0.15;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;

      // Ambient background glow (slower lag, large follow)
      const dxG = mouseX - glowX;
      const dyG = mouseY - glowY;
      glowX += dxG * 0.08;
      glowY += dyG * 0.08;
      glow.style.left = `${glowX}px`;
      glow.style.top = `${glowY}px`;

      requestAnimationFrame(animate);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);
    requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
    };
  }, []);

  return (
    <>
      <div ref={glowRef} className="custom-cursor-glow" />
      <div ref={cursorRef} className="custom-cursor" />
      <div ref={ringRef} className="custom-cursor-ring" />
    </>
  );
}
