"use client";

import { Fragment, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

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

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const dock = dockRef.current;
          const buttons = appRefs.current.filter(Boolean);
          if (!dock || buttons.length === 0) return undefined;

          const setters = buttons.map((button) => ({
            button,
            scaleX: gsap.quickTo(button, "scaleX", {
              duration: 0.28,
              ease: "power2.out",
            }),
            scaleY: gsap.quickTo(button, "scaleY", {
              duration: 0.28,
              ease: "power2.out",
            }),
            y: gsap.quickTo(button, "y", {
              duration: 0.28,
              ease: "power2.out",
            }),
          }));

          const handleMove = (event) => {
            const dockRect = dock.getBoundingClientRect();
            const pointerX = event.clientX - dockRect.left;

            setters.forEach(({ button, scaleX, scaleY, y }) => {
              const center = button.offsetLeft + button.offsetWidth / 2;
              const distance = Math.abs(pointerX - center);
              const influence = Math.max(0, 1 - distance / 132);
              const strength = influence * influence;

              scaleX(1 + strength * 0.52);
              scaleY(1 + strength * 0.52);
              y(-strength * 16);
            });
          };

          const handleLeave = () => {
            setters.forEach(({ scaleX, scaleY, y }) => {
              scaleX(1);
              scaleY(1);
              y(0);
            });
          };

          dock.addEventListener("pointermove", handleMove);
          dock.addEventListener("pointerleave", handleLeave);

          return () => {
            dock.removeEventListener("pointermove", handleMove);
            dock.removeEventListener("pointerleave", handleLeave);
            gsap.set(buttons, { scale: 1, y: 0 });
          };
        },
      );

      return () => media.revert();
    },
    { scope: dockRef },
  );

  const handleClick = (app, index) => {
    const button = appRefs.current[index];
    const glyph = button?.querySelector("[data-dock-glyph]");

    if (glyph) {
      gsap.fromTo(
        glyph,
        { y: 0, scale: 1 },
        {
          y: -5,
          scale: 1.1,
          duration: 0.14,
          yoyo: true,
          repeat: 1,
          ease: "power2.out",
          clearProps: "transform",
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
                  onClick={() => handleClick(app, index)}
                  ref={(node) => {
                    appRefs.current[index] = node;
                  }}
                  className={cn(
                    "group relative flex origin-bottom items-center justify-center rounded-[11px] outline-none",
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
