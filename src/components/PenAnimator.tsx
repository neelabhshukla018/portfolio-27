"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { PORTFOLIO_STROKES } from "@/lib/animations";
import { FountainPenSvg } from "@/components/FountainPenSvg";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const VIEWBOX_W = 540;
const VIEWBOX_H = 135;
// Nib tip inside FountainPenSvg viewBox (144x144) is at (12, 132)
const NIB_TIP_RATIO_X = 12 / 144;
const NIB_TIP_RATIO_Y = 132 / 144;

interface PenAnimatorProps {
  className?: string;
}

export function PenAnimator({ className }: PenAnimatorProps) {
  const pathRefs = useRef<Array<SVGPathElement | null>>([]);
  const penWrapperRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const runIdRef = useRef(0);
  const reducedMotion = useReducedMotion();

  const [isWriting, setIsWriting] = useState(false);
  const [hasCompleted, setHasCompleted] = useState(false);
  const [replayCount, setReplayCount] = useState(0);

  const showStaticCompleted = useCallback(() => {
    pathRefs.current.forEach((pathEl) => {
      if (!pathEl) return;
      pathEl.style.strokeDasharray = "none";
      pathEl.style.strokeDashoffset = "0";
      pathEl.style.opacity = "1";
    });
    if (penWrapperRef.current) {
      penWrapperRef.current.style.left = "92%";
      penWrapperRef.current.style.top = "78%";
      penWrapperRef.current.style.transform = `translate(-${NIB_TIP_RATIO_X * 100}%, -${NIB_TIP_RATIO_Y * 100}%) rotate(6deg) scale(0.92)`;
      penWrapperRef.current.style.opacity = "1";
    }
    setIsWriting(false);
    setHasCompleted(true);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      showStaticCompleted();
      return;
    }

    const currentRun = ++runIdRef.current;
    const lengths: number[] = [];

    // Prepare every stroke hidden
    PORTFOLIO_STROKES.forEach((stroke, idx) => {
      const el = pathRefs.current[idx];
      if (!el) {
        lengths.push(0);
        return;
      }
      const len = el.getTotalLength();
      lengths.push(len);
      el.style.strokeDasharray = `${len}`;
      el.style.strokeDashoffset = `${len}`;
      el.style.opacity = "1";
    });

    const penEl = penWrapperRef.current;
    if (penEl) {
      penEl.style.opacity = "0";
      penEl.style.left = "74%";
      penEl.style.top = "12%";
      penEl.style.transform = `translate(-${NIB_TIP_RATIO_X * 100}%, -${NIB_TIP_RATIO_Y * 100}%) rotate(10deg) scale(0.96)`;
    }

    setIsWriting(false);
    setHasCompleted(false);

    const lastStroke = PORTFOLIO_STROKES[PORTFOLIO_STROKES.length - 1];
    const totalWriteDuration = lastStroke.delay + lastStroke.duration;
    const entryDuration = 480;
    const settleDuration = 650;
    const startTime = performance.now();

    const firstStartPt = pathRefs.current[0]?.getPointAtLength(0) ?? { x: 28, y: 104 };
    const finalEndPt =
      pathRefs.current[PORTFOLIO_STROKES.length - 1]?.getPointAtLength(
        lengths[PORTFOLIO_STROKES.length - 1] || 0
      ) ?? { x: 466, y: 113 };

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

    const tick = (now: number) => {
      if (runIdRef.current !== currentRun) return;
      const elapsed = now - startTime;

      // Phase 1: Pen glides in from upper-right to start of 'P'
      if (elapsed < entryDuration) {
        const p = easeOutQuart(elapsed / entryDuration);
        const startX = 68;
        const startY = 8;
        const targetX = (firstStartPt.x / VIEWBOX_W) * 100;
        const targetY = (firstStartPt.y / VIEWBOX_H) * 100;

        if (penEl) {
          penEl.style.opacity = `${Math.min(1, p * 1.4)}`;
          penEl.style.left = `${startX + (targetX - startX) * p}%`;
          penEl.style.top = `${startY + (targetY - startY) * p}%`;
          penEl.style.transform = `translate(-${NIB_TIP_RATIO_X * 100}%, -${NIB_TIP_RATIO_Y * 100}%) rotate(${14 - 14 * p}deg) scale(${0.95 + 0.05 * p})`;
        }

        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      // Phase 2: Stroke-by-stroke handwriting
      const writeElapsed = elapsed - entryDuration;
      if (writeElapsed <= totalWriteDuration) {
        let activeStrokeFound = false;
        let tipX = finalEndPt.x;
        let tipY = finalEndPt.y;
        let liftOffset = 0;

        for (let i = 0; i < PORTFOLIO_STROKES.length; i++) {
          const stroke = PORTFOLIO_STROKES[i];
          const el = pathRefs.current[i];
          const len = lengths[i];
          if (!el || len === 0) continue;

          if (writeElapsed < stroke.delay) {
            el.style.strokeDashoffset = `${len}`;
          } else if (writeElapsed >= stroke.delay + stroke.duration) {
            el.style.strokeDashoffset = "0";
          } else {
            const rawT = (writeElapsed - stroke.delay) / stroke.duration;
            const easedT = easeInOutCubic(rawT);
            el.style.strokeDashoffset = `${len * (1 - easedT)}`;
            const pt = el.getPointAtLength(len * easedT);
            tipX = pt.x;
            tipY = pt.y;
            activeStrokeFound = true;
          }
        }

        // Between disconnected strokes, gently glide between previous end and next start
        if (!activeStrokeFound) {
          let prevEnd = firstStartPt;
          let nextStart = finalEndPt;
          let prevEndTime = 0;
          let nextStartTime = totalWriteDuration;

          for (let i = 0; i < PORTFOLIO_STROKES.length; i++) {
            const s = PORTFOLIO_STROKES[i];
            const el = pathRefs.current[i];
            if (!el) continue;
            if (s.delay + s.duration <= writeElapsed) {
              prevEnd = el.getPointAtLength(lengths[i]);
              prevEndTime = s.delay + s.duration;
            } else if (s.delay > writeElapsed) {
              nextStart = el.getPointAtLength(0);
              nextStartTime = s.delay;
              break;
            }
          }

          const gap = Math.max(1, nextStartTime - prevEndTime);
          const gt = Math.min(1, Math.max(0, (writeElapsed - prevEndTime) / gap));
          tipX = prevEnd.x + (nextStart.x - prevEnd.x) * gt;
          tipY = prevEnd.y + (nextStart.y - prevEnd.y) * gt;
          liftOffset = Math.sin(gt * Math.PI) * 3.5;
        }

        setIsWriting(activeStrokeFound);

        if (penEl) {
          const wobble = activeStrokeFound ? Math.sin(writeElapsed * 0.025) * 1.8 : 4;
          penEl.style.opacity = "1";
          penEl.style.left = `${(tipX / VIEWBOX_W) * 100}%`;
          penEl.style.top = `${(tipY / VIEWBOX_H) * 100 - liftOffset}%`;
          penEl.style.transform = `translate(-${NIB_TIP_RATIO_X * 100}%, -${NIB_TIP_RATIO_Y * 100}%) rotate(${wobble}deg) scale(${activeStrokeFound ? 1 : 0.98})`;
        }

        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      // Phase 3: Ensure every stroke is crisp & rest pen gracefully aside
      PORTFOLIO_STROKES.forEach((_, idx) => {
        const el = pathRefs.current[idx];
        if (el) el.style.strokeDashoffset = "0";
      });
      setIsWriting(false);

      const settleElapsed = writeElapsed - totalWriteDuration;
      if (settleElapsed < settleDuration) {
        const sp = easeOutQuart(settleElapsed / settleDuration);
        const startX = (finalEndPt.x / VIEWBOX_W) * 100;
        const startY = (finalEndPt.y / VIEWBOX_H) * 100;
        const endX = 93;
        const endY = 76;

        if (penEl) {
          penEl.style.left = `${startX + (endX - startX) * sp}%`;
          penEl.style.top = `${startY + (endY - startY) * sp}%`;
          penEl.style.transform = `translate(-${NIB_TIP_RATIO_X * 100}%, -${NIB_TIP_RATIO_Y * 100}%) rotate(${7 * sp}deg) scale(${1 - 0.08 * sp})`;
        }

        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      showStaticCompleted();
    };

    const delayTimer = window.setTimeout(() => {
      if (runIdRef.current === currentRun) {
        rafRef.current = requestAnimationFrame(tick);
      }
    }, 280);

    return () => {
      window.clearTimeout(delayTimer);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [reducedMotion, replayCount, showStaticCompleted]);

  const handleReplay = () => {
    setReplayCount((c) => c + 1);
  };

  return (
    <div className={className}>
      <div className="relative w-full max-w-[540px] select-none">
        {/* Accessible text fallback for screen readers & SEO */}
        <span className="sr-only">Portfolio.</span>

        {/* Handwritten SVG Canvas */}
        <svg
          viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
          fill="none"
          className="h-auto w-full overflow-visible"
          aria-hidden="true"
        >
          {/* Faint editorial drafting baseline */}
          <line
            x1="12"
            y1="103"
            x2="510"
            y2="103"
            stroke="#DEDAD1"
            strokeWidth="1"
            strokeDasharray="4 6"
          />

          {/* Faint ghost calligraphy guide so layout never feels empty before stroke completes */}
          {PORTFOLIO_STROKES.map((stroke) => (
            <path
              key={`guide-${stroke.id}`}
              d={stroke.d}
              stroke="#DEDAD1"
              strokeWidth={stroke.id === "stroke-underline" ? 1.5 : 4.2}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={0.32}
            />
          ))}

          {/* Animated ink strokes */}
          {PORTFOLIO_STROKES.map((stroke, idx) => {
            const isOrangeAccent =
              stroke.id === "stroke-dot" || stroke.id === "stroke-underline";
            return (
              <path
                key={stroke.id}
                ref={(el) => {
                  pathRefs.current[idx] = el;
                }}
                d={stroke.d}
                stroke={isOrangeAccent ? "#D97745" : "#252525"}
                strokeWidth={
                  stroke.id === "stroke-dot"
                    ? 7.2
                    : stroke.id === "stroke-underline"
                      ? 2.2
                      : 4.9
                }
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            );
          })}
        </svg>

        {/* Animated 3D-styled Fountain Pen tracking the exact nib position */}
        <div
          ref={penWrapperRef}
          className="pointer-events-none absolute z-20 hidden w-[clamp(5.25rem,11vw,7.75rem)] will-change-transform sm:block"
          style={{
            left: "92%",
            top: "76%",
            transform: `translate(-${NIB_TIP_RATIO_X * 100}%, -${NIB_TIP_RATIO_Y * 100}%) rotate(6deg) scale(0.92)`,
            opacity: reducedMotion ? 1 : 0,
          }}
          aria-hidden="true"
        >
          <FountainPenSvg isWriting={isWriting} className="h-auto w-full" />
        </div>
      </div>

      {/* Subtle replay trigger once writing completes */}
      <div className="mt-1 flex items-center gap-3 pl-1">
        <span className="font-hand text-text-secondary text-lg md:text-xl">
          signed in warm ink
        </span>
        {hasCompleted && !reducedMotion && (
          <button
            type="button"
            onClick={handleReplay}
            className="text-text-muted hover:text-accent inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors"
            aria-label="Replay Portfolio handwriting animation"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Replay</span>
          </button>
        )}
      </div>
    </div>
  );
}
