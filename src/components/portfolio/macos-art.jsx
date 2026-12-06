"use client";

import { useId } from "react";

/* ---------------------------------- Apple ---------------------------------- */

export function AppleGlyph({ className, ...props }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      {...props}
    >
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
    </svg>
  );
}

/* --------------------------------- Folder ---------------------------------- */

export function FolderArt({ className, ...props }) {
  const rawId = useId();
  const id = rawId.replace(/[:]/g, "");

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 64 54"
      fill="none"
      className={className}
      {...props}
    >
      <defs>
        <linearGradient id={`${id}-front`} x1="32" y1="20" x2="32" y2="50">
          <stop offset="0" stopColor="#8fc2ff" />
          <stop offset="0.38" stopColor="#71adff" />
          <stop offset="1" stopColor="#6ba8fb" />
        </linearGradient>
        <linearGradient id={`${id}-back`} x1="32" y1="6" x2="32" y2="22">
          <stop offset="0" stopColor="#2f84e8" />
          <stop offset="1" stopColor="#4a9bf5" />
        </linearGradient>
      </defs>

      <path
        d="M4 14.5C4 9.8 7.8 6 12.5 6h13.9c2 0 3.9.8 5.2 2.2l2.8 3c.8.9 2 1.4 3.2 1.4H52c4.4 0 8 3.6 8 8v1.9H4v-8Z"
        fill={`url(#${id}-back)`}
      />
      <path
        d="M4 23.4h56c2.2 0 4 1.8 4 4V44c0 4.4-3.6 8-8 8H12c-4.4 0-8-3.6-8-8V27.4c0-2.2 1.8-4 4-4Z"
        fill={`url(#${id}-front)`}
      />
      <path
        d="M4 26.5c0-1.7 1.4-3.1 3.1-3.1h49.8c1.7 0 3.1 1.4 3.1 3.1v3.1H4v-3.1Z"
        fill="#a9ceff"
        fillOpacity="0.9"
      />
      <path
        d="M5.5 33h53"
        stroke="#ffffff"
        strokeOpacity="0.32"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M5 43.5h54v.7c0 3.7-3 6.8-6.8 6.8H11.8C8 51 5 47.9 5 44.2v-.7Z"
        fill="#4b90ed"
        fillOpacity="0.22"
      />
      <path
        d="M4 23.4h56c2.2 0 4 1.8 4 4V44c0 4.4-3.6 8-8 8H12c-4.4 0-8-3.6-8-8V27.4c0-2.2 1.8-4 4-4Z"
        stroke="#2b6fc9"
        strokeOpacity="0.14"
        strokeWidth="1"
      />
    </svg>
  );
}

/* ----------------------------------- PDF ----------------------------------- */

export function PdfArt({ className, ...props }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 44 56"
      fill="none"
      className={className}
      {...props}
    >
      <path
        d="M10 4.5h16.2L38 16.3V45a5.5 5.5 0 0 1-5.5 5.5H10A5.5 5.5 0 0 1 4.5 45V10A5.5 5.5 0 0 1 10 4.5Z"
        fill="#ffffff"
        stroke="#d5dae4"
        strokeWidth="1.5"
      />
      <path
        d="M26.2 4.5V13a3 3 0 0 0 3 3H38L26.2 4.5Z"
        fill="#eef1f6"
        stroke="#d5dae4"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M12.5 24.5h14M12.5 29.5h14M12.5 34.5h8.5"
        stroke="#c8d0df"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <rect x="11.5" y="39" width="23" height="10" rx="2.4" fill="#cc1f1f" />
      <text
        x="23"
        y="46.3"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="7.2"
        fontWeight="700"
        letterSpacing="0.4"
        fontFamily="var(--font-geist-sans), ui-sans-serif, sans-serif"
      >
        PDF
      </text>
    </svg>
  );
}

/* ---------------------------------- Trash ---------------------------------- */

