"use client";

import React from "react";

interface FountainPenSvgProps {
  className?: string;
  isWriting?: boolean;
}

/**
 * Tilted 3D-styled technical fountain pen crafted in crisp vector geometry.
 * The physical nib writing tip is anchored at exact SVG coordinates (12, 132)
 * inside viewBox="0 0 144 144" so PenAnimator aligns it pixel-perfectly to any stroke path.
 */
export function FountainPenSvg({ className, isWriting = false }: FountainPenSvgProps) {
  return (
    <svg
      viewBox="0 0 144 144"
      fill="none"
      className={className}
      aria-hidden="true"
      style={{ overflow: "visible" }}
    >
      <defs>
        {/* Cylindrical charcoal barrel lighting */}
        <linearGradient id="pen-barrel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#191A18" />
          <stop offset="32%" stopColor="#3B3D39" />
          <stop offset="52%" stopColor="#2A2B28" />
          <stop offset="85%" stopColor="#1A1B19" />
          <stop offset="100%" stopColor="#121311" />
        </linearGradient>

        {/* Warm brushed brass / champagne collar */}
        <linearGradient id="pen-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8E867B" />
          <stop offset="35%" stopColor="#DED8CE" />
          <stop offset="60%" stopColor="#B8B0A3" />
          <stop offset="100%" stopColor="#6C665E" />
        </linearGradient>

        {/* Burnt-orange sculpted nib */}
        <linearGradient id="pen-nib" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E68B59" />
          <stop offset="48%" stopColor="#D97745" />
          <stop offset="100%" stopColor="#A94E25" />
        </linearGradient>

        {/* Specular highlight ridge */}
        <linearGradient id="pen-shine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(255,255,255,0)" />
          <stop offset="45%" stopColor="rgba(255,255,255,0.28)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
      </defs>

      {/* Soft paper-plane cast shadow (closer & sharper when nib touches paper) */}
      <g
        style={{
          transform: isWriting ? "translate(2px, 5px)" : "translate(10px, 14px)",
          opacity: isWriting ? 0.16 : 0.11,
          transition: "transform 280ms ease, opacity 280ms ease",
        }}
      >
        <path
          d="M 12 132 L 32 104 L 118 18 C 122 14, 128 15, 130 19 C 133 23, 131 29, 127 33 L 41 119 L 12 132 Z"
          fill="#252525"
        />
      </g>

      {/* Exact diagonal geometry crafted directly in screen space for clean shading */}
      {/* 1. Sculpted burnt-orange fountain nib */}
      <path
        d="M 12 132 L 24 103 C 26 98, 30 96, 35 98 L 46 109 C 48 114, 46 118, 41 120 L 12 132 Z"
        fill="url(#pen-nib)"
        stroke="#7D3B1D"
        strokeWidth="0.7"
      />
      {/* Nib shoulder engraving */}
      <path
        d="M 27 101 C 32 103, 39 110, 42 116"
        stroke="#F6D1B8"
        strokeWidth="0.8"
        strokeOpacity="0.65"
        fill="none"
      />
      {/* Nib ink slit from tip to breather hole */}
      <line
        x1="12.6"
        y1="131.4"
        x2="29"
        y2="115"
        stroke="#251C16"
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      {/* Breather hole */}
      <circle cx="30.5" cy="113.5" r="2.1" fill="#20211F" />
      <circle cx="30.5" cy="113.5" r="2.1" stroke="#F4D3BE" strokeWidth="0.5" />

      {/* 2. Brushed metal collar above nib */}
      <path
        d="M 33 95 L 49 111 L 54 106 L 38 90 Z"
        fill="url(#pen-metal)"
        stroke="#5E5850"
        strokeWidth="0.5"
      />

      {/* 3. Ergonomic charcoal grip section */}
      <path
        d="M 38 90 L 54 106 L 68 92 L 52 76 Z"
        fill="url(#pen-barrel)"
      />
      {/* Fine knurled rings on grip */}
      <line x1="44" y1="84" x2="60" y2="100" stroke="#4D4F4B" strokeWidth="0.8" />
      <line x1="47.5" y1="80.5" x2="63.5" y2="96.5" stroke="#4D4F4B" strokeWidth="0.8" />

      {/* 4. Accent ring (burnt orange micro-band separating grip & barrel) */}
      <path
        d="M 52 76 L 68 92 L 71 89 L 55 73 Z"
        fill="#D97745"
      />

      {/* 5. Center brushed metallic band */}
      <path
        d="M 55 73 L 71 89 L 76 84 L 60 68 Z"
        fill="url(#pen-metal)"
        stroke="#5E5850"
        strokeWidth="0.4"
      />

      {/* 6. Main faceted charcoal barrel */}
      <path
        d="M 60 68 L 76 84 L 122 38 C 127 33, 128 24, 123 19 C 118 14, 109 15, 104 20 L 60 68 Z"
        fill="url(#pen-barrel)"
        stroke="#151614"
        strokeWidth="0.6"
      />

      {/* 7. Continuous barrel specular highlight stripe */}
      <path
        d="M 64 69 L 107 26 C 110 23, 114 22, 117 24 L 69 73 Z"
        fill="url(#pen-shine)"
      />

      {/* 8. Minimalist metallic pocket clip running along barrel */}
      <path
        d="M 109 21 L 78 52 C 76 54, 77 57, 79 56 L 114 25 Z"
        fill="url(#pen-metal)"
        stroke="#4F4B45"
        strokeWidth="0.45"
      />

      {/* 9. Tiny metallic finial cap accent */}
      <path
        d="M 111 16 L 126 31 C 129 27, 129 21, 125 17 C 121 13, 115 13, 111 16 Z"
        fill="url(#pen-metal)"
        stroke="#5E5850"
        strokeWidth="0.5"
      />

      {/* Glowing tiny ink contact dot only when actively writing */}
      {isWriting && (
        <circle cx="12" cy="132" r="2.2" fill="#D97745" opacity="0.9" />
      )}
    </svg>
  );
}
