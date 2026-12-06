import { cn } from "cn";

import { DockGlyph } from "./macos-art";

const tileStyles = {
  finder:
    "bg-[linear-gradient(160deg,#6cb5fb_0%,#2c8df3_58%,#0b63d8_100%)] text-white",
  launchpad: "bg-[linear-gradient(160deg,#f7f8fb,#e4e7ee)] text-[#565f6e]",
  safari:
    "bg-[linear-gradient(160deg,#7fc4ff_0%,#2e95f7_55%,#0a62d8_100%)] text-white",
  messages:
    "bg-[linear-gradient(160deg,#5aa9f8_0%,#2578e8_58%,#1357bb_100%)] text-white",
  mail: "bg-[linear-gradient(160deg,#56a9f9_0%,#1f78e0_56%,#0a55b7_100%)] text-white",
  maps: "bg-[linear-gradient(160deg,#dceaff,#b7d3fb)] text-[#2472c8]",
  photos: "bg-[linear-gradient(160deg,#ffffff,#f2f5fb)] text-[#ef6a93]",
  calendar: "bg-white text-[#e8483f]",
  reminders:
    "bg-[linear-gradient(160deg,#fff3a8,#ffe26a)] text-[#8a6500]",
  music: "bg-[linear-gradient(160deg,#b06a37,#6f3a13)] text-white",
  projects:
    "bg-[linear-gradient(160deg,#8ec3ff_0%,#5ba4fb_58%,#2f86ea_100%)] text-white",
  trash: "bg-[linear-gradient(160deg,#fafbfd,#e2e6ee)] text-[#6f7988]",
};

export function DockTile({ id, className }) {
  return (
    <span
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-[10px] ring-1 ring-black/[0.08] dark:ring-white/10",
        "shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_5px_10px_-5px_rgba(17,26,45,0.45)]",
        "dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_5px_10px_-5px_rgba(0,0,0,0.65)]",
        tileStyles[id],
        className,
      )}
    >
      <span
        data-dock-glyph
        className="relative flex size-[64%] items-center justify-center"
      >
        <DockGlyph name={id} className="size-full" />
      </span>
    </span>
  );
}
