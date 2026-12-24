"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface LanyardCardProps {
  imageSrc?: string;
  name?: string;
  className?: string;
}

interface RopeNode {
  x: number;
  y: number;
  oldX: number;
  oldY: number;
}

const NODE_COUNT = 7; // 0 = fixed top anchor, last = clasp attachment on card
const REST_SEGMENT = 20; // ~120px resting strap length
const GRAVITY = 0.58;
const DAMPING = 0.985;
const CONSTRAINT_ITERS = 10;
const CARD_W = 248;
const CARD_H = 358;
const CLASP_OFFSET_Y = 8; // Card top hangs cleanly below the metal crimp clamp

function buildSmoothPath(nodes: RopeNode[]): string {
  if (nodes.length < 2) return "";
  let d = `M ${nodes[0].x.toFixed(1)} ${nodes[0].y.toFixed(1)}`;
  for (let i = 1; i < nodes.length - 1; i++) {
    const midX = (nodes[i].x + nodes[i + 1].x) / 2;
    const midY = (nodes[i].y + nodes[i + 1].y) / 2;
    d += ` Q ${nodes[i].x.toFixed(1)} ${nodes[i].y.toFixed(1)} ${midX.toFixed(1)} ${midY.toFixed(1)}`;
  }
  const last = nodes[nodes.length - 1];
  d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
  return d;
}

