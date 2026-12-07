"use client";

import { useLanguage } from "./i18n";

export function Headline() {
  const { t } = useLanguage();

  return (
    <div
      data-anim="headline"
      className="pointer-events-none relative z-10 mt-10 px-6 text-center select-none md:absolute md:top-[45.5%] md:left-1/2 md:mt-0 md:w-full md:-translate-x-1/2 md:-translate-y-1/2"
    >
      <p className="-mb-[0.08em] overflow-hidden pb-[0.08em] text-[clamp(1.85rem,3vw,2.67rem)] leading-none font-normal tracking-[-0.03em] text-mac-ink">
        <span
          data-anim="headline-line"
          style={{ "--anim-index": 0 }}
          className="block"
        >
          {t("headline.welcome")}
        </span>
      </p>
      <p className="headline-serif -mb-[0.16em] mt-1 overflow-hidden pb-[0.16em] text-[clamp(3.75rem,6.47vw,5.8rem)] text-mac-ink">
        <span
          data-anim="headline-line"
          style={{ "--anim-index": 1 }}
          className="block"
        >
          {t("headline.portfolio")}
        </span>
      </p>
    </div>
  );
}
