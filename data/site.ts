export const site = {
  name: "Imran Khan",
  role: "Frontend Developer",
  email: "emmi_khan2012@yahoo.com",
  github: "https://github.com/imrankhan0503",
  linkedin: "https://www.linkedin.com/in/imrankhan0505",
  cv: "/Imran_Khan_CV.pdf",
  lia: "4 January – 21 May 2027",
};

export type Project = {
  title: string;
  label: string;
  description: string;
  highlights?: string[];
  tags: string[];
  image: string;
  imageAlt: string;
  live: string;
  code: string;
};

export const featured: Project = {
  title: "SmartHome",
  label: "Featured · Graduation project (FED25)",
  description:
    "A dashboard where users sign up and control a simulated home: lights, thermostats, the front door lock and a motion sensor.",
  highlights: [
    "Supabase Auth with sign-up, log-in and protected pages",
    "PostgreSQL with row-level security; a database trigger creates a starter home for each new user",
    "Forms with React Hook Form and Zod; data with server actions and TanStack Query",
    "Live weather and air quality from the Open-Meteo API",
  ],
  tags: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Supabase"],
  image: "/projects/smarthome.jpg",
  imageAlt: "SmartHome start screen: Your whole home, in one place",
  live: "https://smarthome-gamma-one.vercel.app",
  code: "https://github.com/imrankhan0503/smarthome",
};

export const projects: Project[] = [
  {
    title: "HSS Scout website",
    label: "Team project · 4 people · client brief",
    description:
      "A multi-page, bilingual (Swedish/English) website built to a real-world brief, with responsive layouts and registration and social media integrations.",
    tags: ["Next.js", "TypeScript", "i18n", "Git teamwork"],
    image: "/projects/hss-scout.jpg",
    imageAlt: "HSS Scout website start page",
    live: "https://hss-scout.vercel.app",
    code: "https://github.com/imrankhan0503/hss-project",
  },
  {
    title: "Recipe Finder",
    label: "Solo project · public API",
    description:
      "Browse recipes by category, open detail pages with dynamic routing, and save favourites, with app state handled in React Context.",
    tags: ["Next.js", "TypeScript", "React Context", "TheMealDB API"],
    image: "/projects/recipe-finder.jpg",
    imageAlt: "Recipe Finder app with a login form and a recipe card",
    live: "https://recipe-finder-topaz-nu.vercel.app",
    code: "https://github.com/imrankhan0503/recipe-finder",
  },
];

export type Step = {
  id: string;
  when: string;
  title: string;
  place: string;
  did: string;
  gives: string;
};

export const path: Step[] = [
  {
    id: "bsc",
    when: "2012",
    title: "BSc Computer Science",
    place: "Kohat University, Pakistan",
    did: "A bachelor's degree in Computer Science (Hons), 180 credits, completed in 2012.",
    gives:
      "A base in how computers and programs work, which makes new tools and frameworks easier to learn.",
  },
  {
    id: "early",
    when: "2013 – 2016",
    title: "Sales, IT and retail",
    place: "UAE · Pakistan · Sweden",
    did: "Sales executive in Dubai, computer operator in Pakistan (reports, network troubleshooting, data backups) and product promotion in Sweden.",
    gives:
      "Experience talking to customers, understanding what they need and keeping systems running.",
  },
  {
    id: "rest",
    when: "2017 – present",
    title: "Shift Manager",
    place: "Gyllene M:n AB, Stockholm",
    did: "Leading shifts in a busy quick-service restaurant: guiding the crew, opening and closing, cash handling, food safety and customer service.",
    gives:
      "Staying calm under pressure, clear communication, and taking responsibility for a team and a result.",
  },
  {
    id: "fg",
    when: "2025 – 2027",
    title: "Frontend Developer",
    place: "Futuregames, Stockholm",
    did: "Learning React, Next.js, TypeScript and Supabase through real projects: a team website built to a client brief, and SmartHome, my graduation project.",
    gives:
      "The technical skills to build, test and ship modern web apps, and practice working in a development team with Git.",
  },
  {
    id: "lia",
    when: "Jan – May 2027",
    title: "LIA internship",
    place: "TXL IT",
    did: "Frontend developer intern at TXL IT from 4 January to 21 May 2027, working on a real product with the team in Stockholm.",
    gives:
      "Next step: learning from experienced developers and contributing to real features from day one.",
  },
];

export type Use = { project: string; what: string; href?: string };
export type Skill = {
  id: string;
  name: string;
  note: string;
  core?: { mono: string; tagline: string };
  uses: Use[];
};

const SH = "https://smarthome-gamma-one.vercel.app";
const HSS = "https://hss-scout.vercel.app";
const RF = "https://recipe-finder-topaz-nu.vercel.app";
const PF = "https://github.com/imrankhan0503/imran-portfolio";

