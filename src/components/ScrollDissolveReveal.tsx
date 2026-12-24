"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { EDITORIAL_EASE } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface ScrollDissolveRevealProps {
  children: React.ReactNode;
  /** Background color of the preceding section behind the rolled sheet. */
  fromColor?: string;
  /** Paper color of THIS section (used to shade the physical roll cylinder). */
  sheetColor?: string;
  /** Use dark cylindrical lighting when the section background is dark charcoal. */
  isDark?: boolean;
  /** Optional accent color for the subtle rolled seam line. */
  edgeColor?: string;
  /** Play the unroll immediately on mount (for above-the-fold sections like Hero). */
  animateOnMount?: boolean;
  /** Duration in seconds when animateOnMount is true. */
  mountDuration?: number;
  className?: string;
}

export function ScrollDissolveReveal({
  children,
  fromColor = "#F5F3EE",
  sheetColor = "#FFFFFF",
  isDark = false,
  edgeColor = "#D97745",
  animateOnMount = false,
  mountDuration = 0.85,
  className,
}: ScrollDissolveRevealProps) {
  const reducedMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [isFlat, setIsFlat] = useState(false);

  // One-way entry scroll: unrolls smoothly downward as the section enters the viewport
  const { scrollYProgress: entryRaw } = useScroll({
    target: wrapperRef,
    offset: ["start 98%", "start 26%"],
  });

  const scrollEntry = useSpring(entryRaw, {
    stiffness: 170,
    damping: 28,
    mass: 0.3,
    restDelta: 0.001,
  });

  // Mount-driven progress for above-the-fold Hero unroll
  const mountEntry = useMotionValue(animateOnMount ? 0 : 1);

  useEffect(() => {
    if (!animateOnMount) return;
    if (reducedMotion) {
      mountEntry.set(1);
      setIsFlat(true);
      return;
    }
    const controls = animate(mountEntry, 1, {
      duration: mountDuration,
      ease: EDITORIAL_EASE,
      onComplete: () => setIsFlat(true),
    });
    return () => controls.stop();
  }, [animateOnMount, mountDuration, mountEntry, reducedMotion]);

  const entry = animateOnMount ? mountEntry : scrollEntry;

  // Once unrolled, keep the section flat permanently (no reverse re-rolling)
  useMotionValueEvent(entry, "change", (e) => {
    if (e >= 0.99 && !isFlat) {
      setIsFlat(true);
    }
  });

  const entryClip = useTransform(entry, (p) => {
    const bottomInset = Math.max(0, (1 - p) * 100);
    return bottomInset <= 0.1 ? "none" : `inset(0% 0% ${bottomInset.toFixed(2)}% 0%)`;
  });

  const entryRotateX = useTransform(entry, [0, 1], [-14, 0]);
  const entryScale = useTransform(entry, [0, 1], [0.978, 1]);
  const entryY = useTransform(entry, [0, 1], [20, 0]);
  const entryOpacity = useTransform(entry, [0, 0.16, 1], [0.25, 0.88, 1]);

  // Physical rolling tube sweeps from top (0%) down to bottom (100%)
  const topRollTop = useTransform(entry, (p) => `${(p * 100).toFixed(2)}%`);
  const topRollOpacity = useTransform(entry, [0, 0.05, 0.86, 1], [0, 1, 1, 0]);
  const topRollScaleY = useTransform(entry, [0, 0.2, 0.82, 1], [0.7, 1.12, 0.92, 0.25]);

  // Backing paper void below the unrolling tube so the preceding section shows cleanly
  const backdropTop = useTransform(entry, (p) => `${(p * 100).toFixed(2)}%`);
  const backdropOpacity = useTransform(entry, [0, 0.94, 1], [1, 0.5, 0]);

  // Matte cylindrical lighting gradient for the physical rolled sheet
  const cylinderGradient = isDark
    ? "linear-gradient(to bottom, #0D0E0C 0%, #262825 22%, #444741 44%, #2B2D29 68%, #161715 92%, #090A08 100%)"
    : sheetColor.toLowerCase() === "#f5f3ee"
      ? "linear-gradient(to bottom, #C8C1B4 0%, #E7E2D8 20%, #FCFBF8 44%, #ECE7DD 68%, #C7BFB2 92%, #A69D90 100%)"
      : "linear-gradient(to bottom, #CEC8BC 0%, #ECE8E0 20%, #FFFFFF 44%, #F2EEE6 68%, #CAC3B6 92%, #ABA396 100%)";

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={wrapperRef}
      style={{
        backgroundColor: fromColor,
        perspective: "1500px",
      }}
      className={className ? `relative overflow-x-clip ${className}` : "relative overflow-x-clip"}
    >
      {/* Entry unroll container (pivots from top edge, stays flat once unrolled) */}
      <motion.div
        style={{
          transformOrigin: "50% 0%",
          rotateX: isFlat ? 0 : entryRotateX,
          scale: isFlat ? 1 : entryScale,
          y: isFlat ? 0 : entryY,
          opacity: isFlat ? 1 : entryOpacity,
          clipPath: isFlat ? "none" : entryClip,
        }}
        className="relative will-change-[transform,opacity,clip-path]"
      >
        {children}
      </motion.div>

      {/* Backing veil showing the previous section beneath the rolling cylinder */}
      {!isFlat && (
        <motion.div
          aria-hidden="true"
          style={{
            top: backdropTop,
            opacity: backdropOpacity,
            backgroundColor: fromColor,
          }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10"
        />
      )}

      {/* Physical cylindrical paper roll tube sweeping down to reveal the section */}
      {!isFlat && (
        <motion.div
          aria-hidden="true"
          style={{
            top: topRollTop,
            opacity: topRollOpacity,
            scaleY: topRollScaleY,
          }}
          className="pointer-events-none absolute inset-x-0 z-30 -translate-y-1/2 origin-center will-change-[transform,opacity,top]"
        >
          {/* Soft crease shadow above the tube where the unrolled sheet bends into the coil */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-full h-7"
            style={{
              background: isDark
                ? "linear-gradient(to top, rgba(0,0,0,0.42) 0%, transparent 100%)"
                : "linear-gradient(to top, rgba(37,37,37,0.16) 0%, transparent 100%)",
            }}
          />

          {/* Rolled paper cylinder body with curved side shading */}
          <div
            className="relative h-8 w-full sm:h-10"
            style={{
              background: cylinderGradient,
              boxShadow:
                "inset 18px 0 22px -14px rgba(0,0,0,0.26), inset -18px 0 22px -14px rgba(0,0,0,0.26), 0 12px 24px -6px rgba(37,37,37,0.28)",
            }}
          >
            {/* Subtle specular highlight band along the cylinder crest */}
            <div
              className="absolute inset-x-0 top-[36%] h-[18%]"
              style={{
                background: isDark
                  ? "linear-gradient(to right, transparent 0%, rgba(255,255,255,0.14) 50%, transparent 100%)"
                  : "linear-gradient(to right, transparent 0%, rgba(255,255,255,0.75) 50%, transparent 100%)",
              }}
            />
            {/* Delicate burnt-orange hairline seam marking the paper edge */}
            <div
              className="absolute inset-x-0 bottom-0 h-[1.5px] opacity-65"
              style={{
                background: `linear-gradient(to right, transparent 0%, ${edgeColor} 22%, ${edgeColor} 78%, transparent 100%)`,
              }}
            />
          </div>

          {/* Deep realistic cast shadow projected below the roll onto the previous surface */}
          <div
            className="pointer-events-none absolute inset-x-0 top-full h-10"
            style={{
              background: isDark
                ? "linear-gradient(to bottom, rgba(0,0,0,0.34) 0%, rgba(0,0,0,0.1) 48%, transparent 100%)"
                : "linear-gradient(to bottom, rgba(37,37,37,0.2) 0%, rgba(37,37,37,0.06) 50%, transparent 100%)",
            }}
          />
        </motion.div>
      )}
    </div>
  );
}
