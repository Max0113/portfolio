export const profile = {
  name: "Younes Amzil",
  firstName: "Younes",
  role: "Software Development Student",
  email: "amzilyouness2020@gmail.com",
  phone: "+212770679499",
  location: "Tikiouine F-101",
  availability: "Looking for a 2-month end-of-studies internship",
  intro:
    "Second-year software development student at ESTA, looking for a two-month end-of-studies internship.",
  bio: "My program focuses on software design and development. My toolkit includes React, Next.js, JavaScript, Node.js, Laravel, and WordPress, plus Figma, Photoshop, and After Effects.",
  languages: [
    { label: "Arabic", level: "Native" },
    { label: "French", level: "Intermediate" },
    { label: "English", level: "Intermediate" },
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/Max0113" },
  ],
};

export const todos = [
  {
    id: "internship",
    label: "Land a software development internship",
    done: false,
  },
  { id: "water", label: "Drink water", done: true },
  { id: "move-us", label: "Move to the US", done: true },
  {
    id: "esta",
    label: "Finish my second year at ESTA",
    done: false,
  },
  { id: "playlist", label: "Build that banger spotify playlist", done: false },
  { id: "world", label: "World domination", done: false },
  { id: "pasta", label: "Get really good at making pasta", done: true },
  { id: "travel", label: "Travel somewhere new every year", done: false },
];

export const projects = [
  {
    id: "huddle",
    number: "Project 01",
    name: "Huddle",
    label: "Project 01 (Huddle)",
    summary: "2D meeting platform.",
    overview:
      "A 2D meeting platform, currently in progress. The source code is available on GitHub.",
    year: "2026 — Present",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/yas-devp/huddle.git",
      },
    ],
  },
  {
    id: "school",
    number: "Project 02",
    name: "School.",
    label: "Project 02 (School.)",
    summary: "School management app.",
    overview:
      "A school management app built between 2025 and 2026. The source code is available on GitHub.",
    year: "2025 — 2026",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/max0113/full-app-school-management.git",
      },
    ],
  },
  {
    id: "videoeditor",
    number: "Project 03",
    name: "VideoEditor",
    label: "Project 03 (VideoEditor)",
    summary: "Portfolio video editing.",
    overview:
      "A video editing portfolio built between 2024 and 2025, with a live site and source code on GitHub.",
    year: "2024 — 2025",
    links: [
      {
        label: "Live site",
        href: "https://video-editing-blush.vercel.app",
      },
      {
        label: "GitHub",
        href: "https://github.com/max0113/videoediting.git",
      },
    ],
  },
  {
    id: "gamingboi",
    number: "Project 04",
    name: "GamingBoi",
    label: "Project 04 (GamingBoi)",
    summary: "Game Information Store.",
    overview:
      "A game information store built between 2023 and 2024, with a live site and source code on GitHub.",
    year: "2023 — 2024",
    links: [
      {
        label: "Live site",
        href: "https://game-app-one-self.vercel.app",
      },
      {
        label: "GitHub",
        href: "https://github.com/max0113/game_app.git",
      },
    ],
  },
];

export const experience = [
  {
    role: "Web Developer Intern",
    company: "Illumination Digitale",
    period: "Jun 2026 — Jul 2026",
    location: "1-month internship",
    points: [
      "Designed the Figma mockup and developed the full WordPress site for Clinique Cheikh Maelainin (services, medical team, appointment booking).",
      "Built a custom theme for the medical sector that matched the mockup and works across mobile, tablet, and desktop.",
      "Optimized SEO and page-load speed.",
    ],
  },
];

export const education = [
  {
    school: "École Supérieure de Technologie (ESTA)",
    degree: "Software Design and Development",
    period: "2024 — Present",
    note: "Second year",
  },
  {
    school: "Lycée Elalamal",
    degree: "Baccalauréat — Science physique",
    period: "2023 — 2024",
    note: "Mention bien",
  },
];

export const activities = [
  { period: "2015/2016", label: "Club — Théâtre Dar Al Hay" },
  { period: "2018/2020", label: "Club — Football Hassania Tikiouine" },
];

export const skills = [
  "GitHub",
  "Next.js",
  "JavaScript",
  "MySQL",
  "React",
  "Tailwind CSS",
  "Node.js",
  "Linux",
  "Laravel",
  "Adobe Photoshop",
  "Adobe After Effects",
  "WordPress",
];

export const apps = [
  { id: "finder", label: "Finder", mobile: true },
  { id: "launchpad", label: "Launchpad", mobile: true },
  { id: "safari", label: "Safari", mobile: false },
  { id: "messages", label: "Messages", mobile: true },
  { id: "mail", label: "Mail", mobile: true },
  { id: "maps", label: "Maps", mobile: false },
  { id: "photos", label: "Photos", mobile: true },
  { id: "calendar", label: "Calendar", mobile: false },
  { id: "reminders", label: "Reminders", mobile: false },
  { id: "music", label: "Music", mobile: true },
  { id: "projects", label: "Projects", mobile: true, divider: true },
  { id: "trash", label: "Trash", mobile: true },
];
