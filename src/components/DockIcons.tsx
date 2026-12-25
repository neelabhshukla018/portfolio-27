"use client";

import React, { useId } from "react";
import { GmailMark } from "@/components/SocialIcons";

interface DockIconProps {
  className?: string;
}

/** Portfolio brand monogram mark matching src/app/icon.svg */
export function DockBrandMark({ className }: DockIconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <rect
        width="64"
        height="64"
        rx="16"
        className="fill-[#302326] dark:fill-[#F6ECEA]"
      />
      <rect
        x="4.5"
        y="4.5"
        width="55"
        height="55"
        rx="11.5"
        className="stroke-[#E8D5D3]/35 dark:stroke-[#302326]/20"
        strokeWidth="1.5"
      />
      <text
        x="50%"
        y="53%"
        dominantBaseline="middle"
        textAnchor="middle"
        className="fill-[#FFF9F6] font-serif dark:fill-[#211A1D]"
        fontSize="31"
        fontWeight="700"
        letterSpacing="-1"
      >
        N
      </text>
      <circle cx="46.5" cy="44" r="5" className="fill-[#B85C70] dark:fill-[#D67589]" />
    </svg>
  );
}

/** Rich full-color Home app icon — rose pitched roof, sunlit window, espresso door */
export function HomeDockMark({ className }: DockIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const roofGrad = `home-roof-${uid}`;
  const wallGrad = `home-wall-${uid}`;

  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={roofGrad} x1="4" y1="4" x2="28" y2="17" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D67589" />
          <stop offset="100%" stopColor="#963F55" />
        </linearGradient>
        <linearGradient id={wallGrad} x1="7" y1="12" x2="25" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFDFB" />
          <stop offset="100%" stopColor="#EADAD6" />
        </linearGradient>
      </defs>
      {/* Chimney */}
      <rect x="20.5" y="6.5" width="3.8" height="7" rx="1.1" fill="#7D3749" />
      {/* Main house body */}
      <path
        d="M6.5 14.5L16 7L25.5 14.5V25C25.5 26.66 24.16 28 22.5 28H9.5C7.84 28 6.5 26.66 6.5 25V14.5Z"
        fill={`url(#${wallGrad})`}
        stroke="#CBB1AD"
        strokeWidth="1"
      />
      {/* Pitched roof overhang */}
      <path
        d="M3.2 15.2L14.55 5.42C15.38 4.71 16.62 4.71 17.45 5.42L28.8 15.2C29.38 15.7 29.02 16.65 28.25 16.65H26.4L16 7.65L5.6 16.65H3.75C2.98 16.65 2.62 15.7 3.2 15.2Z"
        fill={`url(#${roofGrad})`}
      />
      {/* Arched doorway */}
      <path
        d="M12.75 28V21.5C12.75 19.7 14.2 18.25 16 18.25C17.8 18.25 19.25 19.7 19.25 21.5V28H12.75Z"
        fill="#302326"
      />
      {/* Golden doorknob */}
      <circle cx="17.5" cy="23.6" r="0.9" fill="#F5C065" />
      {/* Cozy attic window */}
      <circle cx="16" cy="13.5" r="2.1" fill="#FDE68A" stroke="#963F55" strokeWidth="1" />
    </svg>
  );
}

/** Rich full-color About portrait badge icon */
export function AboutDockMark({ className }: DockIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const bgGrad = `about-bg-${uid}`;
  const shirtGrad = `about-shirt-${uid}`;

  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={bgGrad} x1="4" y1="3" x2="28" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
        <linearGradient id={shirtGrad} x1="8" y1="19" x2="24" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E0E7FF" />
        </linearGradient>
      </defs>
      {/* Rounded app badge */}
      <rect x="3" y="3" width="26" height="26" rx="13" fill={`url(#${bgGrad})`} />
      {/* Inner soft ring */}
      <rect
        x="3.75"
        y="3.75"
        width="24.5"
        height="24.5"
        rx="12.25"
        stroke="#FFFFFF"
        strokeOpacity="0.28"
        strokeWidth="1"
      />
      {/* Head */}
      <circle cx="16" cy="12.2" r="4.6" fill="#FFFFFF" />
      {/* Shoulders clipped inside circle */}
      <path
        d="M8.4 24.4C9.5 20.5 12.4 18.6 16 18.6C19.6 18.6 22.5 20.5 23.6 24.4C21.6 26.6 18.9 27.9 16 27.9C13.1 27.9 10.4 26.6 8.4 24.4Z"
        fill={`url(#${shirtGrad})`}
      />
      {/* Subtle verified online dot */}
      <circle cx="24.2" cy="24.2" r="3.4" fill="#10B981" stroke="#FFF9F6" strokeWidth="1.6" />
    </svg>
  );
}

