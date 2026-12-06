export const contact = {
  email: "amzilyouness2020@gmail.com",
  phone: "+212770679499",
};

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

const socials = [{ label: "GitHub", href: "https://github.com/Max0113" }];

export const portfolioContent = {
  en: {
    profile: {
      ...contact,
      name: "Younes Amzil",
      firstName: "Younes",
      role: "Software Development Student",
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
      socials,
    },
    todos: [
      {
        id: "internship",
        label: "Land a software development internship",
        done: false,
      },
      { id: "water", label: "Drink water", done: true },
      { id: "move-us", label: "Move to the US", done: true },
      { id: "esta", label: "Finish my second year at ESTA", done: false },
      {
        id: "playlist",
        label: "Build that banger spotify playlist",
        done: false,
      },
      { id: "world", label: "World domination", done: false },
      { id: "pasta", label: "Get really good at making pasta", done: true },
      {
        id: "travel",
        label: "Travel somewhere new every year",
        done: false,
      },
    ],
    projects: [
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
    ],
    experience: [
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
    ],
    education: [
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
        note: "Mention bien (with honors)",
      },
    ],
    activities: [
      { period: "2015/2016", label: "Club — Théâtre Dar Al Hay" },
      { period: "2018/2020", label: "Club — Football Hassania Tikiouine" },
    ],
    skills,
    apps: [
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
    ],
  },
  fr: {
    profile: {
      ...contact,
      name: "Younes Amzil",
      firstName: "Younes",
      role: "Étudiant en développement logiciel",
      location: "Tikiouine F-101",
      availability:
        "À la recherche d’un stage de fin d’études de 2 mois",
      intro:
        "Étudiant en deuxième année de développement logiciel à l’ESTA, à la recherche d’un stage de fin d’études de deux mois.",
      bio: "Ma formation porte sur la conception et le développement logiciel. Mes outils incluent React, Next.js, JavaScript, Node.js, Laravel et WordPress, ainsi que Figma, Photoshop et After Effects.",
      languages: [
        { label: "Arabe", level: "Langue maternelle" },
        { label: "Français", level: "Intermédiaire" },
        { label: "Anglais", level: "Intermédiaire" },
      ],
      socials,
    },
    todos: [
      {
        id: "internship",
        label: "Décrocher un stage en développement logiciel",
        done: false,
      },
      { id: "water", label: "Boire de l’eau", done: true },
      { id: "move-us", label: "Déménager aux États-Unis", done: true },
      {
        id: "esta",
        label: "Terminer ma deuxième année à l’ESTA",
        done: false,
      },
      {
        id: "playlist",
        label: "Créer cette playlist Spotify qui déchire",
        done: false,
      },
      { id: "world", label: "Domination mondiale", done: false },
      {
        id: "pasta",
        label: "Devenir vraiment bon en pâtes fraîches",
        done: true,
      },
      {
        id: "travel",
        label: "Voyager dans un nouvel endroit chaque année",
        done: false,
      },
    ],
    projects: [
      {
        id: "huddle",
        number: "Projet 01",
        name: "Huddle",
        label: "Projet 01 (Huddle)",
        summary: "Plateforme de réunion 2D.",
        overview:
          "Une plateforme de réunion 2D, en cours de développement. Le code source est disponible sur GitHub.",
        year: "2026 — En cours",
        links: [
          {
            label: "GitHub",
            href: "https://github.com/yas-devp/huddle.git",
          },
        ],
      },
      {
        id: "school",
        number: "Projet 02",
        name: "School.",
        label: "Projet 02 (School.)",
        summary: "Application de gestion scolaire.",
        overview:
          "Une application de gestion scolaire développée entre 2025 et 2026. Le code source est disponible sur GitHub.",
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
        number: "Projet 03",
        name: "VideoEditor",
        label: "Projet 03 (VideoEditor)",
        summary: "Portfolio de montage vidéo.",
        overview:
          "Un portfolio de montage vidéo développé entre 2024 et 2025, avec un site en ligne et le code source sur GitHub.",
        year: "2024 — 2025",
        links: [
          {
            label: "Site en ligne",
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
        number: "Projet 04",
        name: "GamingBoi",
        label: "Projet 04 (GamingBoi)",
        summary: "Boutique d’informations sur les jeux.",
        overview:
          "Une boutique d’informations sur les jeux développée entre 2023 et 2024, avec un site en ligne et le code source sur GitHub.",
        year: "2023 — 2024",
        links: [
          {
            label: "Site en ligne",
            href: "https://game-app-one-self.vercel.app",
          },
          {
            label: "GitHub",
            href: "https://github.com/max0113/game_app.git",
          },
        ],
      },
    ],
    experience: [
      {
        role: "Stagiaire développeur web",
        company: "Illumination Digitale",
        period: "Juin 2026 — Juillet 2026",
        location: "Stage d’un mois",
        points: [
          "Conception de la maquette Figma et développement complet du site WordPress de la Clinique Cheikh Maelainin (services, équipe médicale, prise de rendez-vous).",
          "Thème personnalisé pour le secteur médical, fidèle à la maquette et compatible mobile, tablette et ordinateur.",
          "Optimisation du référencement (SEO) et de la vitesse de chargement.",
        ],
      },
    ],
    education: [
      {
        school: "École Supérieure de Technologie (ESTA)",
        degree: "Conception et développement logiciel",
        period: "2024 — Aujourd’hui",
        note: "Deuxième année",
      },
      {
        school: "Lycée Elalamal",
        degree: "Baccalauréat — Science physique",
        period: "2023 — 2024",
        note: "Mention bien",
      },
    ],
    activities: [
      { period: "2015/2016", label: "Club — Théâtre Dar Al Hay" },
      { period: "2018/2020", label: "Club — Football Hassania Tikiouine" },
    ],
    skills,
    apps: [
      { id: "finder", label: "Finder", mobile: true },
      { id: "launchpad", label: "Launchpad", mobile: true },
      { id: "safari", label: "Safari", mobile: false },
      { id: "messages", label: "Messages", mobile: true },
      { id: "mail", label: "Mail", mobile: true },
      { id: "maps", label: "Plans", mobile: false },
      { id: "photos", label: "Photos", mobile: true },
      { id: "calendar", label: "Calendrier", mobile: false },
      { id: "reminders", label: "Rappels", mobile: false },
      { id: "music", label: "Musique", mobile: true },
      { id: "projects", label: "Projets", mobile: true, divider: true },
      { id: "trash", label: "Corbeille", mobile: true },
    ],
  },
};

export function getPortfolioContent(language) {
  return portfolioContent[language] ?? portfolioContent.en;
}
