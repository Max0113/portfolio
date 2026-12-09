"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

import { MenuBar } from "./menu-bar";
import { StickyNote } from "./sticky-note";
import { Headline } from "./headline";
import { DesktopIcons } from "./desktop-icons";
import { Dock } from "./dock";
import { copyEmail, nowPlayingToast } from "./actions";
import { useLanguage } from "./i18n";

const AboutDialog = dynamic(
  () => import("./dialogs").then((module) => module.AboutDialog),
  { ssr: false },
);
const ContactDialog = dynamic(
  () => import("./dialogs").then((module) => module.ContactDialog),
  { ssr: false },
);
const LaunchpadDialog = dynamic(
  () => import("./dialogs").then((module) => module.LaunchpadDialog),
  { ssr: false },
);
const ProjectDialog = dynamic(
  () => import("./dialogs").then((module) => module.ProjectDialog),
  { ssr: false },
);
const ProjectsDialog = dynamic(
  () => import("./dialogs").then((module) => module.ProjectsDialog),
  { ssr: false },
);
const ResumeDialog = dynamic(
  () => import("./dialogs").then((module) => module.ResumeDialog),
  { ssr: false },
);
const TrashDialog = dynamic(
  () => import("./dialogs").then((module) => module.TrashDialog),
  { ssr: false },
);

