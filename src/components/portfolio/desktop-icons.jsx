"use client";

import { cn } from "cn";

import { FolderArt, PdfArt, TrashArt } from "./macos-art";
import { projects } from "./data";

function DesktopIcon({ label, children, onActivate, side = "left", x, y }) {
  return (
    <button
      type="button"
      data-anim="desktop-icon"
      onClick={onActivate}
      style={{ "--icon-x": `${x}%`, "--icon-y": `${y}%` }}
      className={cn(
        "group flex w-[104px] shrink-0 flex-col items-center gap-1 rounded-xl p-1 text-center outline-none transition-colors sm:w-[124px]",
        "hover:bg-black/[0.035] focus-visible:bg-white/70 focus-visible:ring-3 focus-visible:ring-mac-blue/35",
        "md:absolute md:top-[var(--icon-y)] md:w-[110px]",
        side === "left"
          ? "md:left-[var(--icon-x)]"
          : "md:right-[var(--icon-x)]",
      )}
    >
      <span className="flex h-14 items-center justify-center transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-active:scale-95">
        {children}
      </span>
      <span className="desktop-label max-w-full text-[12.5px] leading-[1.25] font-normal tracking-[-0.005em] text-mac-ink/90 sm:text-[13px] md:text-[13.5px]">
        {label}
      </span>
    </button>
  );
}

export function DesktopIcons({
  onOpenAbout,
  onOpenResume,
  onOpenProject,
  onTrash,
}) {
  const byId = Object.fromEntries(
    projects.map((project) => [project.id, project]),
  );

  return (
    <div className="relative mt-10 flex flex-wrap justify-center gap-x-1 gap-y-5 px-4 pb-2 sm:mt-14 sm:gap-x-3 md:static md:mt-0 md:block md:p-0">
      <DesktopIcon
        side="left"
        x={6}
        y={40.5}
        label="Resume.pdf"
        onActivate={onOpenResume}
      >
        <PdfArt className="h-[50px] w-auto drop-shadow-[0_6px_8px_rgba(30,45,70,0.08)]" />
      </DesktopIcon>

      <DesktopIcon
        side="left"
        x={15.2}
        y={55.5}
        label="About Me"
        onActivate={onOpenAbout}
      >
        <FolderArt className="h-[46px] w-auto" />
      </DesktopIcon>

      <DesktopIcon
        side="right"
        x={7}
        y={7.4}
        label="Project 02 (Simplingo)"
        onActivate={() => onOpenProject(byId.simplingo)}
      >
        <FolderArt className="h-[46px] w-auto" />
      </DesktopIcon>

      <DesktopIcon
        side="right"
        x={15.3}
        y={19.5}
        label="Project 01 (AbsolutMess)"
        onActivate={() => onOpenProject(byId.absolutmess)}
      >
        <FolderArt className="h-[46px] w-auto" />
      </DesktopIcon>

      <DesktopIcon
        side="right"
        x={7}
        y={37}
        label="Project 03 (Leafpress)"
        onActivate={() => onOpenProject(byId.leafpress)}
      >
        <FolderArt className="h-[46px] w-auto" />
      </DesktopIcon>

      <DesktopIcon
        side="right"
        x={23.5}
        y={62.5}
        label="Project 04 (Amazon)"
        onActivate={() => onOpenProject(byId.amazon)}
      >
        <FolderArt className="h-[46px] w-auto" />
      </DesktopIcon>

      <DesktopIcon
        side="right"
        x={1.5}
        y={56.5}
        label="Don’t Look"
        onActivate={onTrash}
      >
        <TrashArt className="h-[50px] w-auto opacity-90" />
      </DesktopIcon>
    </div>
  );
}
