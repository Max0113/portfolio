"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CopyIcon,
  DownloadIcon,
  FolderOpenIcon,
  MailIcon,
  PhoneIcon,
  SearchIcon,
} from "lucide-react";

import { cn } from "cn";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { copyEmail, mailtoHref } from "./actions";
import { useLanguage } from "./i18n";
import { DockTile } from "./dock-tile";
import { FolderArt, PdfArt, TrashArt } from "./macos-art";

function WindowBar({ title }) {
  return (
    <div
      aria-hidden="true"
      className="flex items-center gap-1.5 border-b border-black/[0.06] bg-[#f6f6f8] px-4 py-2.5 dark:border-white/[0.08] dark:bg-[#1c1f27]"
    >
      <span className="size-3 rounded-full bg-[#ff5f57] ring-1 ring-black/[0.06] dark:ring-white/10" />
      <span className="size-3 rounded-full bg-[#febc2e] ring-1 ring-black/[0.06] dark:ring-white/10" />
      <span className="size-3 rounded-full bg-[#28c840] ring-1 ring-black/[0.06] dark:ring-white/10" />
      <span className="ml-2 truncate text-[11.5px] font-medium tracking-[-0.005em] text-mac-ink/55">
        {title}
      </span>
    </div>
  );
}

/* ---------------------------------- About ---------------------------------- */