/** Rich full-color Academic mortarboard cap with golden tassel */
export function AcademicsDockMark({ className }: DockIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const topGrad = `edu-top-${uid}`;
  const bandGrad = `edu-band-${uid}`;
  const tasselGrad = `edu-tassel-${uid}`;

  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={topGrad} x1="3" y1="6" x2="29" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4A3A40" />
          <stop offset="100%" stopColor="#24191C" />
        </linearGradient>
        <linearGradient id={bandGrad} x1="9" y1="16" x2="23" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B2B30" />
          <stop offset="100%" stopColor="#1F1619" />
        </linearGradient>
        <linearGradient id={tasselGrad} x1="25" y1="13" x2="28" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FCD34D" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>
      {/* Cap skull crown */}
      <path
        d="M8.5 16.5V21.8C8.5 23.6 11.86 25.5 16 25.5C20.14 25.5 23.5 23.6 23.5 21.8V16.5L16 20.1L8.5 16.5Z"
        fill={`url(#${bandGrad})`}
      />
      {/* Rose academic band highlight */}
      <path
        d="M8.5 20.6C8.5 22.3 11.86 24.1 16 24.1C20.14 24.1 23.5 22.3 23.5 20.6V22C23.5 23.7 20.14 25.5 16 25.5C11.86 25.5 8.5 23.7 8.5 22V20.6Z"
        fill="#B85C70"
      />
      {/* Mortarboard flat diamond */}
      <path
        d="M2.6 13.1C2.1 12.85 2.1 12.15 2.6 11.9L15.15 5.9C15.69 5.64 16.31 5.64 16.85 5.9L29.4 11.9C29.9 12.15 29.9 12.85 29.4 13.1L16.85 19.1C16.31 19.36 15.69 19.36 15.15 19.1L2.6 13.1Z"
        fill={`url(#${topGrad})`}
      />
      {/* Specular sheen edge */}
      <path
        d="M16 6.2L27.9 12.1L16 12.5L4.1 12.1L16 6.2Z"
        fill="#FFFFFF"
        fillOpacity="0.1"
      />
      {/* Gold button & draping tassel */}
      <circle cx="16" cy="12.2" r="1.4" fill="#FBBF24" />
      <path
        d="M16 12.2C20.4 12.2 25.4 13 26.8 14.5V21.2"
        stroke="#F59E0B"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M25.2 21.5C25.2 20.6 26.8 20.6 26.8 20.6C26.8 20.6 28.4 20.6 28.4 21.5L28.8 25.2C28.8 25.7 28.4 26 27.9 26H25.7C25.2 26 24.8 25.7 24.8 25.2L25.2 21.5Z"
        fill={`url(#${tasselGrad})`}
      />
    </svg>
  );
}

/** Rich full-color isometric tech stack layers icon */
export function SkillsDockMark({ className }: DockIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const topGrad = `stack-top-${uid}`;
  const midGrad = `stack-mid-${uid}`;
  const botGrad = `stack-bot-${uid}`;

  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={topGrad} x1="4" y1="4" x2="28" y2="16" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id={midGrad} x1="4" y1="12" x2="28" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
        <linearGradient id={botGrad} x1="4" y1="18" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A78BFA" />
          <stop offset="100%" stopColor="#6D28D9" />
        </linearGradient>
      </defs>
      {/* Bottom violet layer */}
      <path
        d="M3.6 22.1C3.15 21.86 3.15 21.24 3.6 21L15.1 15.1C15.66 14.81 16.34 14.81 16.9 15.1L28.4 21C28.85 21.24 28.85 21.86 28.4 22.1L16.9 28C16.34 28.29 15.66 28.29 15.1 28L3.6 22.1Z"
        fill={`url(#${botGrad})`}
      />
      {/* Middle emerald layer */}
      <path
        d="M3.6 16.6C3.15 16.36 3.15 15.74 3.6 15.5L15.1 9.6C15.66 9.31 16.34 9.31 16.9 9.6L28.4 15.5C28.85 15.74 28.85 16.36 28.4 16.6L16.9 22.5C16.34 22.79 15.66 22.79 15.1 22.5L3.6 16.6Z"
        fill={`url(#${midGrad})`}
        stroke="#FFFFFF"
        strokeOpacity="0.35"
        strokeWidth="0.6"
      />
      {/* Top sky-blue layer */}
      <path
        d="M3.6 11.1C3.15 10.86 3.15 10.24 3.6 10L15.1 4.1C15.66 3.81 16.34 3.81 16.9 4.1L28.4 10C28.85 10.24 28.85 10.86 28.4 11.1L16.9 17C16.34 17.29 15.66 17.29 15.1 17L3.6 11.1Z"
        fill={`url(#${topGrad})`}
        stroke="#FFFFFF"
        strokeOpacity="0.45"
        strokeWidth="0.6"
      />
      {/* Crisp center gleam */}
      <path
        d="M16 5.2L25.6 10.2L16 12.1L6.4 10.2L16 5.2Z"
        fill="#FFFFFF"
        fillOpacity="0.22"
      />
    </svg>
  );
}

