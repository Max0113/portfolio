"use client";

import { useSyncExternalStore, useState } from "react";
import { toast } from "sonner";
import {
  BatteryFullIcon,
  CopyIcon,
  FileTextIcon,
  FolderIcon,
  MailIcon,
  SearchIcon,
  SlidersHorizontalIcon,
  Trash2Icon,
  UserRoundIcon,
  WifiIcon,
} from "lucide-react";

import { cn } from "cn";
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@/components/ui/menubar";
import { copyEmail } from "./actions";
import { AppleGlyph } from "./macos-art";
import { profile } from "./data";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "short",
  day: "numeric",
});

const timeFormatter = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
});

let clockNow = null;
let clockTimer = null;
const clockListeners = new Set();

function subscribeClock(listener) {
  clockListeners.add(listener);

  if (clockTimer === null) {
    clockNow = Date.now();
    clockTimer = window.setInterval(() => {
      clockNow = Date.now();
      clockListeners.forEach((notify) => notify());
    }, 1000);
  }

  return () => {
    clockListeners.delete(listener);
    if (clockListeners.size === 0) {
      window.clearInterval(clockTimer);
      clockTimer = null;
    }
  };
}

function getClockSnapshot() {
  return clockNow;
}

function getClockServerSnapshot() {
  return null;
}

function useClock() {
  return useSyncExternalStore(
    subscribeClock,
    getClockSnapshot,
    getClockServerSnapshot,
  );
}

const barButtonClass =
  "inline-flex h-[22px] items-center rounded-[5px] px-2 text-[13px] font-normal leading-none text-mac-ink transition-colors hover:bg-black/[0.055] focus-visible:ring-2 focus-visible:ring-mac-blue/40 focus-visible:outline-none";

const iconButtonClass =
  "inline-flex size-6 items-center justify-center rounded-[5px] text-mac-ink/90 transition-colors hover:bg-black/[0.055] focus-visible:ring-2 focus-visible:ring-mac-blue/40 focus-visible:outline-none";