export function TrashArt({ className, ...props }) {
  const rawId = useId();
  const id = rawId.replace(/[:]/g, "");

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 48 56"
      fill="none"
      className={className}
      {...props}
    >
      <defs>
        <clipPath id={`${id}-clip`}>
          <path d="M10.5 15.5h27l-3.2 33.1c-.25 2.6-2.4 4.6-5 4.6H18.7c-2.6 0-4.75-2-5-4.6L10.5 15.5Z" />
        </clipPath>
      </defs>
      <path
        d="M10.5 15.5h27l-3.2 33.1c-.25 2.6-2.4 4.6-5 4.6H18.7c-2.6 0-4.75-2-5-4.6L10.5 15.5Z"
        fill="#f7f9fd"
        stroke="#a8adb8"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 13.2c0-2.1 6.9-3.7 15.5-3.7s15.5 1.6 15.5 3.7-6.9 3.7-15.5 3.7S8.5 15.3 8.5 13.2Z"
        fill="#fbfcff"
        stroke="#a8adb8"
        strokeWidth="1.4"
      />
      <g clipPath={`url(#${id}-clip)`} stroke="#b6bbc6" strokeWidth="1.2">
        <path d="M17 18v31M24 18v31M31 18v31" />
        <path d="M12 24.5h25M12 33.5h25M12 42.5h25" />
        <path d="M12 51h25" strokeOpacity="0.6" />
      </g>
      <path
        d="M13 15.6h22"
        stroke="#c3c7d0"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M20.5 6.5h7"
        stroke="#a8adb8"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />
    </svg>
  );
}

/* -------------------------------- Dock glyphs ------------------------------- */

function GlyphFrame({ children, ...props }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {children}
    </svg>
  );
}

