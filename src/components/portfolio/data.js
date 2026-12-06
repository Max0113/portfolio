export const profile = {
  name: "younes amzil",
  firstName: "younes",
  role: "Full stack developer",
  email: "hello@inika.design",
  location: "Morocco",
  availability: "Open to internships",
  intro:
    "I design calm, useful products for people who have better things to do than think about the interface. Currently focused on small teams with big opinions.",
  bio: "Full stack developer with a soft spot for clean code, scalable architectures, and building products that make a difference. I have spent the last few years moving between startups and established companies — usually with a coffee mug close by.",
  principles: [
    "Clarity is kindness.",
    "Motion should explain, not perform.",
    "The best detail is the one someone notices on the second visit.",
  ],
  socials: [
    { label: "Read.cv", href: "https://read.cv" },
    { label: "Are.na", href: "https://www.are.na" },
  ],
};

export const todos = [
  { id: "ux-job", label: "Land my dream UX job", done: false },
  { id: "water", label: "Drink water", done: true },
  { id: "move-us", label: "Move to the US", done: true },
  {
    id: "grad-school",
    label: "Finish grad school without losing my mind",
    done: false,
  },
  { id: "playlist", label: "Build that banger spotify playlist", done: false },
  { id: "world", label: "World domination", done: false },
  { id: "pasta", label: "Get really good at making pasta", done: true },
  { id: "travel", label: "Travel somewhere new every year", done: false },
];

export const projects = [
  {
    id: "simplingo",
    number: "Project 02",
    name: "Simplingo",
    label: "Project 02 (Simplingo)",
    summary: "A daily language app that makes practice feel like play.",
    overview:
      "Simplingo trades streak anxiety for small, repeatable wins. I rebuilt the core loop around a single five-minute session, then designed the progress, reminder, and reward systems that help people come back tomorrow.",
    role: "Product Designer",
    year: "2025",
    duration: "12 weeks",
    team: "Solo designer, 2 engineers",
    tags: ["Product design", "Interaction", "Prototyping"],
    highlights: [
      "Rebuilt onboarding around one five-minute daily session.",
      "Designed a progress system that rewards returning, not perfection.",
      "Shipped 30+ screens and a lightweight component library.",
    ],
  },
  {
    id: "absolutmess",
    number: "Project 01",
    name: "AbsolutMess",
    label: "Project 01 (AbsolutMess)",
    summary: "An identity for a studio that refuses to tidy up.",
    overview:
      "A brand and portfolio concept for an independent creative studio. The system embraces the evidence of making — loose sketches, half-finished thoughts, and a type scale that behaves just well enough to be useful.",
    role: "Brand & Product Designer",
    year: "2024",
    duration: "8 weeks",
    team: "Solo designer",
    tags: ["Brand", "Art direction", "Web"],
    highlights: [
      "Built a flexible identity from scanned studio scraps.",
      "Designed the site as a stack of working notes, not a gallery.",
      "Delivered a 40-component design system and motion kit.",
    ],
  },
  {
    id: "leafpress",
    number: "Project 03",
    name: "Leafpress",
    label: "Project 03 (Leafpress)",
    summary: "A reading-first home for independent writers.",
    overview:
      "Leafpress gives small magazines and essayists a calm place to publish. I worked on the reading experience, the writer's workspace, and a subscription flow that respects both sides of the table.",
    role: "Senior Product Designer",
    year: "2024",
    duration: "6 months",
    team: "2 designers, 4 engineers",
    tags: ["Editorial", "Design systems", "Research"],
    highlights: [
      "Redesigned reading mode after 14 research sessions.",
      "Simplified writer onboarding from 9 steps to 3.",
      "Created an editorial design system shared across 4 publications.",
    ],
  },
  {
    id: "amazon",
    number: "Project 04",
    name: "Amazon",
    label: "Project 04 (Amazon)",
    summary: "Reimagining the post-purchase experience.",
    overview:
      "A speculative end-to-end study of what happens after you hit buy. The goal was simple: tell people what they need to know, when they need to know it, without turning delivery into another feed to check.",
    role: "Experience Designer",
    year: "2023",
    duration: "10 weeks",
    team: "Solo concept project",
    tags: ["Service design", "Concept", "Mobile"],
    highlights: [
      "Mapped the emotional arc of a delivery, not just the logistics.",
      "Designed a single, glanceable delivery surface.",
      "Prototyped calm notifications for delays and returns.",
    ],
  },
];

export const experience = [
  {
    role: "Product Designer",
    company: "Simplingo",
    period: "2023 — Present",
    location: "Remote",
    points: [
      "Own the end-to-end product design of the daily learning loop.",
      "Partner with engineering to ship and measure every iteration.",
      "Maintain the practice's design system and motion language.",
    ],
  },
  {
    role: "UX Designer",
    company: "AbsolutMess",
    period: "2021 — 2023",
    location: "New York, NY",
    points: [
      "Designed brand-led product experiences for small creative teams.",
      "Led research, prototypes, and design reviews from kickoff to launch.",
    ],
  },
  {
    role: "Design Intern",
    company: "Leafpress",
    period: "2020 — 2021",
    location: "Remote",
    points: [
      "Supported editorial product work and the first design system.",
      "Built interactive prototypes for reader and writer research.",
    ],
  },
];

export const education = [
  {
    school: "School of Visual Arts",
    degree: "BFA, Interaction Design",
    period: "2016 — 2020",
    note: "Thesis on calm software and the attention economy.",
  },
];

export const skills = [
  "Product strategy",
  "Interaction design",
  "Design systems",
  "Prototyping",
  "User research",
  "Motion design",
  "Figma",
  "GSAP",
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
