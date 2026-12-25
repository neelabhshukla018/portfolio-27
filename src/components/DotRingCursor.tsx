"use client";

import { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, label, summary, [data-cursor="pointer"]';

export function DotRingCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };

    update();
    finePointer.addEventListener("change", update);
    reducedMotion.addEventListener("change", update);

    return () => {
      finePointer.removeEventListener("change", update);
      reducedMotion.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let visible = false;
    let hovering = false;
    let pressed = false;
    let rafId = 0;

    const applyVisuals = () => {
      const opacity = visible ? "1" : "0";
      dot.style.opacity = opacity;
      ring.style.opacity = opacity;

      const dotScale = pressed ? 0.8 : hovering ? 0.65 : 1;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${dotScale})`;

      const ringScale = pressed ? 0.85 : hovering ? 1.4 : 1;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${ringScale})`;
      ring.style.borderColor = hovering
        ? "color-mix(in srgb, var(--accent) 72%, transparent)"
        : "color-mix(in srgb, var(--accent) 42%, transparent)";
      ring.style.backgroundColor = hovering
        ? "color-mix(in srgb, var(--accent) 8%, transparent)"
        : "transparent";
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      applyVisuals();

      const dx = Math.abs(mouseX - ringX);
      const dy = Math.abs(mouseY - ringY);
      if (dx > 0.1 || dy > 0.1) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const wake = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        ringX = mouseX;
        ringY = mouseY;
        visible = true;
      }
      const target = e.target as Element | null;
      hovering = Boolean(target?.closest(INTERACTIVE_SELECTOR));
      applyVisuals();
      wake();
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pressed = true;
      applyVisuals();
    };

    const onUp = () => {
      pressed = false;
      applyVisuals();
    };

    const onLeave = () => {
      visible = false;
      applyVisuals();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60]">
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 h-8 w-8 rounded-full border will-change-transform transition-[opacity,border-color,background-color] duration-200"
        style={{
          opacity: 0,
          borderColor: "color-mix(in srgb, var(--accent) 42%, transparent)",
        }}
      />
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-accent will-change-transform transition-opacity duration-200"
        style={{ opacity: 0 }}
      />
    </div>
  );
}
