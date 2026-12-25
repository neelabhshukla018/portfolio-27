"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUp } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const EDGE_THRESHOLD = 120;

export function ScrollButtons() {
  const reducedMotion = useReducedMotion();
  const [atTop, setAtTop] = useState(true);
  const [atBottom, setAtBottom] = useState(false);
  const [hovered, setHovered] = useState<"top" | "bottom" | null>(null);

  useEffect(() => {
    const updateScrollState = () => {
      const scrollY = window.scrollY;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setAtTop(scrollY <= EDGE_THRESHOLD);
      setAtBottom(maxScroll <= EDGE_THRESHOLD || scrollY >= maxScroll - EDGE_THRESHOLD);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  const scrollToBottom = () => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <motion.div
      aria-label="Page scroll controls"
      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed right-4 bottom-[calc(5.6rem+env(safe-area-inset-bottom,0px))] z-40 flex flex-col items-center gap-1 rounded-2xl border border-border bg-surface/92 p-1.5 shadow-[0_14px_38px_rgba(37,37,37,0.08)] backdrop-blur-md sm:right-6 lg:bottom-6"
    >
      {/* Scroll to Top */}
      <div className="relative flex items-center">
        <button
          type="button"
          onClick={scrollToTop}
          disabled={atTop}
          onMouseEnter={() => setHovered("top")}
          onMouseLeave={() => setHovered(null)}
          onFocus={() => setHovered("top")}
          onBlur={() => setHovered(null)}
          aria-label="Scroll to top"
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-xl border transition-all duration-200 active:scale-90 sm:h-10 sm:w-10",
            atTop
              ? "cursor-default border-transparent text-text-muted/45"
              : "border-transparent text-text-secondary hover:border-accent/40 hover:bg-accent hover:text-white hover:shadow-[0_6px_16px_rgba(184,92,112,0.28)]"
          )}
        >
          <ArrowUp className="h-[17px] w-[17px] stroke-[1.8]" />
        </button>

        <span
          role="tooltip"
          className={cn(
            "pointer-events-none absolute right-[calc(100%+12px)] hidden whitespace-nowrap rounded-lg border border-border bg-foreground px-2.5 py-1 font-mono text-[11px] tracking-[0.08em] text-background shadow-md transition-all duration-200 sm:block",
            hovered === "top" && !atTop
              ? "translate-x-0 opacity-100"
              : "translate-x-1.5 opacity-0"
          )}
        >
          Back to top
        </span>
      </div>

      <div className="bg-border/80 h-px w-5" aria-hidden="true" />

      {/* Scroll to Bottom */}
      <div className="relative flex items-center">
        <button
          type="button"
          onClick={scrollToBottom}
          disabled={atBottom}
          onMouseEnter={() => setHovered("bottom")}
          onMouseLeave={() => setHovered(null)}
          onFocus={() => setHovered("bottom")}
          onBlur={() => setHovered(null)}
          aria-label="Scroll to bottom"
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-xl border transition-all duration-200 active:scale-90 sm:h-10 sm:w-10",
            atBottom
              ? "cursor-default border-transparent text-text-muted/45"
              : "border-transparent text-text-secondary hover:border-accent/40 hover:bg-accent hover:text-white hover:shadow-[0_6px_16px_rgba(184,92,112,0.28)]"
          )}
        >
          <ArrowDown className="h-[17px] w-[17px] stroke-[1.8]" />
        </button>

        <span
          role="tooltip"
          className={cn(
            "pointer-events-none absolute right-[calc(100%+12px)] hidden whitespace-nowrap rounded-lg border border-border bg-foreground px-2.5 py-1 font-mono text-[11px] tracking-[0.08em] text-background shadow-md transition-all duration-200 sm:block",
            hovered === "bottom" && !atBottom
              ? "translate-x-0 opacity-100"
              : "translate-x-1.5 opacity-0"
          )}
        >
          Go to bottom
        </span>
      </div>
    </motion.div>
  );
}
