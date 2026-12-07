import Image from "next/image";

import { cn } from "cn";

const iconSrc = {
  launchpad: "/assets/App Icon 1.png",
  mail: "/assets/App Icon 4.png",
  reminders: "/assets/App Icon 8.png",
  music: "/assets/App Icon 14.png",
  projects: "/assets/custom-folder-icon-192.png",
  trash: "/assets/trashempty@2x.png",
};

export function DockTile({ id, className }) {
  const src = iconSrc[id];

  return (
    <span
      className={cn(
        "relative flex items-center justify-center overflow-visible",
        className,
      )}
    >
      <span data-dock-glyph className="relative block size-full">
        {src ? (
          <Image
            src={src}
            alt=""
            fill
            sizes="45px"
            className="object-contain drop-shadow-[0_4px_8px_rgba(20,30,50,0.18)]"
            draggable={false}
          />
        ) : null}
      </span>
    </span>
  );
}