export function LanyardCard({
  imageSrc = "/images/neelabh-lanyard.jpg",
  name = "Neelabh Shukla",
  className = "",
}: LanyardCardProps) {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const strapMainRef = useRef<SVGPathElement>(null);
  const strapEdgeRef = useRef<SVGPathElement>(null);
  const strapStitchRef = useRef<SVGPathElement>(null);
  const strapMarkRef = useRef<SVGGElement>(null);
  const claspRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number | null;
    offsetX: number;
    offsetY: number;
    targetX: number;
    targetY: number;
    lastX: number;
    lastY: number;
    velX: number;
    velY: number;
  }>({
    active: false,
    pointerId: null,
    offsetX: 0,
    offsetY: 0,
    targetX: 0,
    targetY: 0,
    lastX: 0,
    lastY: 0,
    velX: 0,
    velY: 0,
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let width = container.clientWidth || 380;
    let anchorX = width / 2;
    const anchorY = -6;

    // Initialize hanging rope with a gentle initial side tilt for a natural drop-in swing
    const initialSwing = reducedMotion ? 0 : 72;
    const nodes: RopeNode[] = Array.from({ length: NODE_COUNT }, (_, i) => {
      const t = i / (NODE_COUNT - 1);
      const x = anchorX + initialSwing * t * t;
      const y = anchorY + i * REST_SEGMENT - (reducedMotion ? 0 : 12 * (1 - t));
      return { x, y, oldX: x, oldY: y };
    });

    let cardAngle = reducedMotion ? 0 : 0.16;
    let cardAngVel = 0;
    let rafId: number | null = null;
    let started = false;
    let frameCount = 0;
    let hoverTiltX = 0;
    let hoverTiltY = 0;
    let currentTiltX = 0;
    let currentTiltY = 0;

    const resizeObserver = new ResizeObserver(() => {
      width = container.clientWidth || 380;
      anchorX = width / 2;
    });
    resizeObserver.observe(container);

    const render = () => {
      const d = buildSmoothPath(nodes);
      strapMainRef.current?.setAttribute("d", d);
      strapEdgeRef.current?.setAttribute("d", d);
      strapStitchRef.current?.setAttribute("d", d);

      const end = nodes[NODE_COUNT - 1];
      const prev = nodes[NODE_COUNT - 2];
      const strapAngle = Math.atan2(end.x - prev.x, end.y - prev.y);
      const strapDeg = (-strapAngle * 180) / Math.PI;
      const cardDeg = (-cardAngle * 180) / Math.PI;

      // Keep strap monogram centered along the middle of the woven ribbon
      if (strapMarkRef.current) {
        const midA = nodes[2];
        const midB = nodes[3];
        const mx = (midA.x + midB.x) / 2;
        const my = (midA.y + midB.y) / 2;
        const mAngle = (Math.atan2(midB.x - midA.x, midB.y - midA.y) * -180) / Math.PI;
        strapMarkRef.current.setAttribute(
          "transform",
          `translate(${mx.toFixed(1)}, ${my.toFixed(1)}) rotate(${mAngle.toFixed(2)})`
        );
      }

      if (claspRef.current) {
        claspRef.current.style.transform = `translate3d(${end.x.toFixed(1)}px, ${end.y.toFixed(1)}px, 0) translate(-50%, -18px) rotate(${strapDeg.toFixed(2)}deg)`;
      }

      if (cardRef.current) {
        // Subtle 3D tilt combining velocity and hover position
        const targetTx = dragStateRef.current.active
          ? Math.max(-14, Math.min(14, dragStateRef.current.velY * 0.45))
          : hoverTiltX;
        const targetTy = dragStateRef.current.active
          ? Math.max(-16, Math.min(16, -dragStateRef.current.velX * 0.5))
          : hoverTiltY;
        currentTiltX += (targetTx - currentTiltX) * 0.14;
        currentTiltY += (targetTy - currentTiltY) * 0.14;

        cardRef.current.style.transform =
          `translate3d(${end.x.toFixed(1)}px, ${end.y.toFixed(1)}px, 0) ` +
          `translate(-50%, ${CLASP_OFFSET_Y}px) ` +
          `perspective(900px) ` +
          `rotateZ(${cardDeg.toFixed(2)}deg) ` +
          `rotateX(${currentTiltX.toFixed(2)}deg) ` +
          `rotateY(${currentTiltY.toFixed(2)}deg)`;
      }

      if (glareRef.current) {
        const gx = 50 + currentTiltY * 2.4 + Math.sin(cardAngle * 2) * 18;
        const gy = 30 - currentTiltX * 2.1;
        glareRef.current.style.background =
          `radial-gradient(circle at ${gx.toFixed(1)}% ${gy.toFixed(1)}%, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.06) 35%, transparent 68%)`;
      }
    };

    const step = () => {
      frameCount += 1;

      if (!reducedMotion) {
        // Verlet integration
        for (let i = 1; i < NODE_COUNT; i++) {
          const n = nodes[i];
          const vx = (n.x - n.oldX) * DAMPING;
          const vy = (n.y - n.oldY) * DAMPING;
          n.oldX = n.x;
          n.oldY = n.y;
          // Gentle ambient breeze when idle so the badge feels alive
          const breeze =
            !dragStateRef.current.active && i === NODE_COUNT - 1
              ? Math.sin(frameCount * 0.018) * 0.035
              : 0;
          n.x += vx + breeze;
          n.y += vy + GRAVITY;
        }
      }

      // Pin top anchor
      nodes[0].x = anchorX;
      nodes[0].y = anchorY;
      nodes[0].oldX = anchorX;
      nodes[0].oldY = anchorY;

      // Pin end node directly to pointer while dragging
      const drag = dragStateRef.current;
      if (drag.active) {
        const end = nodes[NODE_COUNT - 1];
        const clampedX = Math.max(40, Math.min(width - 40, drag.targetX));
        const clampedY = Math.max(54, Math.min(340, drag.targetY));
        drag.velX = clampedX - end.x;
        drag.velY = clampedY - end.y;
        end.oldX = end.x;
        end.oldY = end.y;
        end.x = clampedX;
        end.y = clampedY;
      }

      // Distance constraints (keep strap smoothly curved and taut)
      for (let iter = 0; iter < CONSTRAINT_ITERS; iter++) {
        nodes[0].x = anchorX;
        nodes[0].y = anchorY;
        if (drag.active) {
          const end = nodes[NODE_COUNT - 1];
          end.x = Math.max(40, Math.min(width - 40, drag.targetX));
          end.y = Math.max(54, Math.min(340, drag.targetY));
        }
        for (let i = 0; i < NODE_COUNT - 1; i++) {
          const a = nodes[i];
          const b = nodes[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 0.001;
          const diff = (dist - REST_SEGMENT) / dist;
          const aFixed = i === 0;
          const bFixed = drag.active && i + 1 === NODE_COUNT - 1;
          if (!aFixed && !bFixed) {
            a.x += dx * diff * 0.5;
            a.y += dy * diff * 0.5;
            b.x -= dx * diff * 0.5;
            b.y -= dy * diff * 0.5;
          } else if (aFixed && !bFixed) {
            b.x -= dx * diff;
            b.y -= dy * diff;
          } else if (!aFixed && bFixed) {
            a.x += dx * diff;
            a.y += dy * diff;
          }
        }
      }

      // Angular spring physics for realistic card swing
      const end = nodes[NODE_COUNT - 1];
      const prev = nodes[NODE_COUNT - 2];
      const targetAngle = reducedMotion
        ? 0
        : Math.atan2(end.x - prev.x, Math.max(4, end.y - prev.y)) * 0.82 -
          Math.max(-0.22, Math.min(0.22, (end.x - end.oldX) * 0.012));

      cardAngVel += (targetAngle - cardAngle) * 0.14;
      cardAngVel *= 0.86;
      cardAngle += cardAngVel;

      render();
      rafId = requestAnimationFrame(step);
    };

    const startLoop = () => {
      if (started) return;
      started = true;
      rafId = requestAnimationFrame(step);
    };

    // Start swinging smoothly as soon as the card scrolls into view
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          startLoop();
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(container);
    render();

    // Pointer interaction handlers
    const drag = dragStateRef.current;
    const cardEl = cardRef.current;
    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      const rect = container.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      const end = nodes[NODE_COUNT - 1];

      drag.active = true;
      drag.pointerId = e.pointerId;
      drag.offsetX = end.x - px;
      drag.offsetY = end.y - py;
      drag.targetX = end.x;
      drag.targetY = end.y;
      drag.lastX = px;
      drag.lastY = py;
      drag.velX = 0;
      drag.velY = 0;

      cardEl?.setPointerCapture(e.pointerId);
      if (cardEl) cardEl.style.cursor = "grabbing";
      startLoop();
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;

      if (drag.active && drag.pointerId === e.pointerId) {
        drag.targetX = px + drag.offsetX;
        drag.targetY = py + drag.offsetY;
        drag.lastX = px;
        drag.lastY = py;
        return;
      }

      // Subtle hover tilt when cursor glides over the badge
      if (cardEl) {
        const cardRect = cardEl.getBoundingClientRect();
        const nx = (e.clientX - (cardRect.left + cardRect.width / 2)) / (cardRect.width / 2);
        const ny = (e.clientY - (cardRect.top + cardRect.height / 2)) / (cardRect.height / 2);
        if (Math.abs(nx) <= 1.2 && Math.abs(ny) <= 1.2) {
          hoverTiltY = nx * 8;
          hoverTiltX = -ny * 7;
        } else {
          hoverTiltX = 0;
          hoverTiltY = 0;
        }
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!drag.active || drag.pointerId !== e.pointerId) return;
      const end = nodes[NODE_COUNT - 1];
      // Impart throw momentum on release
      end.oldX = end.x - Math.max(-28, Math.min(28, drag.velX * 1.15));
      end.oldY = end.y - Math.max(-22, Math.min(22, drag.velY * 1.05));
      cardAngVel += Math.max(-0.18, Math.min(0.18, -drag.velX * 0.008));

      drag.active = false;
      drag.pointerId = null;
      if (cardEl) {
        try {
          cardEl.releasePointerCapture(e.pointerId);
        } catch {
          // Ignore if capture was already released
        }
        cardEl.style.cursor = "grab";
      }
    };

    const onPointerLeave = () => {
      hoverTiltX = 0;
      hoverTiltY = 0;
    };

    cardEl?.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    container.addEventListener("pointerleave", onPointerLeave);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      io.disconnect();
      resizeObserver.disconnect();
      cardEl?.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      container.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      className={`relative h-[475px] w-full select-none overflow-visible sm:h-[505px] ${className}`}
      aria-label={`Interactive hanging ID card for ${name}`}
    >
      {/* Flexible textured woven nylon lanyard strap */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-visible"
      >
        <defs>
          <pattern
            id="lanyard-nylon-weave"
            width="4"
            height="4"
            patternUnits="userSpaceOnUse"
          >
            <rect width="4" height="4" fill="#171718" />
            <rect x="0" y="0" width="2" height="2" fill="#232326" />
            <rect x="2" y="2" width="2" height="2" fill="#202023" />
          </pattern>
        </defs>
        {/* Soft drop shadow behind strap */}
        <path
          ref={strapEdgeRef}
          fill="none"
          stroke="rgba(0,0,0,0.22)"
          strokeWidth="34"
          strokeLinecap="butt"
        />
        {/* Textured dark woven nylon strap */}
        <path
          ref={strapMainRef}
          fill="none"
          stroke="url(#lanyard-nylon-weave)"
          strokeWidth="30"
          strokeLinecap="butt"
        />
        {/* Subtle edge seam sheen */}
        <path
          ref={strapStitchRef}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="26"
          strokeLinecap="butt"
        />
        {/* Minimal white geometric orbital mark centered on strap */}
        <g ref={strapMarkRef}>
          <ellipse
            cx="0"
            cy="0"
            rx="8.5"
            ry="3.6"
            fill="none"
            stroke="rgba(255,255,255,0.9)"
            strokeWidth="1.5"
            transform="rotate(30)"
          />
          <ellipse
            cx="0"
            cy="0"
            rx="8.5"
            ry="3.6"
            fill="none"
            stroke="rgba(255,255,255,0.9)"
            strokeWidth="1.5"
            transform="rotate(-30)"
          />
          <ellipse
            cx="0"
            cy="0"
            rx="8.5"
            ry="3.6"
            fill="none"
            stroke="rgba(255,255,255,0.9)"
            strokeWidth="1.5"
            transform="rotate(90)"
          />
        </g>
      </svg>

      {/* Brushed-gunmetal crimp clamp + chrome eyelet + curved split O-ring */}
      <div
        ref={claspRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-30 flex flex-col items-center will-change-transform"
      >
        {/* Rounded metallic crimp clamp */}
        <div className="relative h-[22px] w-[42px] rounded-[6px] border border-[#9DA3AA]/55 bg-gradient-to-b from-[#7E838A] via-[#54585E] to-[#3B3E44] shadow-[0_3px_8px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.45),inset_0_-1px_0_rgba(0,0,0,0.35)]" />
        {/* Tiny chrome swivel eye loop */}
        <div className="-mt-[2px] h-[10px] w-[13px] rounded-b-full border-[2.5px] border-t-0 border-[#CFD4DA] bg-transparent shadow-[0_2px_4px_rgba(0,0,0,0.35)]" />
        {/* Curved brushed-silver split O-ring hooking cleanly into card slot */}
        <svg
          width="36"
          height="32"
          viewBox="0 0 36 32"
          fill="none"
          className="-mt-[6px] overflow-visible"
        >
          <defs>
            <linearGradient id="lanyard-oring" x1="0" y1="0" x2="36" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F2F4F7" />
              <stop offset="40%" stopColor="#9EA4AC" />
              <stop offset="72%" stopColor="#E6E9ED" />
              <stop offset="100%" stopColor="#5C6066" />
            </linearGradient>
          </defs>
          {/* Ring shadow */}
          <path
            d="M 21 3 C 10 3, 7 25, 19 26 C 24 26.5, 28 21, 27 14"
            stroke="rgba(0,0,0,0.32)"
            strokeWidth="4.2"
            strokeLinecap="round"
            transform="translate(1,1)"
          />
          {/* Glossy silver split ring */}
          <path
            d="M 21 3 C 10 3, 7 25, 19 26 C 24 26.5, 28 21, 27 14"
            stroke="url(#lanyard-oring)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {/* Thin specular highlight arc */}
          <path
            d="M 19 4 C 11 5, 9 22, 18 24.5"
            stroke="rgba(255,255,255,0.65)"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Draggable glossy ID badge card */}
      <div
        ref={cardRef}
        style={{
          width: `${CARD_W}px`,
          height: `${CARD_H}px`,
          touchAction: "none",
          cursor: "grab",
        }}
        className="absolute top-0 left-0 z-20 origin-[50%_18px] overflow-hidden rounded-[22px] border border-border/90 bg-gradient-to-b from-[#232527] to-[#1D1F21] pt-12 shadow-[0_26px_54px_-16px_rgba(32,20,24,0.34),0_6px_18px_-6px_rgba(32,20,24,0.18),inset_0_1px_0_rgba(255,255,255,0.2)] will-change-transform dark:shadow-[0_28px_60px_-14px_rgba(0,0,0,0.68),0_8px_20px_-6px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)]"
      >
        {/* Clean horizontal punched lanyard slot */}
        <div
          aria-hidden="true"
          className="absolute top-[18px] left-1/2 z-20 h-[11px] w-[52px] -translate-x-1/2 rounded-full bg-background shadow-[inset_0_2px_4px_rgba(0,0,0,0.45)]"
        />

        {/* Full-bleed portrait photo sitting cleanly below the clip */}
        <div className="relative h-full w-full overflow-hidden bg-[#1D1B1C]">
          <img
            src={imageSrc}
            alt={name}
            draggable={false}
            className="h-full w-full object-cover object-top select-none"
          />

          {/* Stylish vertical name along left edge */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-2.5 z-10 origin-center rotate-180 font-hand text-[2.2rem] leading-none font-bold tracking-[0.06em] text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)] [writing-mode:vertical-rl]"
          >
            Neelabh
          </span>
        </div>

        {/* Moving glossy plastic laminate sheen */}
        <div
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-200"
        />
      </div>
    </div>
  );
}
