"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeftRight, CheckCircle2, Sparkles, Terminal, Zap } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
  color: string;
}

interface CompareSliderProps {
  className?: string;
  initialPosition?: number;
  beforeLabel?: string;
  afterLabel?: string;
  beforeContent?: React.ReactNode;
  afterContent?: React.ReactNode;
  ariaLabel?: string;
}

const DEFAULT_PARTICLE_COLORS = ["#D97745", "#E89B72", "#F5F3EE", "#252525"];

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function buildCurvedClipPolygon(percent: number, bendPx: number, width: number): string {
  if (width <= 0) return `inset(0 ${100 - percent}% 0 0)`;
  const baseX = (percent / 100) * width;
  const steps = 12;
  const points: string[] = ["0% 0%"];

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    // Quadratic bezier x(t) with P0=(baseX,0), P1=(baseX + bendPx*2, 50%), P2=(baseX,100%)
    const curveOffset = 2 * (1 - t) * t * bendPx;
    const xPct = clamp(((baseX + curveOffset) / width) * 100, -5, 105);
    const yPct = t * 100;
    points.push(`${xPct.toFixed(2)}% ${yPct.toFixed(2)}%`);
  }

  points.push("0% 100%");
  return `polygon(${points.join(", ")})`;
}

/**
 * Default "Before" editorial panel — raw wireframe / blueprint idea state.
 */
function DefaultBeforePanel() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#F7F4EE] p-6 select-none sm:p-7">
      {/* Subtle architectural drafting grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(217,211,200,0.55) 1px, transparent 1px), linear-gradient(to bottom, rgba(217,211,200,0.55) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
        aria-hidden="true"
      />

      {/* Corner registration marks */}
      <span className="pointer-events-none absolute top-3 left-3 h-2.5 w-2.5 border-t border-l border-[#C9C2B4]" />
      <span className="pointer-events-none absolute top-3 right-3 h-2.5 w-2.5 border-t border-r border-[#C9C2B4]" />
      <span className="pointer-events-none absolute bottom-3 left-3 h-2.5 w-2.5 border-b border-l border-[#C9C2B4]" />
      <span className="pointer-events-none absolute right-3 bottom-3 h-2.5 w-2.5 border-r border-b border-[#C9C2B4]" />

      {/* Top metadata */}
      <div className="relative z-10 flex items-center justify-between border-b border-dashed border-[#CEC7B9] pb-3">
        <div className="flex items-center gap-2">
          <Terminal className="h-3.5 w-3.5 text-[#8A8479]" />
          <span className="font-mono text-[10px] tracking-[0.16em] text-[#7A756C] uppercase">
            draft_v0.wireframe
          </span>
        </div>
        <span className="rounded-sm border border-dashed border-[#C9C2B4] bg-white/60 px-2 py-0.5 font-mono text-[9px] tracking-[0.14em] text-[#8A8479] uppercase">
          01 · Idea
        </span>
      </div>

      {/* Rough wireframe layout sketch */}
      <div className="relative z-10 my-6 space-y-4">
        <div className="space-y-2">
          <div className="h-2 w-16 rounded-full bg-[#D7D1C5]" />
          <div className="h-7 w-4/5 rounded-md border border-dashed border-[#B9B1A2] bg-white/55 px-3 flex items-center">
            <span className="font-hand text-base text-[#7F796F]">
              turn raw thoughts into UI...
            </span>
          </div>
          <div className="h-3 w-3/5 rounded-full bg-[#E1DCD1]" />
        </div>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <div className="rounded-xl border border-dashed border-[#C5BEB0] bg-white/45 p-3">
            <div className="mb-2 h-2 w-10 rounded-full bg-[#D5CEC2]" />
            <div className="flex items-end gap-1.5 pt-2">
              <div className="h-6 w-full rounded-t bg-[#DFD9CE]" />
              <div className="h-9 w-full rounded-t bg-[#D7D0C3]" />
              <div className="h-7 w-full rounded-t bg-[#DFD9CE]" />
              <div className="h-11 w-full rounded-t bg-[#CBC3B5]" />
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-dashed border-[#C5BEB0] bg-white/45 p-3">
            <div className="space-y-1.5">
              <div className="h-2 w-12 rounded-full bg-[#D5CEC2]" />
              <div className="h-2 w-full rounded-full bg-[#E3DED3]" />
              <div className="h-2 w-4/5 rounded-full bg-[#E3DED3]" />
            </div>
            <div className="mt-3 h-6 w-full rounded-md border border-dashed border-[#C5BEB0] bg-[#EFECE5]" />
          </div>
        </div>

        {/* Sticky-note style handwritten margin annotation */}
        <div className="inline-flex items-center gap-2 rounded-md border border-dashed border-accent/45 bg-accent/[0.06] px-2.5 py-1">
          <span className="font-hand text-base font-semibold text-accent">
            ← drag divider to ship
          </span>
        </div>
      </div>

      {/* Bottom wireframe footer */}
      <div className="relative z-10 grid grid-cols-2 gap-4 border-t border-dashed border-[#CEC7B9] pt-3">
        <div>
          <span className="font-mono text-[9px] tracking-[0.14em] text-[#96928A] uppercase">
            Stage
          </span>
          <p className="mt-0.5 font-mono text-xs text-[#66645F]">Concept &amp; Notes</p>
        </div>
        <div>
          <span className="font-mono text-[9px] tracking-[0.14em] text-[#96928A] uppercase">
            Status
          </span>
          <p className="mt-0.5 font-mono text-xs text-[#66645F]">In Sketchbook</p>
        </div>
      </div>
    </div>
  );
}

