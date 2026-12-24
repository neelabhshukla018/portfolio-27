"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface AlternatingSlideRevealProps {
  children: React.ReactNode;
  /** "left" slides in toward the left (from the right edge); "right" slides in toward the right (from the left edge). */
  direction: "left" | "right";
  className?: string;
}

export function AlternatingSlideReveal({
  children,
  direction,
  className,
}: AlternatingSlideRevealProps) {
  const reducedMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Wide scroll window so sections glide in slowly and reverse smoothly on scroll up
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start 98%", "start 16%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 24,
    mass: 0.85,
    restDelta: 0.001,
  });

  const startX = direction === "left" ? "12%" : "-12%";
  const x = useTransform(smoothProgress, [0, 1], [startX, "0%"]);
  const opacity = useTransform(smoothProgress, [0, 0.35, 1], [0.05, 0.6, 1]);

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={wrapperRef}
      className={className ? `overflow-x-clip ${className}` : "overflow-x-clip"}
    >
      <motion.div
        style={{
          x,
          opacity,
        }}
        className="will-change-[transform,opacity]"
      >
        {children}
      </motion.div>
    </div>
  );
}
