"use client";

import { useMemo, useSyncExternalStore, useState } from "react";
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
import { useLanguage } from "./i18n";
import { AppleGlyph } from "./macos-art";
import { LanguageMenu, ThemeMenu } from "./preferences";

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
  "inline-flex h-[22px] items-center rounded-[5px] px-2 text-[13px] font-normal leading-none text-mac-ink transition-colors hover:bg-black/[0.055] focus-visible:ring-2 focus-visible:ring-mac-blue/40 focus-visible:outline-none dark:hover:bg-white/10";

const iconButtonClass =
  "inline-flex size-6 items-center justify-center rounded-[5px] text-mac-ink/90 transition-colors hover:bg-black/[0.055] focus-visible:ring-2 focus-visible:ring-mac-blue/40 focus-visible:outline-none dark:hover:bg-white/10";

export function MenuBar({ onOpen, onTrash }) {
  const now = useClock();
  const { language, t, content } = useLanguage();
  const { profile } = content;
  const [wifi, setWifi] = useState(true);
  const [bluetooth, setBluetooth] = useState(true);
  const [focus, setFocus] = useState(false);

  const formatters = useMemo(() => {
    const locale = language === "fr" ? "fr-FR" : "en-US";

    return {
      date: new Intl.DateTimeFormat(locale, {
        weekday: "long",
        month: "short",
        day: "numeric",
      }),
      time: new Intl.DateTimeFormat(locale, {
        hour: "numeric",
        minute: "2-digit",
      }),
    };
  }, [language]);

  return (
    <header
      data-anim="menubar"
      className="relative z-40 border-b border-black/[0.07] bg-white/75 backdrop-blur-xl dark:border-white/10 dark:bg-[#14161c]/75"
    >
      <Menubar
        aria-label={t("menu.desktopLabel")}
        className="h-7 w-full gap-0.5 rounded-none border-0 bg-transparent px-1.5 py-0 shadow-none"
      >
        <MenubarMenu>
          <MenubarTrigger
            aria-label={t("menu.appleLabel")}
            className="rounded-[5px] px-2 py-[3px]"
          >
            <AppleGlyph className="size-[15px]" />
          </MenubarTrigger>
          <MenubarContent className="w-56">
            <MenubarGroup>
              <MenubarLabel className="text-[13px] font-semibold">
                {t("menu.macName", { name: profile.name })}
              </MenubarLabel>
              <MenubarSeparator />
              <MenubarItem onClick={() => onOpen("about")}>
                <UserRoundIcon className="text-muted-foreground" />
                {t("menu.aboutThisMac")}
              </MenubarItem>
              <MenubarItem onClick={() => onOpen("projects")}>
                <FolderIcon className="text-muted-foreground" />
                {t("menu.projects")}
                <MenubarShortcut>⌘P</MenubarShortcut>
              </MenubarItem>
              <MenubarItem onClick={() => onOpen("resume")}>
                <FileTextIcon className="text-muted-foreground" />
                {t("menu.resume")}
                <MenubarShortcut>⌘R</MenubarShortcut>
              </MenubarItem>
              <MenubarItem onClick={() => onOpen("contact")}>
                <MailIcon className="text-muted-foreground" />
                {t("menu.contact")}
                <MenubarShortcut>⌘K</MenubarShortcut>
              </MenubarItem>
            </MenubarGroup>
            <MenubarSeparator />
            <MenubarItem onClick={() => copyEmail(t)}>
              <CopyIcon className="text-muted-foreground" />
              {t("menu.copyEmail")}
              <MenubarShortcut>⌘C</MenubarShortcut>
            </MenubarItem>
            <MenubarItem variant="destructive" onClick={onTrash}>
              <Trash2Icon />
              {t("menu.dontLook")}
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>

        <MenubarMenu>
          <MenubarTrigger className="rounded-[5px] px-2 py-[3px] text-[13px] font-semibold">
            {t("menu.portfolioName", { name: profile.name })}
          </MenubarTrigger>
          <MenubarContent className="w-56">
            <MenubarItem onClick={() => onOpen("about")}>
              <UserRoundIcon className="text-muted-foreground" />
              {t("menu.aboutMe")}
            </MenubarItem>
            <MenubarItem onClick={() => onOpen("projects")}>
              <FolderIcon className="text-muted-foreground" />
              {t("menu.projects")}
              <MenubarShortcut>⌘P</MenubarShortcut>
            </MenubarItem>
            <MenubarItem onClick={() => onOpen("resume")}>
              <FileTextIcon className="text-muted-foreground" />
              {t("menu.resume")}
              <MenubarShortcut>⌘R</MenubarShortcut>
            </MenubarItem>
            <MenubarItem onClick={() => onOpen("contact")}>
              <MailIcon className="text-muted-foreground" />
              {t("menu.contact")}
              <MenubarShortcut>⌘K</MenubarShortcut>
            </MenubarItem>
            <MenubarSeparator />
            <MenubarItem onClick={() => copyEmail(t)}>
              <CopyIcon className="text-muted-foreground" />
              {t("menu.copyEmail")}
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>

        <button
          type="button"
          className={cn(barButtonClass, "hidden sm:inline-flex")}
          onClick={() => onOpen("contact")}
        >
          {t("menu.contact")}
        </button>
        <button
          type="button"
          className={cn(barButtonClass, "hidden sm:inline-flex")}
          onClick={() => onOpen("resume")}
        >
          {t("menu.resume")}
        </button>

        <div className="ml-auto flex items-center gap-0.5">
          <ThemeMenu />
          <LanguageMenu />

          <button
            type="button"
            aria-label={t("menu.batteryLabel")}
            className={iconButtonClass}
            onClick={() =>
              toast(t("menu.batteryToast"), {
                description: t("menu.batteryDescription"),
              })
            }
          >
            <BatteryFullIcon className="size-[18px]" />
          </button>
          <button
            type="button"
            aria-label={
              wifi ? t("menu.wifiConnected") : t("menu.wifiOff")
            }
            className={iconButtonClass}
            onClick={() => {
              const next = !wifi;
              setWifi(next);
              toast(
                next ? t("menu.wifiOnToast") : t("menu.wifiOffToast"),
                {
                  description: next
                    ? t("menu.wifiOnDescription")
                    : t("menu.wifiOffDescription"),
                },
              );
            }}
          >
            <WifiIcon className={cn("size-[15px]", !wifi && "opacity-40")} />
          </button>
          <button
            type="button"
            aria-label={t("menu.spotlight")}
            className={cn(iconButtonClass, "hidden sm:inline-flex")}
            onClick={() => onOpen("launchpad")}
          >
            <SearchIcon className="size-[15px]" />
          </button>
          <MenubarMenu>
            <MenubarTrigger
              aria-label={t("menu.controlCenter")}
              className="rounded-[5px] px-1.5 py-[3px]"
            >
              <SlidersHorizontalIcon className="size-[15px]" />
            </MenubarTrigger>
            <MenubarContent align="end" className="w-56">
              <MenubarGroup>
                <MenubarLabel className="text-[13px] font-semibold">
                  {t("menu.controlCenter")}
                </MenubarLabel>
                <MenubarSeparator />
                <MenubarCheckboxItem
                  checked={wifi}
                  onCheckedChange={(checked) => setWifi(checked)}
                >
                  {t("menu.wifi")}
                </MenubarCheckboxItem>
                <MenubarCheckboxItem
                  checked={bluetooth}
                  onCheckedChange={(checked) => setBluetooth(checked)}
                >
                  {t("menu.bluetooth")}
                </MenubarCheckboxItem>
                <MenubarCheckboxItem
                  checked={focus}
                  onCheckedChange={(checked) => setFocus(checked)}
                >
                  {t("menu.doNotDisturb")}
                </MenubarCheckboxItem>
              </MenubarGroup>
              <MenubarSeparator />
              <MenubarItem onClick={() => onOpen("launchpad")}>
                <SearchIcon className="text-muted-foreground" />
                {t("menu.openLaunchpad")}
                <MenubarShortcut>⌘Space</MenubarShortcut>
              </MenubarItem>
            </MenubarContent>
          </MenubarMenu>

          <span
            className="ml-1 hidden text-[12.5px] font-normal whitespace-nowrap text-mac-ink/90 md:inline"
            suppressHydrationWarning
          >
            {now ? formatters.date.format(now) : "\u00a0"}
          </span>
          <time
            dateTime={now ? new Date(now).toISOString() : undefined}
            className="ml-1 min-w-[52px] text-[12.5px] font-normal whitespace-nowrap tabular-nums text-mac-ink/90"
            suppressHydrationWarning
          >
            {now ? formatters.time.format(now) : "\u00a0"}
          </time>
        </div>
      </Menubar>
    </header>
  );
}
