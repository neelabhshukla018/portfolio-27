"use client";

import React from "react";
import { motion } from "framer-motion";
import type { CertificateItem } from "@/lib/data";
import { EDITORIAL_EASE } from "@/lib/animations";
import { SectionHeader } from "@/components/SectionHeader";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface CertificatesGalleryProps {
  certificates: CertificateItem[];
}

interface PhotoFrameProps {
  cert: CertificateItem;
  aspectClass: string;
  tilt?: number;
  delay?: number;
  reducedMotion: boolean;
  className?: string;
}

function PhotoFrame({
  cert,
  aspectClass,
  tilt = 0,
  delay = 0,
  reducedMotion,
  className,
}: PhotoFrameProps) {
  return (
    <motion.figure
      initial={
        reducedMotion ? undefined : { opacity: 0, y: 24, rotate: tilt }
      }
      whileInView={
        reducedMotion ? undefined : { opacity: 1, y: 0, rotate: tilt }
      }
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.65,
        delay,
        ease: EDITORIAL_EASE,
      }}
      className={cn("flex w-full flex-col items-center", className)}
    >
      {/* Subtle brass wall pin & angled hanging wire */}
      <div
        aria-hidden="true"
        className="relative z-10 -mb-[1px] flex h-6 w-32 items-start justify-center sm:h-7 sm:w-36"
      >
        <svg
          viewBox="0 0 144 28"
          className="h-full w-full overflow-visible"
          fill="none"
        >
          <path
            d="M 18 28 L 72 6 L 126 28"
            stroke="rgba(116, 90, 82, 0.4)"
            strokeWidth="1.1"
          />
        </svg>
        <span className="absolute top-[2px] h-2.5 w-2.5 rounded-full border border-[#7F645A]/70 bg-gradient-to-br from-[#EAD5C8] via-[#C6A293] to-[#805F54] shadow-[0_2px_4px_rgba(48,35,38,0.34)]" />
      </div>

      {/* Static museum photo frame — display only */}
      <div
        className={cn(
          "relative w-full rounded-[3px] p-[9px] sm:p-[12px]",
          "bg-gradient-to-br from-[#523C40] via-[#342428] to-[#23181B]",
          "shadow-[0_22px_44px_-14px_rgba(48,35,38,0.34),0_8px_18px_-8px_rgba(48,35,38,0.2),inset_0_1px_0_rgba(255,246,240,0.26),inset_0_-1px_0_rgba(0,0,0,0.45)]"
        )}
      >
        {/* Fine antique rose-brass inner fillet */}
        <div className="border border-[#CFAF9F]/60 bg-gradient-to-br from-[#684F4E] to-[#3B2A2D] p-[2px]">
          {/* Acid-free warm cream mat board */}
          <div className="relative bg-[#FCF6F2] p-2.5 shadow-[inset_0_2px_7px_rgba(48,35,38,0.16),inset_0_-1px_2px_rgba(255,255,255,0.85)] sm:p-3.5">
            {/* Recessed window holding the certificate */}
            <div
              className={cn(
                "relative w-full overflow-hidden rounded-[1px] border border-[#DFCECA] bg-white shadow-[inset_0_1px_5px_rgba(48,35,38,0.12)]",
                aspectClass
              )}
            >
              <img
                src={cert.src}
                alt={`${cert.title}${cert.issuer ? ` — ${cert.issuer}` : ""}`}
                loading="lazy"
                draggable={false}
                className="h-full w-full select-none object-contain"
              />

              {/* Subtle protective glass reflection */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,rgba(255,255,255,0.22)_0%,rgba(255,255,255,0.04)_28%,transparent_48%,transparent_72%,rgba(255,248,244,0.1)_100%)] opacity-50"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Museum plaque beneath frame */}
      <figcaption className="mt-4 flex max-w-[94%] flex-col items-center rounded-sm border border-[#D9C4BC] bg-gradient-to-b from-[#FFF9F6] to-[#F5EAE5] px-4 py-2 text-center shadow-[0_6px_14px_-8px_rgba(48,35,38,0.2),inset_0_1px_0_rgba(255,255,255,0.9)] dark:border-border dark:from-[#2A2124] dark:to-[#1F181B] dark:shadow-[0_6px_14px_-8px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.06)]">
        <div className="flex w-full items-center justify-between gap-3">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-[#DFC5B7] to-[#98766A] shadow-[inset_0_1px_1px_rgba(48,35,38,0.3)]"
          />
          <span className="font-serif text-[0.98rem] leading-snug font-medium text-foreground">
            {cert.title}
          </span>
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-[#DFC5B7] to-[#98766A] shadow-[inset_0_1px_1px_rgba(48,35,38,0.3)]"
          />
        </div>

        {(cert.issuer || cert.date) && (
          <p className="mt-0.5 font-mono text-[10px] tracking-[0.08em] text-text-secondary uppercase">
            {[cert.issuer, cert.date].filter(Boolean).join(" · ")}
          </p>
        )}

        {cert.note && (
          <p className="mt-1.5 inline-flex items-center rounded-full border border-accent/25 bg-accent/8 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.05em] text-accent-hover">
            {cert.note}
          </p>
        )}
      </figcaption>
    </motion.figure>
  );
}

