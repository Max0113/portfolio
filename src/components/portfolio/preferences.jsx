"use client";

import { useTheme } from "next-themes";
import {
  CheckIcon,
  MonitorIcon,
  MoonIcon,
  SunIcon,
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLanguage } from "./i18n";

const triggerButtonClass =
  "inline-flex size-6 items-center justify-center rounded-[5px] text-mac-ink/90 transition-colors hover:bg-black/[0.055] focus-visible:ring-2 focus-visible:ring-mac-blue/40 focus-visible:outline-none dark:hover:bg-white/10";

const triggerTextClass =
  "inline-flex h-[22px] min-w-[30px] items-center justify-center rounded-[5px] px-1.5 text-[12px] font-semibold tracking-[0.02em] text-mac-ink transition-colors hover:bg-black/[0.055] focus-visible:ring-2 focus-visible:ring-mac-blue/40 focus-visible:outline-none dark:hover:bg-white/10";

export function ThemeMenu() {
  const { theme, setTheme } = useTheme();
  const { t } = useLanguage();

  const options = [
    { value: "light", label: t("theme.light"), Icon: SunIcon },
    { value: "dark", label: t("theme.dark"), Icon: MoonIcon },
    { value: "system", label: t("theme.system"), Icon: MonitorIcon },
  ];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        type="button"
        aria-label={t("theme.label")}
        title={t("theme.label")}
        className={triggerButtonClass}
      >
        <SunIcon className="size-[15px] dark:hidden" />
        <MoonIcon className="hidden size-[15px] dark:block" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuGroup>
          <DropdownMenuLabel>{t("theme.label")}</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {options.map(({ value, label, Icon }) => (
            <DropdownMenuItem
              key={value}
              onClick={() => setTheme(value)}
            >
              <Icon className="text-muted-foreground" />
              {label}
              {theme === value ? (
                <CheckIcon className="ml-auto size-3.5" />
              ) : null}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function LanguageMenu() {
  const { language, setLanguage, t } = useLanguage();

  const options = [
    { value: "en", label: t("language.english") },
    { value: "fr", label: t("language.french") },
  ];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        type="button"
        aria-label={t("language.label")}
        title={t("language.label")}
        className={triggerTextClass}
      >
        {language === "fr" ? "FR" : "EN"}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuGroup>
          <DropdownMenuLabel>{t("language.label")}</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {options.map(({ value, label }) => (
            <DropdownMenuItem
              key={value}
              onClick={() => setLanguage(value)}
            >
              {label}
              {language === value ? (
                <CheckIcon className="ml-auto size-3.5" />
              ) : null}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