export const skills: Skill[] = [
  {
    id: "react",
    name: "React",
    note: "Components, hooks and Context for app state.",
    core: { mono: "Re", tagline: "Components, hooks, Context and server components." },
    uses: [
      { project: "Recipe Finder", what: "Favourites and login session kept in React Context.", href: RF },
      { project: "SmartHome", what: "Dashboard UI built with React 19 and server components.", href: SH },
      { project: "HSS Scout", what: "Page components for a 4-person team website.", href: HSS },
    ],
  },
  {
    id: "nextjs",
    name: "Next.js",
    note: "App Router, dynamic routes and server actions, deployed on Vercel.",
    core: { mono: "Nx", tagline: "App Router, dynamic routes and server actions." },
    uses: [
      { project: "SmartHome", what: "App Router, server components and server actions.", href: SH },
      { project: "Recipe Finder", what: "Dynamic routing for each recipe page.", href: RF },
      { project: "HSS Scout", what: "Multi-page, bilingual site built to a client brief.", href: HSS },
      { project: "This portfolio", what: "Built with Next.js, TypeScript and Tailwind CSS.", href: PF },
    ],
  },
  {
    id: "ts",
    name: "TypeScript",
    note: "Typed components and data in all my recent projects.",
    core: { mono: "TS", tagline: "Typed code in every recent project." },
    uses: [
      { project: "HSS Scout", what: "Shared typed components in a team codebase.", href: HSS },
      { project: "SmartHome", what: "Typed data, forms and server actions.", href: SH },
      { project: "Recipe Finder", what: "Typed API responses from TheMealDB.", href: RF },
    ],
  },
  {
    id: "supa",
    name: "Supabase",
    note: "Authentication and a hosted PostgreSQL database.",
    core: { mono: "Sb", tagline: "Auth, PostgreSQL database and row-level security." },
    uses: [
      {
        project: "SmartHome",
        what: "Sign-up, log-in and protected pages with Supabase Auth. Each device is a database row the app updates.",
        href: SH,
      },
    ],
  },
  {
    id: "tw",
    name: "Tailwind CSS",
    note: "Fast, consistent and responsive styling.",
    uses: [
      { project: "This portfolio", what: "Responsive layout styled with Tailwind CSS 4.", href: PF },
      { project: "SmartHome", what: "Responsive dashboard styled with Tailwind CSS 4.", href: SH },
    ],
  },
  {
    id: "i18n",
    name: "i18n (Swedish/English)",
    note: "Websites that work in more than one language.",
    uses: [{ project: "HSS Scout", what: "Swedish and English versions of every page.", href: HSS }],
  },
  {
    id: "js",
    name: "JavaScript",
    note: "The base I learned before moving to TypeScript.",
    uses: [
      { project: "Mini-Netflix", what: "Course project.", href: "https://mini-netflix-phi.vercel.app" },
      { project: "Responsive web game", what: "Course project.", href: "https://responsive-web-game-seven.vercel.app" },
    ],
  },
  {
    id: "sql",
    name: "PostgreSQL & SQL",
    note: "Tables, row-level security and triggers.",
    uses: [
      {
        project: "SmartHome",
        what: "Row-level security, and a trigger that creates a starter home for each new user.",
        href: SH,
      },
    ],
  },
  {
    id: "api",
    name: "REST APIs",
    note: "Fetching and showing live data from outside services.",
    uses: [
      { project: "Recipe Finder", what: "Recipes and categories from TheMealDB API.", href: RF },
      { project: "SmartHome", what: "Live weather and air quality from Open-Meteo.", href: SH },
    ],
  },
  {
    id: "forms",
    name: "React Hook Form & Zod",
    note: "Forms with validation users can trust.",
    uses: [{ project: "SmartHome", what: "Sign-up and log-in forms validated with Zod.", href: SH }],
  },
  {
    id: "tq",
    name: "TanStack Query",
    note: "Fetching and caching server data.",
    uses: [{ project: "SmartHome", what: "Keeps device and home data in sync.", href: SH }],
  },
  {
    id: "mui",
    name: "Material UI",
    note: "Building UIs with a component library.",
    uses: [{ project: "Futuregames course work", what: "Used during the Frontend Developer programme." }],
  },
  {
    id: "node",
    name: "Node.js & Express (basics)",
    note: "Server basics: routes and simple APIs.",
    uses: [{ project: "Futuregames course work", what: "Used during the Frontend Developer programme." }],
  },
  {
    id: "git",
    name: "Git & GitHub",
    note: "Branches, pull requests and teamwork.",
    uses: [
      {
        project: "HSS Scout",
        what: "Worked in a 4-person team on GitHub from planning to deployment.",
        href: "https://github.com/imrankhan0503/hss-project",
      },
      { project: "All my code", what: "Every project is public on GitHub.", href: "https://github.com/imrankhan0503" },
    ],
  },
  {
    id: "vercel",
    name: "Vercel",
    note: "Every project has a live demo.",
    uses: [
      { project: "SmartHome", what: "Deployed on Vercel.", href: SH },
      { project: "HSS Scout", what: "Deployed on Vercel.", href: HSS },
      { project: "Recipe Finder", what: "Deployed on Vercel.", href: RF },
    ],
  },
  {
    id: "jest",
    name: "Jest",
    note: "Automated tests to keep code reliable.",
    uses: [{ project: "Reflex test app", what: "Tested with Jest.", href: "https://neon-reflex-test-tau.vercel.app" }],
  },
  {
    id: "agile",
    name: "Scrum / Agile",
    note: "Planning and delivering work in short steps.",
    uses: [{ project: "Futuregames team projects", what: "Team work in the Frontend Developer programme." }],
  },
];