export function Desktop() {
  const rootRef = useRef(null);
  const noteRef = useRef(null);
  const noteDragRef = useRef(null);
  const { t } = useLanguage();

  const [dialog, setDialog] = useState(null);
  const [trashOpen, setTrashOpen] = useState(false);

  const openDialog = useCallback((type) => {
    setDialog({ type });
  }, []);

  const openProject = useCallback((project) => {
    setDialog({ type: "project", projectId: project.id });
  }, []);

  const closeDialog = useCallback(() => {
    setDialog(null);
  }, []);

  const nudgeNote = useCallback(() => {
    const note = noteRef.current;
    if (!note) return;

    if (window.matchMedia("(max-width: 767px)").matches) {
      note.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    note.classList.remove("note-nudge");
    void note.offsetWidth;
    note.classList.add("note-nudge");
    note.addEventListener(
      "animationend",
      (event) => {
        if (event.target === note) note.classList.remove("note-nudge");
      },
      { once: true },
    );
  }, []);

  const handleAppClick = useCallback(
    (id) => {
      setDialog(null);

      switch (id) {
        case "launchpad":
          openDialog("launchpad");
          break;
        case "mail":
          openDialog("contact");
          break;
        case "reminders":
          nudgeNote();
          break;
        case "music":
          nowPlayingToast(t);
          break;
        case "projects":
          openDialog("projects");
          break;
        case "trash":
          setTrashOpen(true);
          break;
        default:
          break;
      }
    },
    [nudgeNote, openDialog, t],
  );

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (!event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      const target = event.target;
      if (target instanceof HTMLElement) {
        if (target.isContentEditable) return;
        const tag = target.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
          return;
        }
      }

      const key = event.key.toLowerCase();

      if (event.shiftKey) {
        if (key === "l") {
          event.preventDefault();
          openDialog("launchpad");
        }
        return;
      }

      if (key === "p") {
        event.preventDefault();
        openDialog("projects");
        return;
      }

      if (key === "r") {
        event.preventDefault();
        openDialog("resume");
        return;
      }

      if (key === "k") {
        event.preventDefault();
        openDialog("contact");
        return;
      }

      if (key === "c") {
        if (window.getSelection()?.toString()) return;
        event.preventDefault();
        copyEmail(t);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [openDialog, t]);

  const handleNotePointerDown = useCallback((event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (!window.matchMedia("(min-width: 768px)").matches) return;
    if (event.target.closest("button, a, input, label, [role='checkbox']")) {
      return;
    }

    const note = noteRef.current;
    const root = rootRef.current;
    if (!note || !root) return;

    const rootRect = root.getBoundingClientRect();
    const noteRect = note.getBoundingClientRect();
    const computedTransform = window.getComputedStyle(note).transform;
    const matrix =
      computedTransform === "none"
        ? new DOMMatrixReadOnly()
        : new DOMMatrixReadOnly(computedTransform);
    const visualLeft = noteRect.left - rootRect.left;
    const visualTop = noteRect.top - rootRect.top;

    noteDragRef.current = {
      pointerId: event.pointerId,
      note,
      startX: event.clientX,
      startY: event.clientY,
      originX: matrix.m41,
      originY: matrix.m42,
      minDeltaX: -visualLeft,
      maxDeltaX: Math.max(0, rootRect.width - noteRect.width - visualLeft),
      minDeltaY: -visualTop,
      maxDeltaY: Math.max(0, rootRect.height - noteRect.height - visualTop),
      moved: false,
      lastX: matrix.m41,
      lastY: matrix.m42,
    };

    try {
      note.setPointerCapture(event.pointerId);
    } catch {
      // Pointer capture is best-effort.
    }
  }, []);

  const handleNotePointerMove = useCallback((event) => {
    const drag = noteDragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const deltaX = event.clientX - drag.startX;
    const deltaY = event.clientY - drag.startY;

    if (!drag.moved && Math.hypot(deltaX, deltaY) < 4) return;

    if (!drag.moved) {
      drag.moved = true;
      drag.note.dataset.dragging = "true";
    }

    event.preventDefault();

    const nextX =
      drag.originX +
      Math.min(Math.max(deltaX, drag.minDeltaX), drag.maxDeltaX);
    const nextY =
      drag.originY +
      Math.min(Math.max(deltaY, drag.minDeltaY), drag.maxDeltaY);

    drag.lastX = nextX;
    drag.lastY = nextY;

    const scale = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? ""
      : " scale(1.012)";

    drag.note.style.transform = `translate3d(${nextX}px, ${nextY}px, 0)${scale}`;
  }, []);

  const finishNoteDrag = useCallback((event) => {
    const drag = noteDragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    noteDragRef.current = null;
    delete drag.note.dataset.dragging;

    try {
      if (drag.note.hasPointerCapture(event.pointerId)) {
        drag.note.releasePointerCapture(event.pointerId);
      }
    } catch {
      // The pointer may already be gone.
    }

    if (drag.moved) {
      drag.note.style.transform = `translate3d(${drag.lastX}px, ${drag.lastY}px, 0)`;
    }
  }, []);

  return (
    <div
      ref={rootRef}
      className="desktop-wallpaper relative flex min-h-svh flex-col overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="desktop-noise pointer-events-none absolute inset-0 z-0"
      />

      <MenuBar
        onOpen={openDialog}
        onTrash={() => setTrashOpen(true)}
      />

      <main className="relative z-10 flex flex-1 flex-col pb-28 md:block md:pb-0">
        <div
          ref={noteRef}
          onPointerDown={handleNotePointerDown}
          onPointerMove={handleNotePointerMove}
          onPointerUp={finishNoteDrag}
          onPointerCancel={finishNoteDrag}
          className="relative z-20 mx-auto mt-5 w-[min(92vw,342px)] data-[dragging=true]:cursor-grabbing md:absolute md:top-5 md:left-6 md:mx-0 md:mt-0 md:w-[320px] md:touch-none md:cursor-grab md:active:cursor-grabbing"
        >
          <StickyNote />
        </div>
        <Headline />
        <DesktopIcons
          onOpenAbout={() => openDialog("about")}
          onOpenResume={() => openDialog("resume")}
          onOpenProject={openProject}
          onTrash={() => setTrashOpen(true)}
        />
      </main>

      <Dock onAppClick={handleAppClick} />

      {dialog?.type === "about" ? (
        <AboutDialog open onOpenChange={closeDialog} />
      ) : null}
      {dialog?.type === "project" ? (
        <ProjectDialog
          open
          projectId={dialog.projectId}
          onOpenChange={closeDialog}
          onOpenProject={openProject}
          onBrowseProjects={() => openDialog("projects")}
        />
      ) : null}
      {dialog?.type === "resume" ? (
        <ResumeDialog open onOpenChange={closeDialog} />
      ) : null}
      {dialog?.type === "contact" ? (
        <ContactDialog open onOpenChange={closeDialog} />
      ) : null}
      {dialog?.type === "projects" ? (
        <ProjectsDialog
          open
          onOpenChange={closeDialog}
          onOpenProject={openProject}
        />
      ) : null}
      {dialog?.type === "launchpad" ? (
        <LaunchpadDialog
          open
          onOpenChange={closeDialog}
          onSelectApp={handleAppClick}
        />
      ) : null}
      {trashOpen ? <TrashDialog open onOpenChange={setTrashOpen} /> : null}
    </div>
  );
}
