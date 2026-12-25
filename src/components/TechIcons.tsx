import React, { useId } from "react";
import type { CustomTechIconId } from "@/lib/techStack";

interface CustomTechIconProps {
  id: CustomTechIconId;
  className?: string;
}

/**
 * Clean vector SVG marks for technologies/concepts without a standard Devicon file.
 * Preserves authentic brand palettes (e.g. Google Antigravity multi-color arch).
 */
export function CustomTechIcon({ id, className }: CustomTechIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const agGradId = `ag-grad-${uid}`;
  const genaiGradId = `genai-grad-${uid}`;
  const agentGradId = `agent-grad-${uid}`;

  switch (id) {
    case "antigravity":
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
          <defs>
            <linearGradient id={agGradId} x1="8" y1="40" x2="40" y2="6" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3186FF" />
              <stop offset="35%" stopColor="#00B95C" />
              <stop offset="68%" stopColor="#FFE432" />
              <stop offset="100%" stopColor="#FC413D" />
            </linearGradient>
          </defs>
          <path
            d="M8.5 39.5C12.8 39.5 14.5 29.2 19.8 14.5C21.2 10.6 22.4 8.5 24 8.5C25.6 8.5 26.8 10.6 28.2 14.5C33.5 29.2 35.2 39.5 39.5 39.5C41.8 39.5 41.8 36.2 39.6 32.8C35.2 26 30.8 13.8 28.4 9.5C26.9 6.8 25.6 5.5 24 5.5C22.4 5.5 21.1 6.8 19.6 9.5C17.2 13.8 12.8 26 8.4 32.8C6.2 36.2 6.2 39.5 8.5 39.5Z"
            fill={`url(#${agGradId})`}
          />
          <circle cx="24" cy="30" r="4.2" fill="#3186FF" fillOpacity="0.85" />
        </svg>
      );

    case "rest-api":
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
          <path
            d="M15 16L7 24L15 32"
            stroke="#0284C7"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M33 16L41 24L33 32"
            stroke="#0284C7"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M27.5 12L20.5 36"
            stroke="#0EA5E9"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <circle cx="15" cy="16" r="2.2" fill="#0369A1" />
          <circle cx="33" cy="32" r="2.2" fill="#0369A1" />
        </svg>
      );

    case "generative-ai":
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
          <defs>
            <linearGradient id={genaiGradId} x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6366F1" />
              <stop offset="52%" stopColor="#A855F7" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
          </defs>
          <path
            d="M22 6C23.1 16.5 27.5 20.9 38 22C27.5 23.1 23.1 27.5 22 38C20.9 27.5 16.5 23.1 6 22C16.5 20.9 20.9 16.5 22 6Z"
            fill={`url(#${genaiGradId})`}
          />
          <path
            d="M36 29C36.5 32.8 38.2 34.5 42 35C38.2 35.5 36.5 37.2 36 41C35.5 37.2 33.8 35.5 30 35C33.8 34.5 35.5 32.8 36 29Z"
            fill="#8B5CF6"
          />
          <circle cx="35.5" cy="11.5" r="2.5" fill="#EC4899" />
        </svg>
      );

    case "agentic-ai":
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
          <defs>
            <linearGradient id={agentGradId} x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0EA5E9" />
              <stop offset="55%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
          </defs>
          <path
            d="M24 10V17M13.5 32.5L19.5 28M34.5 32.5L28.5 28M15 15L19.5 20M33 15L28.5 20"
            stroke={`url(#${agentGradId})`}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle cx="24" cy="24" r="6.5" fill={`url(#${agentGradId})`} />
          <circle cx="24" cy="24" r="2.6" fill="#FFFFFF" />
          <circle cx="24" cy="8" r="3.5" fill="#0EA5E9" />
          <circle cx="11.5" cy="34" r="3.5" fill="#2563EB" />
          <circle cx="36.5" cy="34" r="3.5" fill="#7C3AED" />
          <circle cx="13" cy="13.5" r="2.8" fill="#38BDF8" />
          <circle cx="35" cy="13.5" r="2.8" fill="#8B5CF6" />
        </svg>
      );

    case "aws":
      return (
        <svg viewBox="0 0 304 182" aria-hidden="true" className={className}>
          <path
            className="fill-[#252F3E] dark:fill-[#F6ECEA]"
            d="m86 66 2 9c0 3 1 5 3 8v2l-1 3-7 4-2 1-3-1-4-5-3-6c-8 9-18 14-29 14-9 0-16-3-20-8-5-4-8-11-8-19s3-15 9-20c6-6 14-8 25-8a79 79 0 0 1 22 3v-7c0-8-2-13-5-16-3-4-8-5-16-5l-11 1a80 80 0 0 0-14 5h-2c-1 0-2-1-2-3v-5l1-3c0-1 1-2 3-2l12-5 16-2c12 0 20 3 26 8 5 6 8 14 8 25v32zM46 82l10-2c4-1 7-4 10-7l3-6 1-9v-4a84 84 0 0 0-19-2c-6 0-11 1-15 4-3 2-4 6-4 11s1 8 3 11c3 2 6 4 11 4zm80 10-4-1-2-3-23-78-1-4 2-2h10l4 1 2 4 17 66 15-66 2-4 4-1h8l4 1 2 4 16 67 17-67 2-4 4-1h9c2 0 3 1 3 2v2l-1 2-24 78-2 4-4 1h-9l-4-1-1-4-16-65-15 64-2 4-4 1h-9zm129 3a66 66 0 0 1-27-6l-3-3-1-2v-5c0-2 1-3 2-3h2l3 1a54 54 0 0 0 23 5c6 0 11-2 14-4 4-2 5-5 5-9l-2-7-10-5-15-5c-7-2-13-6-16-10a24 24 0 0 1 5-34l10-5a44 44 0 0 1 20-2 110 110 0 0 1 12 3l4 2 3 2 1 4v4c0 3-1 4-2 4l-4-2c-6-2-12-3-19-3-6 0-11 0-14 2s-4 5-4 9c0 3 1 5 3 7s5 4 11 6l14 4c7 3 12 6 15 10s5 9 5 14l-3 12-7 8c-3 3-7 5-11 6l-14 2z"
          />
          <path
            fill="#FF9900"
            d="M274 144A220 220 0 0 1 4 124c-4-3-1-6 2-4a300 300 0 0 0 263 16c5-2 10 4 5 8z"
          />
          <path
            fill="#FF9900"
            d="M287 128c-4-5-28-3-38-1-4 0-4-3-1-5 19-13 50-9 53-5 4 5-1 36-18 51-3 2-6 1-5-2 5-10 13-33 9-38z"
          />
        </svg>
      );

    case "groq":
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
          <rect width="48" height="48" rx="12" fill="#F55036" />
          <path
            d="M24 12.5C17.65 12.5 12.5 17.65 12.5 24C12.5 30.35 17.65 35.5 24 35.5C30.35 35.5 35.5 30.35 35.5 24V22.5H24V27H30.7C29.55 29.4 27 31 24 31C20.13 31 17 27.87 17 24C17 20.13 20.13 17 24 17C26.1 17 28 17.92 29.28 19.38L32.65 16.2C30.52 13.92 27.43 12.5 24 12.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );
  }
}