export function CertificatesGallery({ certificates }: CertificatesGalleryProps) {
  const reducedMotion = useReducedMotion();

  const findByName = (match: (name: string) => boolean) =>
    certificates.find((c) => match(c.fileName.toLowerCase()));

  const gssoc = findByName((n) => n.includes("gssoc"));
  const smartly = findByName((n) => n.includes("smartly"));
  const lor = findByName((n) => n.includes("lor") || n.includes("recognition"));

  const hasTriptych = Boolean(gssoc && smartly && lor);
  const featuredIds = new Set(
    [gssoc?.id, smartly?.id, lor?.id].filter(Boolean) as string[]
  );
  const extraCertificates = hasTriptych
    ? certificates.filter((c) => !featuredIds.has(c.id))
    : certificates;

  return (
    <section
      id="achievements"
      aria-label="Certificates and achievements"
      className="relative border-t border-border/80 bg-background py-20 md:py-28"
    >
      {/* Subtle warm gallery lighting wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-surface/70 via-surface/20 to-transparent"
      />

      <div className="studio-container relative">
        <SectionHeader
          index="06"
          eyebrow="Certificates & Recognition"
          title="Certificates & Achievements"
          handNote="framed milestones"
          subtitle="A curated wall of certifications, recognitions, and milestones earned along the way."
          centerOnMobile
        />

        {hasTriptych && gssoc && smartly && lor ? (
          <>
            {/* Curated asymmetric gallery wall: 2 landscape frames stacked left, 1 portrait LOR right */}
            <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.89fr)_minmax(0,1.11fr)] lg:gap-12 xl:gap-14">
              {/* Left stack: GSSoC '26 & Smartly AI Track */}
              <div className="flex flex-col gap-9 lg:gap-10">
                <PhotoFrame
                  cert={gssoc}
                  aspectClass="aspect-[1755/1241]"
                  tilt={-0.65}
                  delay={0}
                  reducedMotion={reducedMotion}
                />
                <PhotoFrame
                  cert={smartly}
                  aspectClass="aspect-[1755/1241]"
                  tilt={0.55}
                  delay={0.12}
                  reducedMotion={reducedMotion}
                />
              </div>

              {/* Right tall portrait frame: Letter of Recognition */}
              <div className="flex flex-col items-center justify-center">
                <PhotoFrame
                  cert={lor}
                  aspectClass="aspect-[1241/1755]"
                  tilt={0.4}
                  delay={0.2}
                  reducedMotion={reducedMotion}
                />
              </div>
            </div>

            {/* Any extra certificates uploaded later appear in a matching framed row below */}
            {extraCertificates.length > 0 && (
              <div className="mx-auto mt-14 grid max-w-[1160px] grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
                {extraCertificates.map((cert, idx) => (
                  <PhotoFrame
                    key={cert.id}
                    cert={cert}
                    aspectClass="aspect-[4/3]"
                    tilt={idx % 2 === 0 ? -0.55 : 0.55}
                    delay={Math.min(idx * 0.08, 0.24)}
                    reducedMotion={reducedMotion}
                  />
                ))}
              </div>
            )}
          </>
        ) : extraCertificates.length === 0 ? (
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((slot) => (
              <div
                key={slot}
                className="flex flex-col items-center"
              >
                <div className="w-full rounded-[3px] bg-gradient-to-br from-[#4D393D] via-[#35262A] to-[#261B1E] p-[11px] shadow-[0_22px_40px_-14px_rgba(48,35,38,0.26)]">
                  <div className="border border-[#C9A89B]/45 bg-[#FFF9F6] p-4 shadow-[inset_0_2px_6px_rgba(48,35,38,0.16)]">
                    <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-[1px] border border-dashed border-border bg-surface-secondary/35 px-4 text-center">
                      <span className="font-hand text-2xl text-accent/80">
                        Frame {slot + 1}
                      </span>
                      <span className="mt-1.5 font-mono text-[10px] tracking-[0.08em] text-text-muted uppercase">
                        Upload to public/certificates
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {extraCertificates.map((cert, idx) => (
              <PhotoFrame
                key={cert.id}
                cert={cert}
                aspectClass="aspect-[4/3]"
                tilt={idx % 2 === 0 ? -0.6 : 0.6}
                delay={Math.min(idx * 0.08, 0.24)}
                reducedMotion={reducedMotion}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
