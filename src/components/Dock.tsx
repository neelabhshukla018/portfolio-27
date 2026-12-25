"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Home, User, GraduationCap, Layers, FolderKanban, Mail, Moon, Sun } from "lucide-react";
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

function buildInkBlotPolygon(
  cx: number,
  cy: number,
  radius: number,
  phase: number,
  wobble: number,
  points = 56
): string {
  const coords: string[] = [];
  for (let i = 0; i < points; i++) {
    const angle = (i / points) * Math.PI * 2;
    const wave =
      1 +
      wobble *
      (0.48 * Math.sin(5 * angle + phase) +
        0.32 * Math.cos(9 * angle - phase * 1.4) +
        0.2 * Math.sin(13 * angle + phase * 0.7));
    const r = Math.max(0, radius * wave);
    const px = (cx + Math.cos(angle) * r).toFixed(1);
    const py = (cy + Math.sin(angle) * r).toFixed(1);
    coords.push(`${px}px ${py}px`);
  }
  return `polygon(${coords.join(", ")})`;
}

interface MobileDockIconProps {
  id: NavSectionId;
  label: string;
  isActive: boolean;
  mouseX: ReturnType<typeof useMotionValue<number>>;
  onNavigate: (id: NavSectionId) => void;
  reducedMotion: boolean;
}