export function AboutDialog({ open, onOpenChange }) {
  const { t, content } = useLanguage();
  const { profile } = content;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        closeLabel={t("common.close")}
        className="max-h-[calc(100svh-2rem)] gap-0 overflow-y-auto p-0 sm:max-w-lg"
      >
        <WindowBar title={t("about.windowTitle")} />

        <div className="px-6 pt-5 pb-5">
          <DialogHeader>
            <div className="flex items-center gap-3">
              <Avatar className="size-12">
                <AvatarFallback className="bg-mac-sticky font-serif text-lg text-mac-sticky-ink italic">
                  YA
                </AvatarFallback>
              </Avatar>
              <div className="grid gap-0.5">
                <DialogTitle className="text-xl tracking-[-0.015em]">
                  {profile.name}
                </DialogTitle>
                <DialogDescription>
                  {profile.role} · {profile.location}
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <div className="mt-4 grid gap-3.5">
            <p className="text-[13.5px] leading-relaxed text-mac-ink/85">
              {profile.intro}
            </p>
            <p className="text-[13px] leading-relaxed text-muted-foreground">
              {profile.bio}
            </p>

            <Separator />

            <div>
              <p className="text-[10.5px] font-medium tracking-[0.13em] text-muted-foreground uppercase">
                {t("about.languages")}
              </p>
              <ul className="mt-2 grid gap-2">
                {profile.languages.map((language) => (
                  <li
                    key={language.label}
                    className="flex items-baseline gap-2.5 text-[13px] leading-snug text-mac-ink/85"
                  >
                    <span className="mt-[6px] size-1.5 shrink-0 rounded-full bg-mac-folder" />
                    <span>{language.label}</span>
                    <span className="ml-auto text-[11.5px] text-muted-foreground">
                      {language.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <Badge variant="secondary">{profile.availability}</Badge>
              <Badge variant="outline">{profile.role}</Badge>
              <Badge variant="outline">{profile.location}</Badge>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t bg-muted/40 px-6 py-3.5">
          <div className="flex items-center gap-1">
            {profile.socials.map((social) => (
              <Button
                key={social.label}
                variant="ghost"
                size="xs"
                nativeButton={false}
                render={
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                  />
                }
              >
                {social.label}
              </Button>
            ))}
          </div>
          <Button size="sm" onClick={() => copyEmail(t)}>
            <CopyIcon data-icon="inline-start" />
            {t("about.copyEmail")}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* --------------------------------- Project --------------------------------- */

export function ProjectDialog({
  projectId,
  open,
  onOpenChange,
  onOpenProject,
  onBrowseProjects,
}) {
  const { t, content } = useLanguage();
  const { projects } = content;

  const currentIndex = projects.findIndex((item) => item.id === projectId);
  const project = currentIndex >= 0 ? projects[currentIndex] : null;

  if (!project) return null;

  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        closeLabel={t("common.close")}
        className="gap-0 overflow-hidden p-0 sm:max-w-2xl"
      >
        <WindowBar title={`${project.number} — ${project.name}`} />

        <div className="px-6 pt-5 pb-4">
          <DialogHeader>
            <DialogTitle className="text-2xl tracking-[-0.02em]">
              {project.name}
            </DialogTitle>
            <DialogDescription className="text-[13px]">
              {project.summary}
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="px-6">
          <Tabs defaultValue="overview" className="gap-3">
            <TabsList className="h-8 w-full">
              <TabsTrigger value="overview" className="flex-1">
                {t("project.overviewTab")}
              </TabsTrigger>
              <TabsTrigger value="links" className="flex-1">
                {t("project.linksTab")}
              </TabsTrigger>
            </TabsList>

            <div className="no-scrollbar max-h-[min(42vh,320px)] overflow-y-auto">
              <TabsContent value="overview" className="pt-4 pb-6 pe-3">
                <p className="text-[13.5px] leading-relaxed text-mac-ink/85">
                  {project.overview}
                </p>

                <dl className="mt-4  grid grid-cols-2 gap-px overflow-hidden rounded-lg border bg-border">
                  <Detail label={t("project.year")} value={project.year} />
                  <Detail
                    label={t("project.links")}
                    value={project.links.map((link) => link.label).join(" · ")}
                  />
                </dl>
              </TabsContent>

              <TabsContent value="links" className="pt-4 pb-6 pe-3">
                <div className="grid gap-2">
                  {project.links.map((link) => (
                    <Button
                      key={link.href}
                      variant="outline"
                      className="w-full justify-between"
                      nativeButton={false}
                      render={
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noreferrer noopener"
                        />
                      }
                    >
                      {link.label}
                      <ArrowUpRightIcon data-icon="inline-end" />
                    </Button>
                  ))}
                </div>

                <p className="mt-4 rounded-lg bg-mac-folder/10 px-3.5 py-2.5 text-[12.5px] leading-relaxed text-mac-ink/75">
                  {t("project.linksNote")}
                </p>
              </TabsContent>
            </div>
          </Tabs>
        </div>

        <DialogFooter className="mx-0 mb-0 flex flex-col-reverse gap-2 rounded-none border-t bg-muted/40 px-6 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <Button variant="outline" size="sm" onClick={onBrowseProjects}>
            <FolderOpenIcon data-icon="inline-start" />
            {t("project.allProjects")}
          </Button>
          <Button
            size="sm"
            onClick={() => {
              onOpenProject(nextProject);
            }}
          >
            {t("project.next", { name: nextProject.name })}
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Detail({ label, value }) {
  return (
    <div className="bg-background px-3 py-2.5">
      <dt className="text-[10px] font-medium tracking-[0.1em] text-muted-foreground uppercase">
        {label}
      </dt>
      <dd className="mt-0.5 text-[12px] leading-snug font-medium text-mac-ink/85">
        {value}
      </dd>
    </div>
  );
}

/* ---------------------------------- Resume --------------------------------- */

export function ResumeDialog({ open, onOpenChange }) {
  const { t, content } = useLanguage();
  const { profile, experience, education, activities, skills } = content;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        closeLabel={t("common.close")}
        className="gap-0 overflow-hidden p-0 sm:max-w-2xl"
      >
        <WindowBar title={t("resume.windowTitle")} />

        <div className="px-6 pt-5 pb-3">
          <DialogHeader>
            <div className="flex items-center gap-3">
              <PdfArt className="h-11 w-auto" />
              <div className="grid gap-0.5">
                <DialogTitle className="text-xl tracking-[-0.015em]">
                  {t("resume.title")}
                </DialogTitle>
                <DialogDescription>
                  {profile.role} · {profile.availability}
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>
        </div>

        <div className="px-6">
          <Tabs defaultValue="experience" className="gap-3">
            <TabsList className="h-8 w-full">
              <TabsTrigger value="experience" className="flex-1">
                {t("resume.experienceTab")}
              </TabsTrigger>
              <TabsTrigger value="education" className="flex-1">
                {t("resume.educationTab")}
              </TabsTrigger>
              <TabsTrigger value="skills" className="flex-1">
                {t("resume.skillsTab")}
              </TabsTrigger>
            </TabsList>

            <div className="no-scrollbar max-h-[min(44vh,330px)] overflow-y-auto">
              <TabsContent value="experience" className="pt-4 pb-7 pe-4">
                <ol className="ml-1 border-l border-border pl-5">
                  {experience.map((job) => (
                    <li key={job.company} className="relative pb-5 last:pb-0">
                      <span className="absolute top-1.5 -left-[25px] size-2.5 rounded-full border-2 border-background bg-mac-blue" />
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                        <p className="text-[13.5px] font-medium text-mac-ink">
                          {job.role}
                        </p>
                        <span className="text-[11px] text-muted-foreground tabular-nums">
                          {job.period}
                        </span>
                      </div>
                      <p className="text-[11.5px] text-muted-foreground">
                        {job.company} · {job.location}
                      </p>
                      <ul className="mt-2 grid list-disc gap-1 pl-4 text-[12.5px] leading-relaxed text-mac-ink/75 marker:text-mac-folder">
                        {job.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              </TabsContent>

              <TabsContent value="education" className="pt-4 pb-6 pe-4">
                <div className="grid gap-3">
                  {education.map((item) => (
                    <div
                      key={item.school}
                      className="rounded-lg border bg-muted/25 px-4 py-3.5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                        <p className="text-[13.5px] font-medium text-mac-ink">
                          {item.school}
                        </p>
                        <span className="text-[11px] text-muted-foreground tabular-nums">
                          {item.period}
                        </span>
                      </div>
                      <p className="text-[12px] text-muted-foreground">
                        {item.degree}
                      </p>
                      <p className="mt-2 text-[12.5px] leading-relaxed text-mac-ink/75">
                        {item.note}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-5">
                  <p className="text-[10.5px] font-medium tracking-[0.13em] text-muted-foreground uppercase">
                    {t("resume.activities")}
                  </p>
                  <ul className="mt-2 grid gap-2">
                    {activities.map((activity) => (
                      <li
                        key={activity.label}
                        className="flex items-baseline justify-between gap-3 text-[12.5px] leading-relaxed text-mac-ink/80"
                      >
                        <span>{activity.label}</span>
                        <span className="shrink-0 text-[11px] text-muted-foreground tabular-nums">
                          {activity.period}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </TabsContent>

              <TabsContent value="skills" className="pt-4 pb-6 pe-4">
                <div className="flex flex-wrap gap-1.5">
                  {skills.map((skill) => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
                <div className="mt-4 rounded-lg bg-mac-folder/10 px-4 py-3">
                  <p className="text-[10.5px] font-medium tracking-[0.13em] text-muted-foreground uppercase">
                    {t("resume.languages")}
                  </p>
                  <ul className="mt-2 grid gap-1.5">
                    {profile.languages.map((language) => (
                      <li
                        key={language.label}
                        className="flex items-baseline justify-between gap-3 text-[12.5px] leading-relaxed text-mac-ink/80"
                      >
                        <span>{language.label}</span>
                        <span className="text-[11px] text-muted-foreground">
                          {language.level}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </div>

        <DialogFooter className="mx-0 mb-0 flex flex-col-reverse gap-2 rounded-none border-t bg-muted/40 px-6 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <Button variant="outline" size="sm" onClick={() => copyEmail(t)}>
            <CopyIcon data-icon="inline-start" />
            {t("resume.copyEmail")}
          </Button>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button
              variant="outline"
              size="sm"
              nativeButton={false}
              render={
                <a
                  href="/cv/CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              {t("resume.viewPdf")}
              <ArrowUpRightIcon data-icon="inline-end" />
            </Button>
            <Button
              size="sm"
              nativeButton={false}
              render={
                <a href="/cv/CV.pdf" download="Younes-Amzil-CV.pdf" />
              }
            >
              <DownloadIcon data-icon="inline-start" />
              {t("resume.downloadPdf")}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/* --------------------------------- Contact --------------------------------- */

export function ContactDialog({ open, onOpenChange }) {
  const { t, content } = useLanguage();
  const { profile } = content;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        closeLabel={t("common.close")}
        className="max-h-[calc(100svh-2rem)] gap-0 overflow-y-auto p-0 sm:max-w-md"
      >
        <WindowBar title={t("contact.windowTitle")} />

        <div className="px-6 pt-5 pb-5">
          <DialogHeader>
            <DialogTitle className="text-xl tracking-[-0.015em]">
              {t("contact.title")}
            </DialogTitle>
            <DialogDescription>{profile.availability}.</DialogDescription>
          </DialogHeader>

          <div className="mt-4 grid gap-2">
            <button
              type="button"
              onClick={() => copyEmail(t)}
              className="group flex items-center gap-3 rounded-lg border bg-muted/25 p-3 text-left transition-colors hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-mac-blue/30 focus-visible:outline-none"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-mac-folder/15 text-mac-folder-deep">
                <MailIcon className="size-4" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[13px] font-medium text-mac-ink">
                  {profile.email}
                </span>
                <span className="block text-[11px] text-muted-foreground">
                  {t("contact.clickToCopy")}
                </span>
              </span>
              <CopyIcon className="ml-auto size-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />
            </button>

            <a
              href={`tel:${profile.phone}`}
              className="group flex items-center gap-3 rounded-lg border bg-muted/25 p-3 text-left transition-colors hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-mac-blue/30 focus-visible:outline-none"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-mac-folder/15 text-mac-folder-deep">
                <PhoneIcon className="size-4" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[13px] font-medium text-mac-ink">
                  {profile.phone}
                </span>
                <span className="block text-[11px] text-muted-foreground">
                  {t("contact.clickToCall")}
                </span>
              </span>
              <PhoneIcon className="ml-auto size-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />
            </a>

            <div className="grid gap-2">
              {profile.socials.map((social) => (
                <Button
                  key={social.label}
                  variant="outline"
                  className="w-full justify-between"
                  nativeButton={false}
                  render={
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer noopener"
                    />
                  }
                >
                  {social.label}
                  <ArrowUpRightIcon data-icon="inline-end" />
                </Button>
              ))}
            </div>
          </div>

          <div className="mt-4 rounded-lg bg-mac-sticky/55 px-3.5 py-3 text-[12.5px] leading-relaxed text-mac-sticky-ink/90 dark:bg-mac-sticky/90">
            {t("contact.basedIn", { location: profile.location })}
          </div>
        </div>

        <div className="flex justify-end gap-2 border-t bg-muted/40 px-6 py-3.5">
          <Button variant="outline" size="sm" onClick={() => copyEmail(t)}>
            <CopyIcon data-icon="inline-start" />
            {t("contact.copyAddress")}
          </Button>
          <Button
            size="sm"
            nativeButton={false}
            render={<a href={mailtoHref(t("contact.mailSubject"))} />}
          >
            {t("contact.writeEmail")}
            <ArrowUpRightIcon data-icon="inline-end" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* -------------------------------- Projects -------------------------------- */

export function ProjectsDialog({ open, onOpenChange, onOpenProject }) {
  const { t, content } = useLanguage();
  const { projects } = content;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        closeLabel={t("common.close")}
        className="gap-0 overflow-hidden p-0 sm:max-w-3xl"
      >
        <WindowBar title={t("projects.windowTitle")} />

        <div className="px-6 pt-5 pb-4">
          <DialogHeader>
            <DialogTitle className="text-xl tracking-[-0.015em]">
              {t("projects.title")}
            </DialogTitle>
            <DialogDescription>{t("projects.description")}</DialogDescription>
          </DialogHeader>
        </div>

        <div className="no-scrollbar max-h-[min(55vh,430px)] overflow-y-auto">
          <div className="grid gap-3 px-6 pb-6 sm:grid-cols-2">
            {projects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onOpenProject(project)}
                className="group rounded-xl text-left outline-none focus-visible:ring-3 focus-visible:ring-mac-blue/40"
              >
                <Card
                  size="sm"
                  className="h-full gap-3 transition-colors group-hover:bg-muted/45"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <FolderArt
                        className="h-9 w-auto"
                        alt={t("common.folder")}
                      />
                      <span className="text-[10px] font-medium tracking-[0.08em] text-muted-foreground uppercase">
                        {project.number}
                      </span>
                    </div>
                    <CardTitle className="mt-1.5">{project.name}</CardTitle>
                    <CardDescription className="line-clamp-2 text-[12.5px]">
                      {project.summary}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-1">
                      {project.links.map((link) => (
                        <Badge
                          key={link.href}
                          variant="secondary"
                          className="h-[18px] text-[10px]"
                        >
                          {link.label}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t bg-muted/40 px-6 py-3 text-[11px] text-muted-foreground">
          <span>{t("projects.count")}</span>
          <span className="hidden sm:inline">{t("projects.clickFolder")}</span>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* -------------------------------- Launchpad -------------------------------- */

export function LaunchpadDialog({ open, onOpenChange, onSelectApp }) {
  const { t, content } = useLanguage();
  const [query, setQuery] = useState("");
  const filtered = content.apps.filter((app) =>
    app.label.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="top-[46%] gap-0 overflow-hidden border border-white/60 bg-white/70 p-0 shadow-window backdrop-blur-2xl dark:border-white/10 dark:bg-[#1b1e26]/80 sm:max-w-2xl"
      >
        <DialogHeader className="border-b border-black/[0.06] px-5 py-4 dark:border-white/10">
          <DialogTitle className="text-lg tracking-[-0.01em]">
            {t("launchpad.title")}
          </DialogTitle>
          <DialogDescription className="text-[12px]">
            {t("launchpad.description")}
          </DialogDescription>
        </DialogHeader>

        <div className="px-5 pt-4">
          <div className="relative">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("launchpad.searchPlaceholder")}
              aria-label={t("launchpad.searchLabel")}
              className="h-8 bg-white/70 pl-8 text-[13px] dark:bg-white/[0.06]"
            />
          </div>
        </div>

        <div className="no-scrollbar max-h-[min(58vh,430px)] overflow-y-auto">
          <div className="grid grid-cols-3 gap-1.5 p-4 sm:grid-cols-4">
            {filtered.map((app) => (
              <button
                key={app.id}
                type="button"
                onClick={() => onSelectApp(app.id)}
                className={cn(
                  "flex flex-col items-center gap-2 rounded-xl px-2 py-3 outline-none transition-colors",
                  "hover:bg-white/70 focus-visible:bg-white/80 focus-visible:ring-3 focus-visible:ring-mac-blue/35",
                  "dark:hover:bg-white/[0.08] dark:focus-visible:bg-white/[0.1]",
                )}
              >
                <DockTile
                  id={app.id}
                  className="size-14 rounded-[13px] shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_7px_14px_-8px_rgba(17,26,45,0.5)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_7px_14px_-8px_rgba(0,0,0,0.7)]"
                />
                <span className="text-[12px] font-medium text-mac-ink/85">
                  {app.label}
                </span>
              </button>
            ))}

            {filtered.length === 0 ? (
              <p className="col-span-full py-10 text-center text-[13px] text-muted-foreground">
                {t("launchpad.empty")}
              </p>
            ) : null}
          </div>
        </div>

        <p className="border-t border-black/[0.06] px-5 py-2.5 text-[11px] text-muted-foreground dark:border-white/10">
          {t("launchpad.footer")}
        </p>
      </DialogContent>
    </Dialog>
  );
}

/* ---------------------------------- Trash ---------------------------------- */

export function TrashDialog({ open, onOpenChange }) {
  const { t } = useLanguage();

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogMedia className="bg-mac-sticky/60">
            <TrashArt className="h-8 w-auto" />
          </AlertDialogMedia>
          <AlertDialogTitle>{t("trash.title")}</AlertDialogTitle>
          <AlertDialogDescription>
            {t("trash.description")}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{t("trash.cancel")}</AlertDialogCancel>
          <AlertDialogAction
            onClick={() => {
              toast(t("trash.toastTitle"), {
                description: t("trash.toastDescription"),
              });
              onOpenChange(false);
            }}
          >
            {t("trash.confirm")}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