/**
 * Default "After" editorial panel — polished dark shipped product state.
 */
function DefaultAfterPanel() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#20211F] p-6 text-[#F5F3EE] select-none sm:p-7">
      {/* Warm ambient glow */}
      <div
        className="pointer-events-none absolute -top-16 -right-12 h-48 w-48 rounded-full bg-accent/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(245,243,238,0.8) 0.7px, transparent 0.7px)",
          backgroundSize: "18px 18px",
        }}
        aria-hidden="true"
      />

      {/* Top header */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-3.5 w-3.5 text-accent" />
          <span className="font-mono text-[10px] tracking-[0.16em] text-[#F5F3EE]/80 uppercase">
            prod.live · v2.0
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/35 bg-accent/15 px-2.5 py-0.5 font-mono text-[9px] tracking-[0.14em] text-[#F5B08C] uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Shipped
        </span>
      </div>

      {/* Polished Product Card UI */}
      <div className="relative z-10 my-6 space-y-4">
        <div className="space-y-1.5">
          <span className="font-mono text-[10px] tracking-[0.16em] text-accent uppercase">
            Web × AI Architecture
          </span>
          <h3 className="font-serif text-xl font-medium tracking-tight text-[#F5F3EE] sm:text-[1.4rem]">
            Designable Real-World Product
          </h3>
          <p className="text-xs leading-relaxed text-[#F5F3EE]/60">
            Fast APIs, tactile interfaces, and production AI workflows shipped cleanly.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <div className="rounded-xl border border-white/10 bg-white/[0.05] p-3 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] tracking-[0.12em] text-[#F5F3EE]/55 uppercase">
                Latency
              </span>
              <Zap className="h-3 w-3 text-accent" />
            </div>
            <div className="mt-1 font-serif text-lg font-semibold text-[#F5F3EE]">
              −40%
            </div>
            <div className="mt-2 flex items-end gap-1.5">
              <div className="h-5 w-full rounded-t bg-white/15" />
              <div className="h-8 w-full rounded-t bg-white/25" />
              <div className="h-6 w-full rounded-t bg-accent/55" />
              <div className="h-10 w-full rounded-t bg-accent" />
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.05] p-3 backdrop-blur-sm">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] tracking-[0.12em] text-[#F5F3EE]/55 uppercase">
                  Impact
                </span>
                <CheckCircle2 className="h-3 w-3 text-[#7EA885]" />
              </div>
              <div className="mt-1 font-serif text-lg font-semibold text-[#F5F3EE]">
                Top 1%
              </div>
              <p className="mt-1 text-[11px] text-[#F5F3EE]/55">
                GSSoC &apos;26 · #31
              </p>
            </div>
            <div className="mt-3 flex h-6 items-center justify-center rounded-md bg-accent px-2 text-[10px] font-semibold tracking-wide text-white">
              Ready to Build
            </div>
          </div>
        </div>
      </div>

      {/* Bottom shipped footer */}
      <div className="relative z-10 grid grid-cols-2 gap-4 border-t border-white/10 pt-3">
        <div>
          <span className="font-mono text-[9px] tracking-[0.14em] text-[#F5F3EE]/45 uppercase">
            Stack
          </span>
          <p className="mt-0.5 font-mono text-xs text-[#F5F3EE]/85">Next.js · AI · Redis</p>
        </div>
        <div>
          <span className="font-mono text-[9px] tracking-[0.14em] text-[#F5F3EE]/45 uppercase">
            Scale
          </span>
          <p className="mt-0.5 font-mono text-xs text-[#F5F3EE]/85">20K+ Daily Users</p>
        </div>
      </div>
    </div>
  );
}