/** Rich full-color golden macOS-inspired project folder with peeking UI card */
export function ProjectsDockMark({ className }: DockIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const backGrad = `folder-back-${uid}`;
  const frontGrad = `folder-front-${uid}`;

  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={backGrad} x1="3" y1="5" x2="29" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id={frontGrad} x1="3" y1="11" x2="29" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FCD34D" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
      {/* Back folder tab */}
      <path
        d="M3 8.5C3 6.84 4.34 5.5 6 5.5H11.15C12 5.5 12.8 5.86 13.37 6.49L15.1 8.4H26C27.66 8.4 29 9.74 29 11.4V23C29 24.66 27.66 26 26 26H6C4.34 26 3 24.66 3 23V8.5Z"
        fill={`url(#${backGrad})`}
      />
      {/* Peeking white document sheet */}
      <rect x="6" y="10.2" width="20" height="7" rx="1.8" fill="#FFFDFB" />
      <rect x="8.8" y="12.2" width="6.5" height="1.4" rx="0.7" fill="#B85C70" fillOpacity="0.65" />
      <rect x="17" y="12.2" width="5.2" height="1.4" rx="0.7" fill="#3B82F6" fillOpacity="0.55" />
      {/* Front folder flap */}
      <path
        d="M2.5 14.5C2.5 12.84 3.84 11.5 5.5 11.5H26.5C28.16 11.5 29.5 12.84 29.5 14.5V23.8C29.5 25.57 28.07 27 26.3 27H5.7C3.93 27 2.5 25.57 2.5 23.8V14.5Z"
        fill={`url(#${frontGrad})`}
      />
      {/* Top glossy bevel */}
      <path
        d="M5.5 12.2H26.5C27.6 12.2 28.5 12.95 28.75 13.95H3.25C3.5 12.95 4.4 12.2 5.5 12.2Z"
        fill="#FFFFFF"
        fillOpacity="0.45"
      />
      {/* Subtle Kanban mini bars embossed on front */}
      <rect x="10.5" y="17.2" width="2.4" height="5.4" rx="1.1" fill="#92400E" fillOpacity="0.52" />
      <rect x="14.8" y="15.8" width="2.4" height="6.8" rx="1.1" fill="#92400E" fillOpacity="0.65" />
      <rect x="19.1" y="18.1" width="2.4" height="4.5" rx="1.1" fill="#92400E" fillOpacity="0.45" />
    </svg>
  );
}

/** Official full-color Google Gmail brand mark reused from SocialIcons */
export function ContactDockMark({ className }: DockIconProps) {
  return <GmailMark className={className} />;
}

/** Rich celestial crescent moon with golden four-point stars */
export function MoonDockMark({ className }: DockIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const moonGrad = `moon-grad-${uid}`;

  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={moonGrad} x1="6" y1="5" x2="25" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#818CF8" />
          <stop offset="55%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#4338CA" />
        </linearGradient>
      </defs>
      <path
        d="M25.6 19.6C24.2 20.15 22.65 20.45 21 20.45C14.7 20.45 9.6 15.35 9.6 9.05C9.6 7.5 9.91 6.02 10.47 4.67C6.45 6.45 3.65 10.48 3.65 15.17C3.65 21.52 8.8 26.67 15.15 26.67C19.86 26.67 23.91 23.84 25.6 19.6Z"
        fill={`url(#${moonGrad})`}
      />
      {/* Twinkling gold stars */}
      <path
        d="M22.5 5L23.3 7.4L25.7 8.2L23.3 9L22.5 11.4L21.7 9L19.3 8.2L21.7 7.4L22.5 5Z"
        fill="#FBBF24"
      />
      <path
        d="M26.8 11.7L27.3 13.1L28.7 13.6L27.3 14.1L26.8 15.5L26.3 14.1L24.9 13.6L26.3 13.1L26.8 11.7Z"
        fill="#FDE68A"
      />
    </svg>
  );
}

/** Rich radiant golden sun icon */
export function SunDockMark({ className }: DockIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const sunGrad = `sun-grad-${uid}`;

  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <defs>
        <radialGradient id={sunGrad} cx="42%" cy="38%" r="65%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="55%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#EA580C" />
        </radialGradient>
      </defs>
      {/* Rays */}
      <g stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round">
        <line x1="16" y1="3.5" x2="16" y2="6.3" />
        <line x1="16" y1="25.7" x2="16" y2="28.5" />
        <line x1="3.5" y1="16" x2="6.3" y2="16" />
        <line x1="25.7" y1="16" x2="28.5" y2="16" />
        <line x1="7.16" y1="7.16" x2="9.14" y2="9.14" />
        <line x1="22.86" y1="22.86" x2="24.84" y2="24.84" />
        <line x1="24.84" y1="7.16" x2="22.86" y2="9.14" />
        <line x1="9.14" y1="22.86" x2="7.16" y2="24.84" />
      </g>
      {/* Core disc */}
      <circle cx="16" cy="16" r="6.8" fill={`url(#${sunGrad})`} />
    </svg>
  );
}
