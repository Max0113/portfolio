"use client";

import { useCallback, useEffect, useRef } from "react";

import { cn } from "cn";

import { useLanguage } from "./i18n";
import { FolderArt, PdfArt, TrashArt } from "./macos-art";

const STORAGE_KEY = "younes-portfolio:desktop-icon-positions:v1";
const DESKTOP_QUERY = "(min-width: 768px)";
const DRAG_THRESHOLD = 5;
const SCREEN_GAP = 8;
const DOCK_GAP = 10;

function readStoredPositions() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};

    const parsed = JSON.parse(raw);
    const source =
      parsed && typeof parsed.positions === "object" && parsed.positions
        ? parsed.positions
        : parsed;

    if (!source || typeof source !== "object") return {};

    return Object.fromEntries(
      Object.entries(source).flatMap(([id, value]) => {
        if (!value || typeof value !== "object") return [];
        const x = Number(value.x);
        const y = Number(value.y);
        if (!Number.isFinite(x) || !Number.isFinite(y)) return [];
        return [[id, { x, y }]];
      }),
    );
  } catch {
    return {};
  }
}

function DesktopIcon({
  id,
  label,
  index = 0,
  children,
  onActivate,
  onClick,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  side = "left",
  x,
  y,
}) {
  return (
    <button
      type="button"
      data-anim="desktop-icon"
      data-icon-id={id}
      data-icon-side={side}
      data-icon-x={x}
      data-icon-y={y}
      draggable={false}
      onClick={(event) => onClick(event, id, onActivate)}
      onPointerDown={(event) => onPointerDown(event, id, onActivate)}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
      onDragStart={(event) => event.preventDefault()}
      style={{
        "--icon-x": `${x}%`,
        "--icon-y": `${y}%`,
        "--anim-index": index,
      }}
      className={cn(
        "group flex w-[104px] shrink-0 flex-col items-center gap-1 rounded-xl p-1 text-center outline-none transition-colors select-none sm:w-[124px]",
        "hover:bg-black/[0.035] focus-visible:bg-white/70 focus-visible:ring-3 focus-visible:ring-mac-blue/35",
        "dark:hover:bg-white/[0.07] dark:focus-visible:bg-white/10",
        "md:pointer-events-auto md:absolute md:top-[var(--icon-y)] md:w-[110px] md:cursor-grab md:touch-none",
        "data-[dragging=true]:z-30 data-[dragging=true]:cursor-grabbing data-[dragging=true]:bg-white/60 data-[dragging=true]:shadow-[0_10px_24px_rgba(20,30,50,0.14)]",
        "dark:data-[dragging=true]:bg-[#232733]/85 dark:data-[dragging=true]:shadow-[0_12px_28px_rgba(0,0,0,0.5)]",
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
  const layerRef = useRef(null);
  const layoutRef = useRef(null);
  const dragRef = useRef(null);
  const suppressClickRef = useRef(null);
  const { t, content } = useLanguage();

  const byId = Object.fromEntries(
    content.projects.map((project) => [project.id, project]),
  );

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return undefined;

    const media = window.matchMedia(DESKTOP_QUERY);
    const customPositions = new Map(
      Object.entries(readStoredPositions()),
    );

    const getIcons = () =>
      Array.from(layer.querySelectorAll("[data-icon-id]"));

    const getLayerRect = () => layer.getBoundingClientRect();

    const getBounds = () => {
      const layerRect = getLayerRect();
      const dock = document.querySelector('[data-anim="dock"]');
      const dockTop = dock ? dock.getBoundingClientRect().top : layerRect.bottom;

      return {
        width: layerRect.width,
        height: layerRect.height,
        maxBottom: Math.max(
          0,
          Math.min(layerRect.height, dockTop - layerRect.top),
        ),
      };
    };

    const clampPosition = (element, x, y, bounds) => {
      const width = element.offsetWidth;
      const height = element.offsetHeight;
      const maxX = Math.max(
        SCREEN_GAP,
        bounds.width - width - SCREEN_GAP,
      );
      const maxY = Math.max(
        SCREEN_GAP,
        bounds.maxBottom - height - DOCK_GAP,
      );

      return {
        x: Math.min(Math.max(x, SCREEN_GAP), maxX),
        y: Math.min(Math.max(y, SCREEN_GAP), maxY),
      };
    };

    const applyPosition = (element, x, y, bounds = getBounds()) => {
      const next = clampPosition(element, x, y, bounds);
      element.style.left = `${next.x}px`;
      element.style.top = `${next.y}px`;
      element.style.right = "auto";
      return next;
    };

    const getDefaultPosition = (element, bounds) => {
      const side = element.dataset.iconSide || "left";
      const xPct = Number(element.dataset.iconX) || 0;
      const yPct = Number(element.dataset.iconY) || 0;
      const width = element.offsetWidth;

      return {
        x:
          side === "right"
            ? bounds.width - (xPct / 100) * bounds.width - width
            : (xPct / 100) * bounds.width,
        y: (yPct / 100) * bounds.height,
      };
    };

    const persist = () => {
      const positions = {};
      customPositions.forEach((position, id) => {
        positions[id] = {
          x: Math.round(position.x),
          y: Math.round(position.y),
        };
      });

      try {
        window.localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ version: 1, positions }),
        );
      } catch {
        // Storage can be unavailable in private browsing; dragging still works.
      }
    };

    const layout = () => {
      if (!media.matches) {
        getIcons().forEach((element) => {
          element.style.removeProperty("left");
          element.style.removeProperty("top");
          element.style.removeProperty("right");
          delete element.dataset.dragging;
        });
        return;
      }

      const bounds = getBounds();

      getIcons().forEach((element) => {
        const id = element.dataset.iconId;
        const stored = customPositions.get(id);
        const position = stored ?? getDefaultPosition(element, bounds);
        const next = applyPosition(element, position.x, position.y, bounds);

        if (stored) customPositions.set(id, next);
      });
    };

    const commit = (id, x, y) => {
      const element = layer.querySelector(`[data-icon-id="${id}"]`);
      if (!element) return;

      const next = applyPosition(element, x, y);
      customPositions.set(id, next);
      persist();
    };

    layoutRef.current = {
      isDesktop: () => media.matches,
      getLayerRect,
      apply: (element, x, y) => applyPosition(element, x, y),
      commit,
      getCurrentPosition: (element) => ({
        x: Number.parseFloat(element.style.left) || 0,
        y: Number.parseFloat(element.style.top) || 0,
      }),
    };

    layout();

    let frame = 0;
    const scheduleLayout = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(layout);
    };

    const observer = new ResizeObserver(scheduleLayout);
    observer.observe(layer);
    const dock = document.querySelector('[data-anim="dock"]');
    if (dock) observer.observe(dock);

    window.addEventListener("resize", scheduleLayout);
    media.addEventListener("change", scheduleLayout);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", scheduleLayout);
      media.removeEventListener("change", scheduleLayout);
      layoutRef.current = null;
    };
  }, []);

  const handlePointerDown = useCallback((event, id) => {
    const layout = layoutRef.current;
    if (!layout || !layout.isDesktop()) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;

    const element = event.currentTarget;
    const layerRect = layout.getLayerRect();
    const rect = element.getBoundingClientRect();
    const start = layout.apply(
      element,
      rect.left - layerRect.left,
      rect.top - layerRect.top,
    );

    dragRef.current = {
      pointerId: event.pointerId,
      id,
      element,
      startClientX: event.clientX,
      startClientY: event.clientY,
      originX: start.x,
      originY: start.y,
      moved: false,
    };

    try {
      element.setPointerCapture(event.pointerId);
    } catch {
      // Pointer capture is best-effort.
    }
  }, []);

  const handlePointerMove = useCallback((event) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const deltaX = event.clientX - drag.startClientX;
    const deltaY = event.clientY - drag.startClientY;

    if (!drag.moved && Math.hypot(deltaX, deltaY) < DRAG_THRESHOLD) return;

    const layout = layoutRef.current;
    if (!layout) return;

    if (!drag.moved) {
      drag.moved = true;
      drag.element.dataset.dragging = "true";
    }

    event.preventDefault();
    layout.apply(drag.element, drag.originX + deltaX, drag.originY + deltaY);
  }, []);

  const finishDrag = useCallback((event) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    dragRef.current = null;
    delete drag.element.dataset.dragging;

    try {
      if (drag.element.hasPointerCapture(event.pointerId)) {
        drag.element.releasePointerCapture(event.pointerId);
      }
    } catch {
      // The pointer may already be gone.
    }

    if (!drag.moved) return;

    const layout = layoutRef.current;
    if (!layout) return;

    const position = layout.getCurrentPosition(drag.element);
    layout.commit(drag.id, position.x, position.y);
    suppressClickRef.current = {
      id: drag.id,
      until: performance.now() + 400,
    };
  }, []);

  const handleClick = useCallback((event, id, onActivate) => {
    const suppressed = suppressClickRef.current;

    if (
      suppressed &&
      suppressed.id === id &&
      performance.now() <= suppressed.until
    ) {
      suppressClickRef.current = null;
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    if (suppressed && performance.now() > suppressed.until) {
      suppressClickRef.current = null;
    }

    onActivate?.();
  }, []);

  const items = [
    {
      id: "resume",
      label: t("files.resume"),
      side: "left",
      x: 6,
      y: 40.5,
      onActivate: onOpenResume,
      art: (
        <PdfArt className="h-[50px] w-auto drop-shadow-[0_6px_8px_rgba(30,45,70,0.08)]" />
      ),
    },
    {
      id: "about",
      label: t("files.about"),
      side: "left",
      x: 15.2,
      y: 55.5,
      onActivate: onOpenAbout,
      art: (
        <FolderArt className="h-[46px] w-auto" alt="" />
      ),
    },
    {
      id: "project-huddle",
      label: byId.huddle.label,
      side: "right",
      x: 7,
      y: 7.4,
      onActivate: () => onOpenProject(byId.huddle),
      art: (
        <FolderArt className="h-[46px] w-auto" alt="" />
      ),
    },
    {
      id: "project-school",
      label: byId.school.label,
      side: "right",
      x: 15.3,
      y: 19.5,
      onActivate: () => onOpenProject(byId.school),
      art: (
        <FolderArt className="h-[46px] w-auto" alt="" />
      ),
    },
    {
      id: "project-videoeditor",
      label: byId.videoeditor.label,
      side: "right",
      x: 7,
      y: 37,
      onActivate: () => onOpenProject(byId.videoeditor),
      art: (
        <FolderArt className="h-[46px] w-auto" alt="" />
      ),
    },
    {
      id: "project-gamingboi",
      label: byId.gamingboi.label,
      side: "right",
      x: 23.5,
      y: 62.5,
      onActivate: () => onOpenProject(byId.gamingboi),
      art: (
        <FolderArt className="h-[46px] w-auto" alt="" />
      ),
    },
    {
      id: "trash",
      label: t("files.trash"),
      side: "right",
      x: 1.5,
      y: 56.5,
      onActivate: onTrash,
      art: <TrashArt className="h-[50px] w-auto opacity-90" alt="" />,
    },
  ];

  return (
    <div
      ref={layerRef}
      className="relative mt-10 flex flex-wrap justify-center gap-x-1 gap-y-5 px-4 pb-2 sm:mt-14 sm:gap-x-3 md:pointer-events-none md:absolute md:inset-0 md:z-10 md:mt-0 md:block md:p-0"
    >
      {items.map((item, index) => (
        <DesktopIcon
          key={item.id}
          id={item.id}
          label={item.label}
          index={index}
          side={item.side}
          x={item.x}
          y={item.y}
          onActivate={item.onActivate}
          onClick={handleClick}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
        >
          {item.art}
        </DesktopIcon>
      ))}
    </div>
  );
}
