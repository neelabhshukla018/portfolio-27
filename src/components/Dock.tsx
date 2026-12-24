"use client";

import React, { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Home, User, GraduationCap, Layers, FolderKanban, Mail } from "lucide-react";
import { NAV_ITEMS, type NavSectionId } from "@/lib/data";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<NavSectionId, React.ComponentType<{ className?: string }>> = {
  home: Home,
  about: User,
  education: GraduationCap,
  skills: Layers,
  projects: FolderKanban,
  contact: Mail,
};

interface DesktopDockIconProps {
  id: NavSectionId;
  label: string;
  isActive: boolean;
  mouseY: ReturnType<typeof useMotionValue<number>>;
  onNavigate: (id: NavSectionId) => void;
  reducedMotion: boolean;
}

function DesktopDockIcon({
  id,
  label,
  isActive,
  mouseY,
  onNavigate,
  reducedMotion,
}: DesktopDockIconProps) {
  const ref = React.useRef<HTMLButtonElement>(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseY, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { y: 0, height: 0 };
    return val - bounds.y - bounds.height / 2;
  });

  const widthSync = useTransform(distance, [-110, 0, 110], [42, 54, 42]);
  const xSync = useTransform(distance, [-110, 0, 110], [0, 5, 0]);
  const size = useSpring(widthSync, { stiffness: 320, damping: 24, mass: 0.35 });
  const shiftX = useSpring(xSync, { stiffness: 320, damping: 24, mass: 0.35 });

  const Icon = ICON_MAP[id];

  return (
    <div className="relative flex items-center">
      <motion.button
        ref={ref}
        type="button"
        onClick={() => onNavigate(id)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        whileTap={reducedMotion ? undefined : { scale: 0.94, x: 4 }}
        style={reducedMotion ? undefined : { width: size, height: size, x: shiftX }}
        aria-label={`Navigate to ${label}`}
        aria-current={isActive ? "location" : undefined}
        className={cn(
          "relative flex h-[42px] w-[42px] items-center justify-center rounded-xl border transition-colors duration-200",
          isActive
            ? "border-accent/45 bg-accent text-white shadow-[0_6px_16px_rgba(184,92,112,0.28)]"
            : "border-transparent bg-transparent text-text-secondary hover:border-border hover:bg-surface-secondary/75 hover:text-foreground"
        )}
      >
        <Icon className="h-[18px] w-[18px] stroke-[1.75]" />

        {/* Subtle active left pip */}
        {isActive && (
          <motion.span
            layoutId="dock-active-pip"
            className="bg-accent absolute -left-[13px] h-5 w-[3px] rounded-full"
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
          />
        )}
      </motion.button>

      {/* Hover Tooltip */}
      <span
        role="tooltip"
        className={cn(
          "pointer-events-none absolute left-[calc(100%+16px)] whitespace-nowrap rounded-lg border border-border bg-foreground px-2.5 py-1 font-mono text-[11px] tracking-[0.08em] text-background shadow-md transition-all duration-200",
          hovered ? "translate-x-0 opacity-100" : "-translate-x-1.5 opacity-0"
        )}
      >
        {label}
      </span>
    </div>
  );
}

export function Dock() {
  const activeSection = useActiveSection();
  const reducedMotion = useReducedMotion();
  const mouseY = useMotionValue(Infinity);

  const handleNavigate = (id: NavSectionId) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <>
      {/* Desktop — Floating Vertical Left Dock */}
      <nav
        aria-label="Primary navigation"
        onMouseMove={(e) => mouseY.set(e.clientY)}
        onMouseLeave={() => mouseY.set(Infinity)}
        className="fixed top-1/2 left-5 z-40 hidden -translate-y-1/2 flex-col items-center gap-2 rounded-2xl border border-border bg-surface/92 p-2 shadow-[0_14px_38px_rgba(37,37,37,0.08)] backdrop-blur-md lg:flex"
      >
        {/* Subtle monogram crest at top of dock */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavigate("home");
          }}
          aria-label="Neelabh Shukla — Back to top"
          className="mb-1 flex h-9 w-9 items-center justify-center rounded-xl border border-border/80 bg-background font-serif text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
        >
          N<span className="text-accent">.</span>
        </a>

        <div className="bg-border/80 mb-1 h-px w-6" aria-hidden="true" />

        {NAV_ITEMS.map((item) => (
          <DesktopDockIcon
            key={item.id}
            id={item.id}
            label={item.label}
            isActive={activeSection === item.id}
            mouseY={mouseY}
            onNavigate={handleNavigate}
            reducedMotion={reducedMotion}
          />
        ))}
      </nav>

      {/* Mobile & Tablet — Floating Bottom Dock */}
      <nav
        aria-label="Primary mobile navigation"
        className="fixed inset-x-0 bottom-0 z-40 flex justify-center px-3 pb-[calc(0.85rem+env(safe-area-inset-bottom,0px))] lg:hidden"
      >
        <div className="flex w-full max-w-[430px] items-center justify-between rounded-2xl border border-border bg-surface/95 px-2 py-1.5 shadow-[0_12px_36px_rgba(37,37,37,0.12)] backdrop-blur-md">
          {NAV_ITEMS.map((item) => {
            const Icon = ICON_MAP[item.id];
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                aria-label={`Navigate to ${item.label}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "relative flex min-h-[46px] min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl px-1 transition-all duration-200 active:scale-95",
                  isActive
                    ? "bg-accent text-white shadow-[0_4px_12px_rgba(184,92,112,0.3)]"
                    : "text-text-secondary hover:bg-surface-secondary/70 hover:text-foreground"
                )}
              >
                <Icon className="h-[18px] w-[18px] stroke-[1.8]" />
                <span className="font-sans text-[10px] font-medium leading-none tracking-[0.02em]">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
