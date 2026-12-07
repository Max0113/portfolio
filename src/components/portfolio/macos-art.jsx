"use client";

import Image from "next/image";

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

export function FolderArt({ className, alt = "Folder", ...props }) {
  return (
    <Image
      src="/assets/custom-folder-icon-192.png"
      width={96}
      height={96}
      alt={alt}
      className={className}
      {...props}
      draggable={false}
    />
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

export function TrashArt({ className, alt = "Trash", ...props }) {
  return (
    <Image
      src="/assets/trashempty@2x.png"
      width={96}
      height={96}
      alt={alt}
      className={className}
      {...props}
      draggable={false}
    />
  );
}


