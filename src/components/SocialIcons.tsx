import React from "react";

interface SocialIconProps {
  className?: string;
  /** Use light strokes/fills when rendered on a dark background. */
  inverted?: boolean;
}

/** Official full-color Google Gmail SVG logo */
export function GmailMark({ className }: SocialIconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        fill="#4285F4"
        d="M2.25 19.5h3.25V11.2L1 7.8v10.45c0 .69.56 1.25 1.25 1.25Z"
      />
      <path
        fill="#34A853"
        d="M18.5 19.5h3.25c.69 0 1.25-.56 1.25-1.25V7.8l-4.5 3.4v8.3Z"
      />
      <path
        fill="#FBBC04"
        d="M18.5 5.25v5.95L23 7.8V6.12c0-1.55-1.77-2.43-3.01-1.5l-1.49.63Z"
      />
      <path
        fill="#EA4335"
        d="M5.5 11.2V5.25L12 10.12l6.5-4.87v5.95L12 16.08 5.5 11.2Z"
      />
      <path
        fill="#C5221F"
        d="M1 6.12V7.8l4.5 3.4V5.25l-1.49-.63C2.77 3.69 1 4.57 1 6.12Z"
      />
    </svg>
  );
}

/** Official GitHub Octocat SVG mark */
export function GitHubMark({ className, inverted = false }: SocialIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={inverted ? "#FFF9F6" : undefined}
      aria-hidden="true"
      className={inverted ? className : `${className ?? ""} fill-[#181717] dark:fill-[#F6ECEA]`.trim()}
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.96 10.96 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .3.21.66.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

/** Official full-color LinkedIn SVG logo */
export function LinkedInMark({ className }: SocialIconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <rect width="24" height="24" rx="4" fill="#0A66C2" />
      <path
        fill="#FFFFFF"
        d="M7.12 19.3H4.1V9.58h3.02v9.72ZM5.61 8.26a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5Zm13.7 11.04h-3.01v-4.73c0-1.13-.02-2.58-1.57-2.58-1.57 0-1.81 1.23-1.81 2.5v4.81H9.9V9.58h2.89v1.33h.04c.4-.76 1.39-1.57 2.86-1.57 3.06 0 3.62 2.01 3.62 4.63v5.33Z"
      />
    </svg>
  );
}

/** Official full-color LeetCode SVG logo */
export function LeetCodeMark({ className, inverted = false }: SocialIconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      {/* Gray center bar */}
      <path
        fill="#B3B3B3"
        d="M11.57 12.6a1.37 1.37 0 1 0 0 2.74h8.7a1.37 1.37 0 1 0 0-2.74h-8.7Z"
      />
      {/* Amber/gold main body */}
      <path
        fill="#FFA116"
        d="M16.1 17.57l-2.6 2.6c-.97.98-2.53.98-3.5 0L5.7 15.86a2.52 2.52 0 0 1 0-3.54l4.3-4.3a2.47 2.47 0 0 1 3.5 0l2.6 2.6c.53.54 1.4.54 1.94 0 .53-.53.53-1.4 0-1.94L15.44 6.1a5.22 5.22 0 0 0-7.38 0l-4.3 4.3a5.26 5.26 0 0 0 0 7.42l4.3 4.31a5.22 5.22 0 0 0 7.38 0l2.6-2.6a1.37 1.37 0 0 0-1.94-1.96Z"
      />
      {/* Top dark/white accent slash */}
      <path
        fill={inverted ? "#FFF9F6" : undefined}
        className={inverted ? undefined : "fill-[#070706] dark:fill-[#F6ECEA]"}
        d="M13.48.4a1.37 1.37 0 0 0-1.94 0L7.11 4.83a1.37 1.37 0 0 0 1.94 1.94l4.43-4.43a1.37 1.37 0 0 0 0-1.94Z"
      />
    </svg>
  );
}

/** Official full-color Instagram SVG mark */
export function InstagramMark({ className }: SocialIconProps) {
  const gradientId = React.useId();
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <defs>
        <radialGradient id={gradientId} cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill={`url(#${gradientId})`} />
      <rect
        x="5"
        y="5"
        width="14"
        height="14"
        rx="4"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.8"
      />
      <circle
        cx="12"
        cy="12"
        r="3.2"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.8"
      />
      <circle cx="16.35" cy="7.65" r="1.05" fill="#FFFFFF" />
    </svg>
  );
}

/** Official X (formerly Twitter) SVG mark */
export function XMark({ className, inverted = false }: SocialIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={inverted ? "#FFF9F6" : undefined}
      aria-hidden="true"
      className={inverted ? className : `${className ?? ""} fill-[#181717] dark:fill-[#F6ECEA]`.trim()}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}
