"use client";

import { Fragment, useEffect, useRef } from "react";

import { cn } from "cn";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { DockTile } from "./dock-tile";
import { useLanguage } from "./i18n";

export function Dock({ onAppClick }) {
  const { content } = useLanguage();
  const dockRef = useRef(null);
  const appRefs = useRef([]);

  useEffect(() => {
    const dock = dockRef.current;
    if (!dock) return undefined;

    const query = window.matchMedia(
      "(pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let dockLeft = 0;
    let centers = [];
    let frame = 0;
    let latestEvent = null;
    let resetTimer = 0;

    const getButtons = () => appRefs.current.filter(Boolean);

    const measure = () => {
      const buttons = getButtons();
      dockLeft = dock.getBoundingClientRect().left;
      centers = buttons.map(
        (button) => button.offsetLeft + button.offsetWidth / 2,
      );
    };

    const clearReset = () => {
      window.clearTimeout(resetTimer);
      getButtons().forEach((button) => {
        button.style.removeProperty("transition");
      });
    };

    const applyMagnification = () => {
      frame = 0;
      if (!latestEvent || centers.length === 0) return;

      const pointerX = latestEvent.clientX - dockLeft;
      getButtons().forEach((button, index) => {
        const center = centers[index] ?? 0;
        const distance = Math.abs(pointerX - center);
        const influence = Math.max(0, 1 - distance / 132);
        const strength = influence * influence;
        const scale = 1 + strength * 0.52;

        button.style.transform = `translate3d(0, ${-strength * 16}px, 0) scale(${scale})`;
      });
    };

    const handleMove = (event) => {
      if (!query.matches) return;

      latestEvent = event;
      if (frame === 0) {
        frame = window.requestAnimationFrame(applyMagnification);
      }
    };

    const handleEnter = () => {
      clearReset();
      measure();
    };

    const handleLeave = () => {
      if (frame !== 0) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
      latestEvent = null;
      window.clearTimeout(resetTimer);

      const buttons = getButtons();
      buttons.forEach((button) => {
        button.style.transition =
          "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)";
        button.style.transform = "translate3d(0, 0, 0) scale(1)";
      });

      resetTimer = window.setTimeout(() => {
        buttons.forEach((button) => {
          button.style.removeProperty("transition");
          button.style.removeProperty("transform");
        });
      }, 240);
    };

    dock.addEventListener("pointerenter", handleEnter);
    dock.addEventListener("pointermove", handleMove);
    dock.addEventListener("pointerleave", handleLeave);
    window.addEventListener("resize", measure);

    return () => {
      dock.removeEventListener("pointerenter", handleEnter);
      dock.removeEventListener("pointermove", handleMove);
      dock.removeEventListener("pointerleave", handleLeave);
      window.removeEventListener("resize", measure);
      window.clearTimeout(resetTimer);
      if (frame !== 0) window.cancelAnimationFrame(frame);
      getButtons().forEach((button) => {
        button.style.removeProperty("transition");
        button.style.removeProperty("transform");
      });
    };
  }, []);

  const handleClick = (app, index) => {
    const button = appRefs.current[index];
    const glyph = button?.querySelector("[data-dock-glyph]");

    if (
      glyph &&
      typeof glyph.animate === "function" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      glyph.animate(
        [
          { transform: "translateY(0) scale(1)" },
          {
            transform: "translateY(-5px) scale(1.1)",
            offset: 0.5,
          },
          { transform: "translateY(0) scale(1)" },
        ],
        {
          duration: 280,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        },
      );
    }

    onAppClick(app.id);
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-2 pb-2.5 md:pb-5">
      <div data-anim="dock" className="pointer-events-auto">
        <div
          ref={dockRef}
          className="dock-surface relative flex items-end gap-[3px] rounded-[18px] border border-white/70 bg-mac-dock/85 px-1.5 py-1.5 backdrop-blur-xl sm:gap-[5px] md:gap-2 md:rounded-[22px] md:px-2.5 md:py-2 dark:border-white/10"
        >
          {content.apps.map((app, index) => (
            <Fragment key={app.id}>
              {app.divider ? (
                <span
                  aria-hidden="true"
                  className="mx-0.5 mb-1.5 h-7 w-px shrink-0 self-end bg-black/[0.12] dark:bg-white/15"
                />
              ) : null}
              <Tooltip>
                <TooltipTrigger
                  type="button"
                  aria-label={app.label}
                  data-anim="dock-app"
                  style={{ "--anim-index": index }}
                  onClick={() => handleClick(app, index)}
                  ref={(node) => {
                    appRefs.current[index] = node;
                  }}
                  className={cn(
                    "group relative flex origin-bottom items-center justify-center rounded-[11px] outline-none will-change-transform",
                    "focus-visible:ring-3 focus-visible:ring-mac-blue/40",
                    !app.mobile && "hidden sm:flex",
                  )}
                >
                  <DockTile id={app.id} className="size-8 sm:size-9 md:size-10" />
                </TooltipTrigger>
                <TooltipContent side="top" sideOffset={12}>
                  {app.label}
                </TooltipContent>
              </Tooltip>
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