export function DockGlyph({ name, className }) {
  switch (name) {
    case "safari":
      return (
        <GlyphFrame className={className} stroke="currentColor">
          <circle cx="12" cy="12" r="8" strokeWidth="1.5" opacity="0.95" />
          <path
            d="m15.7 8.3-2.4 5.2-5.2 2.4 2.4-5.2 5.2-2.4Z"
            fill="currentColor"
          />
        </GlyphFrame>
      );
    case "launchpad":
      return (
        <GlyphFrame className={className} fill="currentColor">
          {[6.5, 12, 17.5].map((y) =>
            [6.5, 12, 17.5].map((x) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="1.65" />
            )),
          )}
        </GlyphFrame>
      );
    case "messages":
      return (
        <GlyphFrame
          className={className}
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path d="M4.8 7.2c0-1.3 1-2.3 2.3-2.3h9.8c1.3 0 2.3 1 2.3 2.3v5.5c0 1.3-1 2.3-2.3 2.3h-4.6L8 18.1v-3.1H7.1c-1.3 0-2.3-1-2.3-2.3V7.2Z" />
        </GlyphFrame>
      );
    case "maps":
      return (
        <GlyphFrame
          className={className}
          stroke="currentColor"
          strokeWidth="1.4"
        >
          <path
            d="M4.4 7.2 9.4 5l5.2 2.2L19.6 5v11.8l-5 2.2-5.2-2.2-5 2.2V7.2Z"
            fill="rgba(255,255,255,.4)"
          />
          <path d="M9.4 5v11.8M14.6 7.2V19" />
        </GlyphFrame>
      );
    case "mail":
      return (
        <GlyphFrame
          className={className}
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <rect x="4.4" y="6.3" width="15.2" height="11.4" rx="2.2" />
          <path d="m5.6 8 6.4 4.6L18.4 8" />
        </GlyphFrame>
      );
    case "photos":
      return (
        <GlyphFrame className={className} fill="none">
          <g>
            <ellipse cx="12" cy="7" rx="1.8" ry="4.5" fill="#f3b93c" opacity="0.95" />
            <ellipse
              cx="12"
              cy="7"
              rx="1.8"
              ry="4.5"
              transform="rotate(45 12 12)"
              fill="#f07b58"
              opacity="0.9"
            />
            <ellipse
              cx="12"
              cy="7"
              rx="1.8"
              ry="4.5"
              transform="rotate(90 12 12)"
              fill="#e25577"
              opacity="0.95"
            />
            <ellipse
              cx="12"
              cy="7"
              rx="1.8"
              ry="4.5"
              transform="rotate(135 12 12)"
              fill="#5a9bf0"
              opacity="0.9"
            />
          </g>
          <circle cx="12" cy="12" r="1.7" fill="#ffffff" />
        </GlyphFrame>
      );
    case "notes":
      return (
        <GlyphFrame
          className={className}
          stroke="currentColor"
          strokeWidth="1.4"
        >
          <rect x="6.8" y="3.9" width="11.8" height="14.6" rx="2" opacity="0.55" />
          <rect
            x="5.2"
            y="6.2"
            width="11.8"
            height="14.6"
            rx="2"
            fill="#ffffff"
          />
          <path d="M8.2 10.5h5.8M8.2 13.5h5.8M8.2 16.5h3.8" strokeWidth="1.2" />
        </GlyphFrame>
      );
    case "calendar":
      return (
        <GlyphFrame
          className={className}
          stroke="currentColor"
          strokeWidth="1.4"
        >
          <rect x="4.4" y="6.2" width="15.2" height="14" rx="2.6" fill="#ffffff" />
          <path
            d="M7 6.2h10a2.6 2.6 0 0 1 2.6 2.6v1.6H4.4V8.8A2.6 2.6 0 0 1 7 6.2Z"
            fill="#ee4a42"
            stroke="none"
          />
          <path d="M8.2 4.4v3.4M15.8 4.4v3.4" strokeWidth="1.3" />
          <path d="M8.5 14h2M13.5 14h2M8.5 17h2" strokeWidth="1.7" />
        </GlyphFrame>
      );
    case "reminders":
      return (
        <GlyphFrame
          className={className}
          stroke="currentColor"
          strokeWidth="1.4"
        >
          <rect x="5.2" y="4.5" width="13.6" height="15" rx="2.2" fill="#ffffff" />
          <path d="M5.2 8.4h13.6" />
          <circle cx="8.5" cy="11.5" r="0.8" fill="currentColor" stroke="none" />
          <path d="M11 11.5h4.5" strokeWidth="1.2" />
          <circle cx="8.5" cy="14.5" r="0.8" fill="currentColor" stroke="none" />
          <path d="M11 14.5h4.5" strokeWidth="1.2" />
          <circle cx="8.5" cy="17.5" r="0.8" fill="currentColor" stroke="none" />
          <path d="M11 17.5h2.5" strokeWidth="1.2" />
        </GlyphFrame>
      );
    case "music":
      return (
        <GlyphFrame className={className} stroke="currentColor" strokeWidth="1.6">
          <path d="M10.2 15.5V7.7l7.1-1.6v7.8" />
          <ellipse cx="8" cy="16" rx="2.3" ry="1.9" fill="currentColor" stroke="none" />
          <ellipse cx="15.1" cy="14.5" rx="2.3" ry="1.9" fill="currentColor" stroke="none" />
        </GlyphFrame>
      );
    case "projects":
      return (
        <GlyphFrame
          className={className}
          stroke="currentColor"
          strokeWidth="1.4"
        >
          <path d="M4.2 8.3c0-1.3 1-2.3 2.3-2.3h3.2c.6 0 1.2.2 1.6.7l1 1.2c.3.3.7.5 1.1.5h3.2c1.3 0 2.3 1 2.3 2.3v6.9c0 1.3-1 2.3-2.3 2.3H6.5c-1.3 0-2.3-1-2.3-2.3V8.3Z" />
        </GlyphFrame>
      );
    case "finder":
      return (
        <GlyphFrame
          className={className}
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <circle cx="12" cy="12" r="7.2" />
          <path d="M9.1 10.2v.8M14.9 10.2v.8" strokeWidth="1.7" />
          <path
            d="M9.1 13.6c.8 1.1 1.8 1.7 2.9 1.7s2.1-.6 2.9-1.7"
            strokeWidth="1.3"
          />
        </GlyphFrame>
      );
    case "trash":
      return (
        <GlyphFrame
          className={className}
          stroke="currentColor"
          strokeWidth="1.4"
        >
          <path d="M7 8.4h10l-.9 9.8c-.1 1-.9 1.8-1.9 1.8H9.8c-1 0-1.8-.8-1.9-1.8L7 8.4Z" />
          <path d="M5.4 8.4h13.2M9.3 6.2h5.4M9.5 11.3v5.8M12 11.3v5.8M14.5 11.3v5.8" strokeWidth="1.2" />
        </GlyphFrame>
      );
    default:
      return null;
  }
}