function MobileDockIcon({
  id,
  label,
  isActive,
  mouseX,
  onNavigate,
  reducedMotion,
}: MobileDockIconProps) {
  const ref = React.useRef<HTMLButtonElement>(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const sizeSync = useTransform(distance, [-110, 0, 110], [40, 62, 40]);
  const iconSizeSync = useTransform(distance, [-110, 0, 110], [18, 28, 18]);
  const ySync = useTransform(distance, [-110, 0, 110], [0, -10, 0]);

  const size = useSpring(sizeSync, { mass: 0.12, stiffness: 220, damping: 16 });
  const iconSize = useSpring(iconSizeSync, { mass: 0.12, stiffness: 220, damping: 16 });
  const shiftY = useSpring(ySync, { mass: 0.12, stiffness: 220, damping: 16 });

  const Icon = ICON_MAP[id];

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={() => onNavigate(id)}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      whileTap={reducedMotion ? undefined : { scale: 0.9 }}
      style={reducedMotion ? undefined : { width: size, height: size, y: shiftY }}
      aria-label={`Navigate to ${label}`}
      aria-current={isActive ? "location" : undefined}
      className={cn(
        "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-200",
        isActive
          ? "text-accent"
          : "text-text-secondary hover:text-foreground"
      )}
    >
      <AnimatePresence>
        {hovered && !reducedMotion && (
          <motion.span
            role="tooltip"
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.92 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-border bg-foreground px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.06em] text-background shadow-md"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>

      <motion.span
        style={reducedMotion ? undefined : { width: iconSize, height: iconSize }}
        className="flex h-[18px] w-[18px] items-center justify-center"
      >
        <Icon className="h-full w-full stroke-[1.8]" />
      </motion.span>
    </motion.button>
  );
}

const MOBILE_NAV_ITEMS = NAV_ITEMS.filter((item) => item.id !== "education");

export function Dock() {
  const activeSection = useActiveSection();
  const reducedMotion = useReducedMotion();
  const mouseY = useMotionValue(Infinity);
  const mobileMouseX = useMotionValue(Infinity);
  const [isDark, setIsDark] = useState(false);
  const [themeTooltip, setThemeTooltip] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = (event: React.MouseEvent<HTMLButtonElement>) => {
    const nextDark = !document.documentElement.classList.contains("dark");
    const applyTheme = () => {
      document.documentElement.classList.toggle("dark", nextDark);
      setIsDark(nextDark);
      try {
        localStorage.setItem("theme", nextDark ? "dark" : "light");
      } catch {
        // Ignore storage errors in private browsing modes
      }
    };

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => {
        ready: Promise<void>;
        finished: Promise<void>;
      };
    };

    if (!doc.startViewTransition || reducedMotion) {
      applyTheme();
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const keyframes: Keyframe[] = [
      {
        clipPath: buildInkBlotPolygon(x, y, 36, 0, 0.16),
        opacity: 1,
        offset: 0,
      },
      {
        clipPath: buildInkBlotPolygon(x, y, endRadius * 0.2, 0.45, 0.18),
        offset: 0.18,
      },
      {
        clipPath: buildInkBlotPolygon(x, y, endRadius * 0.42, 0.95, 0.16),
        offset: 0.38,
      },
      {
        clipPath: buildInkBlotPolygon(x, y, endRadius * 0.68, 1.45, 0.13),
        offset: 0.6,
      },
      {
        clipPath: buildInkBlotPolygon(x, y, endRadius * 0.96, 1.95, 0.09),
        offset: 0.82,
      },
      {
        clipPath: buildInkBlotPolygon(x, y, endRadius * 1.28, 2.35, 0.05),
        offset: 1,
      },
    ];

    const transition = doc.startViewTransition(applyTheme);
    transition.ready
      .then(() => {
        document.documentElement.animate(keyframes, {
          duration: 1250,
          easing: "cubic-bezier(0.22, 0.8, 0.3, 1)",
          fill: "both",
          pseudoElement: "::view-transition-new(root)",
        });
      })
      .catch(() => {
        // Gracefully ignore interrupted view transitions
      });
  };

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

        <div className="bg-border/80 mt-1 h-px w-6" aria-hidden="true" />

        {/* Dark / Light mode toggle */}
        <div className="relative flex items-center">
          <button
            type="button"
            onClick={toggleTheme}
            onMouseEnter={() => setThemeTooltip(true)}
            onMouseLeave={() => setThemeTooltip(false)}
            onFocus={() => setThemeTooltip(true)}
            onBlur={() => setThemeTooltip(false)}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="flex h-[42px] w-[42px] items-center justify-center rounded-xl border border-border/80 bg-background text-foreground transition-all duration-150 hover:border-accent hover:text-accent active:scale-90"
          >
            <motion.span
              key={isDark ? "sun-desktop" : "moon-desktop"}
              initial={reducedMotion ? false : { rotate: -90, scale: 0.5, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center justify-center"
            >
              {isDark ? (
                <Sun className="h-[18px] w-[18px] stroke-[1.75]" />
              ) : (
                <Moon className="h-[18px] w-[18px] stroke-[1.75]" />
              )}
            </motion.span>
          </button>

          <span
            role="tooltip"
            className={cn(
              "pointer-events-none absolute left-[calc(100%+16px)] whitespace-nowrap rounded-lg border border-border bg-foreground px-2.5 py-1 font-mono text-[11px] tracking-[0.08em] text-background shadow-md transition-all duration-200",
              themeTooltip ? "translate-x-0 opacity-100" : "-translate-x-1.5 opacity-0"
            )}
          >
            {isDark ? "Light mode" : "Dark mode"}
          </span>
        </div>
      </nav>

      {/* Mobile & Tablet — Aceternity-style Magnifying Floating Bottom Dock */}
      <motion.nav
        aria-label="Primary mobile navigation"
        initial={reducedMotion ? false : { y: 28, opacity: 0, scale: 0.96 }}
        animate={reducedMotion ? undefined : { y: 0, opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 280, damping: 24, delay: 0.12 }}
        className="fixed inset-x-0 bottom-0 z-40 flex justify-center px-2 pb-[calc(0.85rem+env(safe-area-inset-bottom,0px))] sm:px-4 sm:pb-[calc(1rem+env(safe-area-inset-bottom,0px))] lg:hidden"
      >
        <div
          onPointerMove={(e) => {
            if (e.pointerType === "mouse" || e.pointerType === "touch") {
              mobileMouseX.set(e.clientX);
            }
          }}
          onPointerLeave={() => mobileMouseX.set(Infinity)}
          onTouchMove={(e) => {
            const touch = e.touches[0];
            if (touch) mobileMouseX.set(touch.clientX);
          }}
          onTouchEnd={() => mobileMouseX.set(Infinity)}
          className="flex h-[60px] items-end gap-2 rounded-full border border-border bg-surface/92 px-3 pb-2.5 shadow-[0_14px_38px_rgba(37,37,37,0.16)] backdrop-blur-md sm:h-[64px] sm:gap-3 sm:px-4"
        >
          {MOBILE_NAV_ITEMS.map((item) => (
            <MobileDockIcon
              key={item.id}
              id={item.id}
              label={item.label}
              isActive={activeSection === item.id}
              mouseX={mobileMouseX}
              onNavigate={handleNavigate}
              reducedMotion={reducedMotion}
            />
          ))}

          <div className="bg-border/80 mb-2 h-6 w-px shrink-0" aria-hidden="true" />

          <motion.button
            type="button"
            onClick={toggleTheme}
            whileTap={reducedMotion ? undefined : { scale: 0.88, rotate: -15 }}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="flex h-10 w-10 shrink-0 items-center justify-center text-foreground transition-colors duration-200 hover:text-accent"
          >
            <motion.span
              key={isDark ? "sun-mobile" : "moon-mobile"}
              initial={reducedMotion ? false : { rotate: -90, scale: 0.5, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center justify-center"
            >
              {isDark ? (
                <Sun className="h-[18px] w-[18px] stroke-[1.8]" />
              ) : (
                <Moon className="h-[18px] w-[18px] stroke-[1.8]" />
              )}
            </motion.span>
          </motion.button>
        </div>
      </motion.nav>
    </>
  );
}
