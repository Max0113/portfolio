"use client";

import { useEffect, useMemo, useState } from "react";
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
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Menubar,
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

function MenuBarClock() {
  const { language } = useLanguage();
  const [now, setNow] = useState(null);

  useEffect(() => {
    let timer = null;

    const schedule = () => {
      window.clearTimeout(timer);
      setNow(Date.now());

      const delay = 60_000 - (Date.now() % 60_000) + 25;
      timer = window.setTimeout(schedule, delay);
    };

    schedule();

    const handleVisibility = () => {
      if (!document.hidden) schedule();
    };

    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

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
    <>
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
    </>
  );
}

const barButtonClass =
  "inline-flex h-[22px] items-center rounded-[5px] px-2 text-[13px] font-normal leading-none text-mac-ink transition-colors hover:bg-black/[0.055] focus-visible:ring-2 focus-visible:ring-mac-blue/40 focus-visible:outline-none dark:hover:bg-white/10";

const iconButtonClass =
  "inline-flex size-6 items-center justify-center rounded-[5px] text-mac-ink/90 transition-colors hover:bg-black/[0.055] focus-visible:ring-2 focus-visible:ring-mac-blue/40 focus-visible:outline-none dark:hover:bg-white/10";

export function MenuBar({ onOpen, onTrash }) {
  const { t, content } = useLanguage();
  const { profile } = content;
  const [wifi, setWifi] = useState(true);
  const [bluetooth, setBluetooth] = useState(true);
  const [focus, setFocus] = useState(false);

  return (
    <header
      data-anim="menubar"
      className="relative z-40 border-b border-black/[0.07] bg-white/75 backdrop-blur-xl dark:border-white/10 dark:bg-[#14161c]/75"
    >
      <div
        role="toolbar"
        aria-label={t("menu.desktopLabel")}
        className="flex h-7 w-full items-center gap-0.5 px-1.5"
      >
        <Menubar
          aria-label={t("menu.appMenuLabel")}
          className="h-7 w-auto shrink-0 gap-0.5 rounded-none border-0 bg-transparent p-[3px] shadow-none"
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
      </Menubar>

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
            aria-label={wifi ? t("menu.wifiConnected") : t("menu.wifiOff")}
            className={iconButtonClass}
            onClick={() => {
              const next = !wifi;
              setWifi(next);
              toast(next ? t("menu.wifiOnToast") : t("menu.wifiOffToast"), {
                description: next
                  ? t("menu.wifiOnDescription")
                  : t("menu.wifiOffDescription"),
              });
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
          <DropdownMenu>
            <DropdownMenuTrigger
              type="button"
              aria-label={t("menu.controlCenter")}
              className="inline-flex items-center justify-center rounded-[5px] px-1.5 py-[3px] text-mac-ink/90 transition-colors hover:bg-black/[0.055] focus-visible:ring-2 focus-visible:ring-mac-blue/40 focus-visible:outline-none dark:hover:bg-white/10"
            >
              <SlidersHorizontalIcon className="size-[15px]" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuGroup>
                <DropdownMenuLabel className="text-[13px] font-semibold">
                  {t("menu.controlCenter")}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem
                  checked={wifi}
                  onCheckedChange={setWifi}
                >
                  {t("menu.wifi")}
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                  checked={bluetooth}
                  onCheckedChange={setBluetooth}
                >
                  {t("menu.bluetooth")}
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                  checked={focus}
                  onCheckedChange={setFocus}
                >
                  {t("menu.doNotDisturb")}
                </DropdownMenuCheckboxItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => onOpen("launchpad")}>
                <SearchIcon className="text-muted-foreground" />
                {t("menu.openLaunchpad")}
                <DropdownMenuShortcut>⌘Space</DropdownMenuShortcut>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <MenuBarClock />
        </div>
      </div>
    </header>
  );
}