export function MenuBar({ onOpen, onTrash }) {
  const now = useClock();
  const [wifi, setWifi] = useState(true);
  const [bluetooth, setBluetooth] = useState(true);
  const [focus, setFocus] = useState(false);

  return (
    <header
      data-anim="menubar"
      className="relative z-40 border-b border-black/[0.07] bg-white/75 backdrop-blur-xl"
    >
      <Menubar
        aria-label="Desktop menu bar"
        className="h-7 w-full gap-0.5 rounded-none border-0 bg-transparent px-1.5 py-0 shadow-none"
      >
        <MenubarMenu>
          <MenubarTrigger
            aria-label="Apple menu"
            className="rounded-[5px] px-2 py-[3px]"
          >
            <AppleGlyph className="size-[15px]" />
          </MenubarTrigger>
          <MenubarContent className="w-56">
            <MenubarGroup>
              <MenubarLabel className="text-[13px] font-semibold">
                {profile.name}’s Mac
              </MenubarLabel>
              <MenubarSeparator />
              <MenubarItem onClick={() => onOpen("about")}>
                <UserRoundIcon className="text-muted-foreground" />
                About This Mac
              </MenubarItem>
              <MenubarItem onClick={() => onOpen("projects")}>
                <FolderIcon className="text-muted-foreground" />
                Projects
                <MenubarShortcut>⌘P</MenubarShortcut>
              </MenubarItem>
              <MenubarItem onClick={() => onOpen("resume")}>
                <FileTextIcon className="text-muted-foreground" />
                Resume
                <MenubarShortcut>⌘R</MenubarShortcut>
              </MenubarItem>
              <MenubarItem onClick={() => onOpen("contact")}>
                <MailIcon className="text-muted-foreground" />
                Contact
                <MenubarShortcut>⌘K</MenubarShortcut>
              </MenubarItem>
            </MenubarGroup>
            <MenubarSeparator />
            <MenubarItem onClick={() => copyEmail()}>
              <CopyIcon className="text-muted-foreground" />
              Copy Email
              <MenubarShortcut>⌘C</MenubarShortcut>
            </MenubarItem>
            <MenubarItem variant="destructive" onClick={onTrash}>
              <Trash2Icon />
              Don’t Look
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>

        <MenubarMenu>
          <MenubarTrigger className="rounded-[5px] px-2 py-[3px] text-[13px] font-semibold">
            {profile.name}’s Portfolio
          </MenubarTrigger>
          <MenubarContent className="w-56">
            <MenubarItem onClick={() => onOpen("about")}>
              <UserRoundIcon className="text-muted-foreground" />
              About Me
            </MenubarItem>
            <MenubarItem onClick={() => onOpen("projects")}>
              <FolderIcon className="text-muted-foreground" />
              Projects
              <MenubarShortcut>⌘P</MenubarShortcut>
            </MenubarItem>
            <MenubarItem onClick={() => onOpen("resume")}>
              <FileTextIcon className="text-muted-foreground" />
              Resume
              <MenubarShortcut>⌘R</MenubarShortcut>
            </MenubarItem>
            <MenubarItem onClick={() => onOpen("contact")}>
              <MailIcon className="text-muted-foreground" />
              Contact
              <MenubarShortcut>⌘K</MenubarShortcut>
            </MenubarItem>
            <MenubarSeparator />
            <MenubarItem onClick={() => copyEmail()}>
              <CopyIcon className="text-muted-foreground" />
              Copy Email
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>

        <button
          type="button"
          className={cn(barButtonClass, "hidden sm:inline-flex")}
          onClick={() => onOpen("contact")}
        >
          Contact
        </button>
        <button
          type="button"
          className={cn(barButtonClass, "hidden sm:inline-flex")}
          onClick={() => onOpen("resume")}
        >
          Resume
        </button>

        <div className="ml-auto flex items-center gap-0.5">
          <button
            type="button"
            aria-label="Battery at 87%"
            className={iconButtonClass}
            onClick={() =>
              toast("Battery at 87%", {
                description: "Enough for one more redesign.",
              })
            }
          >
            <BatteryFullIcon className="size-[18px]" />
          </button>
          <button
            type="button"
            aria-label={wifi ? "Wi-Fi connected" : "Wi-Fi off"}
            className={iconButtonClass}
            onClick={() => {
              const next = !wifi;
              setWifi(next);
              toast(next ? "Wi‑Fi is on" : "Wi‑Fi is off", {
                description: next
                  ? "Connected to studio-guest. The password is on a sticky note."
                  : "The internet will be back after lunch.",
              });
            }}
          >
            <WifiIcon className={cn("size-[15px]", !wifi && "opacity-40")} />
          </button>
          <button
            type="button"
            aria-label="Open Spotlight"
            className={cn(iconButtonClass, "hidden sm:inline-flex")}
            onClick={() => onOpen("launchpad")}
          >
            <SearchIcon className="size-[15px]" />
          </button>
          <MenubarMenu>
            <MenubarTrigger
              aria-label="Control Center"
              className="rounded-[5px] px-1.5 py-[3px]"
            >
              <SlidersHorizontalIcon className="size-[15px]" />
            </MenubarTrigger>
            <MenubarContent align="end" className="w-56">
              <MenubarGroup>
                <MenubarLabel className="text-[13px] font-semibold">
                  Control Center
                </MenubarLabel>
                <MenubarSeparator />
                <MenubarCheckboxItem
                  checked={wifi}
                  onCheckedChange={(checked) => setWifi(checked)}
                >
                  Wi‑Fi
                </MenubarCheckboxItem>
                <MenubarCheckboxItem
                  checked={bluetooth}
                  onCheckedChange={(checked) => setBluetooth(checked)}
                >
                  Bluetooth
                </MenubarCheckboxItem>
                <MenubarCheckboxItem
                  checked={focus}
                  onCheckedChange={(checked) => setFocus(checked)}
                >
                  Do Not Disturb
                </MenubarCheckboxItem>
              </MenubarGroup>
              <MenubarSeparator />
              <MenubarItem onClick={() => onOpen("launchpad")}>
                <SearchIcon className="text-muted-foreground" />
                Open Launchpad
                <MenubarShortcut>⌘Space</MenubarShortcut>
              </MenubarItem>
            </MenubarContent>
          </MenubarMenu>

          <span
            className="ml-1 hidden text-[12.5px] font-normal whitespace-nowrap text-mac-ink/90 md:inline"
            suppressHydrationWarning
          >
            {now ? dateFormatter.format(now) : "\u00a0"}
          </span>
          <time
            dateTime={now ? new Date(now).toISOString() : undefined}
            className="ml-1 min-w-[52px] text-[12.5px] font-normal whitespace-nowrap tabular-nums text-mac-ink/90"
            suppressHydrationWarning
          >
            {now ? timeFormatter.format(now) : "\u00a0"}
          </time>
        </div>
      </Menubar>
    </header>
  );
}
