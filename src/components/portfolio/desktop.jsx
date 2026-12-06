"use client";

import { useCallback, useRef, useState } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { useGSAP } from "@gsap/react";

import { MenuBar } from "./menu-bar";
import { StickyNote } from "./sticky-note";
import { Headline } from "./headline";
import { DesktopIcons } from "./desktop-icons";
import { Dock } from "./dock";
import {
  AboutDialog,
  ContactDialog,
  LaunchpadDialog,
  ProjectDialog,
  ProjectsDialog,
  ResumeDialog,
  TrashDialog,
} from "./dialogs";
import { nowPlayingToast } from "./actions";
import { useLanguage } from "./i18n";

gsap.registerPlugin(Draggable);

export function Desktop() {
  const rootRef = useRef(null);
  const noteRef = useRef(null);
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

    gsap.to(note, {
      keyframes: [
        { rotation: -1.6, duration: 0.09 },
        { rotation: 1.8, duration: 0.11 },
        { rotation: -1.1, duration: 0.1 },
        { rotation: 0.9, duration: 0.1 },
        { rotation: 0, duration: 0.14 },
      ],
      ease: "power1.inOut",
    });
  }, []);

  const handleAppClick = useCallback(
    (id) => {
      setDialog(null);

      switch (id) {
        case "launchpad":
          openDialog("launchpad");
          break;
        case "finder":
        case "safari":
        case "maps":
        case "photos":
        case "projects":
          openDialog("projects");
          break;
        case "messages":
        case "mail":
        case "calendar":
          openDialog("contact");
          break;
        case "reminders":
          nudgeNote();
          break;
        case "music":
          nowPlayingToast(t);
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

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          defaults: { ease: "power3.out" },
        });

        timeline
          .from("[data-anim='menubar']", {
            yPercent: -110,
            duration: 0.55,
          })
          .from(
            "[data-anim='sticky']",
            {
              opacity: 0,
              scale: 0.94,
              rotation: -2.5,
              duration: 0.6,
              ease: "back.out(1.25)",
            },
            "-=0.28",
          )
          .from(
            "[data-anim='desktop-icon']",
            {
              opacity: 0,
              y: 16,
              duration: 0.45,
              stagger: 0.055,
            },
            "-=0.38",
          )
          .from(
            "[data-anim='headline-line']",
            {
              yPercent: 120,
              duration: 0.75,
              stagger: 0.12,
              ease: "power4.out",
            },
            "-=0.5",
          )
          .from(
            "[data-anim='dock']",
            {
              opacity: 0,
              y: 70,
              duration: 0.55,
            },
            "-=0.35",
          )
          .from(
            "[data-anim='dock-app']",
            {
              opacity: 0,
              y: 14,
              duration: 0.35,
              stagger: 0.03,
            },
            "-=0.32",
          );

        return () => timeline.kill();
      });

      mm.add("(min-width: 768px)", () => {
        const note = noteRef.current;
        if (!note) return undefined;

        const draggables = Draggable.create(note, {
          type: "x,y",
          bounds: rootRef.current,
          cursor: "grab",
          activeCursor: "grabbing",
          dragClickables: false,
          zIndexBoost: true,
          onPress() {
            gsap.to(note, { scale: 1.012, duration: 0.16, ease: "power2.out" });
          },
          onRelease() {
            gsap.to(note, { scale: 1, duration: 0.22, ease: "power3.out" });
          },
        });

        return () => draggables.forEach((instance) => instance.kill());
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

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
          className="relative z-20 mx-auto mt-5 w-[min(92vw,342px)] md:absolute md:top-5 md:left-6 md:mx-0 md:mt-0 md:w-[320px] md:touch-none md:cursor-grab md:active:cursor-grabbing"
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

      <AboutDialog open={dialog?.type === "about"} onOpenChange={closeDialog} />
      <ProjectDialog
        open={dialog?.type === "project"}
        projectId={dialog?.type === "project" ? dialog.projectId : null}
        onOpenChange={closeDialog}
        onOpenProject={openProject}
        onBrowseProjects={() => openDialog("projects")}
      />
      <ResumeDialog open={dialog?.type === "resume"} onOpenChange={closeDialog} />
      <ContactDialog
        open={dialog?.type === "contact"}
        onOpenChange={closeDialog}
      />
      <ProjectsDialog
        open={dialog?.type === "projects"}
        onOpenChange={closeDialog}
        onOpenProject={openProject}
      />
      <LaunchpadDialog
        open={dialog?.type === "launchpad"}
        onOpenChange={closeDialog}
        onSelectApp={handleAppClick}
      />
      <TrashDialog open={trashOpen} onOpenChange={setTrashOpen} />
    </div>
  );
}