export function CompareSlider({
  className,
  initialPosition = 50,
  beforeLabel = "Idea",
  afterLabel = "Shipped",
  beforeContent,
  afterContent,
  ariaLabel = "Compare raw idea and shipped product",
}: CompareSliderProps) {
  const reducedMotion = useReducedMotion();

  const containerRef = useRef<HTMLDivElement>(null);
  const beforeLayerRef = useRef<HTMLDivElement>(null);
  const afterLayerRef = useRef<HTMLDivElement>(null);
  const linePathRef = useRef<SVGPathElement>(null);
  const glowPathRef = useRef<SVGPathElement>(null);
  const aberrationLeftRef = useRef<SVGPathElement>(null);
  const aberrationRightRef = useRef<SVGPathElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [ariaValue, setAriaValue] = useState(initialPosition);

  const physicsRef = useRef({
    target: initialPosition,
    current: initialPosition,
    prev: initialPosition,
    bend: 0,
    bendVel: 0,
    velocity: 0,
    dragging: false,
    interacted: false,
    idleStart: 0,
    particles: [] as Particle[],
    lastAriaUpdate: 0,
  });

  const spawnParticles = useCallback((x: number, height: number, velocity: number) => {
    const pState = physicsRef.current;
    const count = Math.min(5, Math.floor(Math.abs(velocity) * 0.9));
    if (count <= 0 || pState.particles.length > 75) return;

    const dir = velocity >= 0 ? -1 : 1;
    for (let i = 0; i < count; i++) {
      const spreadY = height * (0.18 + Math.random() * 0.64);
      pState.particles.push({
        x: x + (Math.random() - 0.5) * 6,
        y: spreadY,
        vx: dir * (0.8 + Math.random() * 2.8) + Math.random() * 0.8 - 0.4,
        vy: (Math.random() - 0.5) * 1.8,
        size: 1.4 + Math.random() * 2.2,
        alpha: 0.75 + Math.random() * 0.25,
        life: 0,
        maxLife: 24 + Math.random() * 26,
        color:
          DEFAULT_PARTICLE_COLORS[
            Math.floor(Math.random() * DEFAULT_PARTICLE_COLORS.length)
          ],
      });
    }
  }, []);

  const updatePointerTarget = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = clamp(((clientX - rect.left) / rect.width) * 100, 4, 96);
    physicsRef.current.target = pct;
    physicsRef.current.interacted = true;
  }, []);

  // Main 60fps physics & render loop (bend, blur, aberration, particles)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const state = physicsRef.current;
    state.idleStart = performance.now();
    let rafId = 0;

    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      if (!canvas || !el) return;
      const rect = el.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      const ctx = canvas.getContext("2d");
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    const ro = new ResizeObserver(resizeCanvas);
    ro.observe(el);

    const tick = (now: number) => {
      const rect = el.getBoundingClientRect();
      const width = rect.width || 1;
      const height = rect.height || 1;

      // Gentle single showcase drift before user interacts
      if (!reducedMotion && !state.interacted) {
        const elapsed = (now - state.idleStart) / 1000;
        if (elapsed > 0.9 && elapsed < 3.9) {
          const p = (elapsed - 0.9) / 3.0;
          state.target = 50 + Math.sin(p * Math.PI * 2) * 14;
        } else if (elapsed >= 3.9) {
          state.target = initialPosition;
        }
      }

      // Spring-smooth slider position
      const lerpFactor = reducedMotion ? 1 : state.dragging ? 0.34 : 0.14;
      state.prev = state.current;
      state.current += (state.target - state.current) * lerpFactor;
      if (Math.abs(state.target - state.current) < 0.01) {
        state.current = state.target;
      }

      // Horizontal velocity (% per frame)
      const velocity = state.current - state.prev;
      state.velocity = velocity;

      // Fluid elastic bending divider spring physics
      if (reducedMotion) {
        state.bend = 0;
        state.bendVel = 0;
      } else {
        const targetBend = clamp(-velocity * 10.5, -34, 34);
        const stiffness = 0.22;
        const damping = 0.7;
        state.bendVel = (state.bendVel + (targetBend - state.bend) * stiffness) * damping;
        state.bend += state.bendVel;
      }

      const baseX = (state.current / 100) * width;
      const ctrlX = baseX + state.bend * 2;
      const midY = height / 2;
      const curvedPath = `M ${baseX.toFixed(2)} 0 Q ${ctrlX.toFixed(2)} ${midY.toFixed(2)} ${baseX.toFixed(2)} ${height.toFixed(2)}`;

      // Sync curved clip path on before layer
      if (beforeLayerRef.current) {
        beforeLayerRef.current.style.clipPath = reducedMotion
          ? `inset(0 ${100 - state.current}% 0 0)`
          : buildCurvedClipPolygon(state.current, state.bend, width);
      }

      // Velocity-reactive subtle motion blur on the active approaching layer
      if (!reducedMotion) {
        const speed = Math.abs(velocity);
        const blurPx = clamp(speed * 0.42, 0, 2.2);
        if (beforeLayerRef.current) {
          beforeLayerRef.current.style.filter =
            velocity > 0.15 ? `blur(${blurPx.toFixed(2)}px)` : "none";
        }
        if (afterLayerRef.current) {
          afterLayerRef.current.style.filter =
            velocity < -0.15 ? `blur(${blurPx.toFixed(2)}px)` : "none";
        }
      }

      // Sync divider SVG paths
      if (linePathRef.current) linePathRef.current.setAttribute("d", curvedPath);
      if (glowPathRef.current) {
        glowPathRef.current.setAttribute("d", curvedPath);
        const glowAlpha = clamp(0.18 + Math.abs(velocity) * 0.18, 0.18, 0.85);
        glowPathRef.current.style.opacity = `${glowAlpha.toFixed(2)}`;
      }

      // Velocity-reactive chromatic aberration split along the curved divider
      const split = reducedMotion ? 0 : clamp(Math.abs(velocity) * 2.2, 0, 6);
      if (aberrationLeftRef.current) {
        aberrationLeftRef.current.setAttribute(
          "d",
          `M ${(baseX - split).toFixed(2)} 0 Q ${(ctrlX - split * 1.4).toFixed(2)} ${midY.toFixed(2)} ${(baseX - split).toFixed(2)} ${height.toFixed(2)}`
        );
        aberrationLeftRef.current.style.opacity = split > 0.3 ? "0.65" : "0";
      }
      if (aberrationRightRef.current) {
        aberrationRightRef.current.setAttribute(
          "d",
          `M ${(baseX + split).toFixed(2)} 0 Q ${(ctrlX + split * 1.4).toFixed(2)} ${midY.toFixed(2)} ${(baseX + split).toFixed(2)} ${height.toFixed(2)}`
        );
        aberrationRightRef.current.style.opacity = split > 0.3 ? "0.55" : "0";
      }

      // Sync floating handle at the bent apex (t = 0.5 => offset = 0.5 * bend)
      if (handleRef.current) {
        const handleX = baseX + state.bend * 0.5;
        const tilt = reducedMotion ? 0 : clamp(-velocity * 2.8, -14, 14);
        handleRef.current.style.transform = `translate3d(${handleX.toFixed(2)}px, ${midY.toFixed(2)}px, 0) translate(-50%, -50%) rotate(${tilt.toFixed(1)}deg)`;
      }

      // Spawn & draw spray particles
      if (!reducedMotion) {
        spawnParticles(baseX + state.bend * 0.5, height, velocity);

        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (ctx && canvas) {
          ctx.clearRect(0, 0, width, height);
          const alive: Particle[] = [];
          for (let i = 0; i < state.particles.length; i++) {
            const p = state.particles[i];
            p.life += 1;
            if (p.life >= p.maxLife) continue;
            p.x += p.vx;
            p.y += p.vy;
            p.vx *= 0.96;
            p.vy += 0.04;
            const progress = p.life / p.maxLife;
            const a = p.alpha * (1 - progress);
            ctx.globalAlpha = a;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * (1 - progress * 0.35), 0, Math.PI * 2);
            ctx.fill();
            alive.push(p);
          }
          ctx.globalAlpha = 1;
          state.particles = alive;
        }
      }

      // Throttle ARIA state sync
      if (now - state.lastAriaUpdate > 120) {
        const rounded = Math.round(state.current);
        setAriaValue((prev) => (prev === rounded ? prev : rounded));
        state.lastAriaUpdate = now;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [initialPosition, reducedMotion, spawnParticles]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    physicsRef.current.dragging = true;
    setIsDragging(true);
    updatePointerTarget(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!physicsRef.current.dragging) return;
    updatePointerTarget(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    physicsRef.current.dragging = false;
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 4;
    let next: number | null = null;
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      next = physicsRef.current.target - step;
    } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      next = physicsRef.current.target + step;
    } else if (e.key === "Home") {
      next = 4;
    } else if (e.key === "End") {
      next = 96;
    }
    if (next !== null) {
      e.preventDefault();
      physicsRef.current.interacted = true;
      physicsRef.current.target = clamp(next, 4, 96);
    }
  };

  return (
    <div className={cn("w-full", className)}>
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label={ariaLabel}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={ariaValue}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className={cn(
          "group relative aspect-[4/3.6] w-full touch-none overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_24px_60px_rgba(37,37,37,0.08)] outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:aspect-[4/3.35]",
          isDragging ? "cursor-grabbing" : "cursor-ew-resize"
        )}
      >
        {/* AFTER Layer (Base — Shipped dark product) */}
        <div
          ref={afterLayerRef}
          className="absolute inset-0 will-change-[filter]"
        >
          {afterContent ?? <DefaultAfterPanel />}
        </div>

        {/* BEFORE Layer (Top clipped with fluid curved edge — Raw idea wireframe) */}
        <div
          ref={beforeLayerRef}
          className="absolute inset-0 will-change-[clip-path,filter]"
          style={{ clipPath: `inset(0 ${100 - initialPosition}% 0 0)` }}
        >
          {beforeContent ?? <DefaultBeforePanel />}
        </div>

        {/* Particle spray overlay canvas */}
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute inset-0 z-20 h-full w-full"
          aria-hidden="true"
        />

        {/* Dynamic bending SVG divider with chromatic split & warm glow */}
        <svg
          className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
          aria-hidden="true"
        >
          <path
            ref={aberrationLeftRef}
            fill="none"
            stroke="#D97745"
            strokeWidth="2.5"
            style={{ opacity: 0 }}
          />
          <path
            ref={aberrationRightRef}
            fill="none"
            stroke="#7899B5"
            strokeWidth="2.5"
            style={{ opacity: 0 }}
          />
          <path
            ref={glowPathRef}
            fill="none"
            stroke="#D97745"
            strokeWidth="6"
            strokeLinecap="round"
            style={{ filter: "blur(5px)", opacity: 0.22 }}
          />
          <path
            ref={linePathRef}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            style={{
              filter: "drop-shadow(0 0 6px rgba(37,37,37,0.35))",
            }}
          />
        </svg>

        {/* Tactile handle knob tracking the curved apex */}
        <div
          ref={handleRef}
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute top-0 left-0 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-white/80 bg-surface text-foreground shadow-[0_8px_24px_rgba(37,37,37,0.22)] transition-[scale,border-color,background-color] duration-150 will-change-transform",
            isDragging
              ? "scale-110 border-accent bg-accent text-white"
              : "group-hover:scale-105 group-hover:border-accent/60"
          )}
        >
          <ArrowLeftRight className="h-4 w-4 stroke-[2.2]" />
        </div>
      </div>

      {/* Subtle caption row beneath slider */}
      <div className="mt-3 flex items-center justify-between px-1">
        <span className="font-mono text-[10px] tracking-[0.16em] text-text-muted uppercase">
          {beforeLabel}
        </span>
        <span className="font-mono text-[10px] tracking-[0.14em] text-accent uppercase">
          Drag to compare
        </span>
        <span className="font-mono text-[10px] tracking-[0.16em] text-text-muted uppercase">
          {afterLabel}
        </span>
      </div>
    </div>
  );
}
