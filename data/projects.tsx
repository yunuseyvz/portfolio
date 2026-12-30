import { ExternalLink, Award, Github, GamepadIcon, Figma, Book, FileText } from "lucide-react";
import { ReactNode } from "react";

export interface ProjectLink {
  type: string;
  href: string;
  icon?: ReactNode;
}

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export type ProjectCategory = "private" | "university";

export interface Project {
  id: number;
  title: string;
  /** One or two sentences for lists and link previews. */
  summary: string;
  description: string;
  slug: string;
  year?: number;
  tags: string[];
  /** Cover for cards and link previews. */
  image: string;
  /** Shown on the project page: the first one large, the rest below. */
  images: ProjectImage[];
  content?: string;
  links?: ProjectLink[];
  active?: boolean;
  /** Paid freelance work, listed in its own group on the projects page. */
  client?: boolean;
  category: ProjectCategory;
  subcategory: string;
}

export const PROJECTS: Project[] = [
  /* ═══════════════════════════════════════════════════════════════
     PRIVATE PROJECTS
     ═══════════════════════════════════════════════════════════════ */

  // ── Software Development ──────────────────────────────────────
  {
    id: 3,
    title: "Dolphin Market: Supermarket Software Suite",
    summary:
      "A full-stack suite for a supermarket in Munich, built freelance: the website, a desktop app for the office, a phone app for staff, and the backend and servers behind them.",
    description:
      "Dolphin Market is a supermarket in Munich and one of my freelance clients. I design, build and run its software, from the public website to the tools for work in the shop and the office.\n\nThe website shows the product range, news and opening hours that take public holidays into account. It is available in 13 languages, and customers can get news as push notifications. Staff write the news in an admin dashboard.\n\nThe Dolphin Suite is a Windows app for the office and a phone app for staff, both in German and Turkish. On the phone, staff scan products to count stock, write order lists and report spoiled or expired goods, even with bad reception. The office checks these entries and books them into the shop's inventory system. The desktop app also covers purchasing, goods receipts, incoming invoices and e-invoices to customers.\n\nInvoices that arrive by email are filed automatically. OCR and a language model read the line items, totals and due dates.",
    year: 2024,
    slug: "dolphinmarketde-full-stack-web-app",
    image: "/projects/dolphin/dolphin_home.webp",
    tags: ["TypeScript", "Next.js", "React", "Tailwind CSS", "Tauri", "Rust", "Axum", "Python", "PostgreSQL", "LLM", "OCR", "PWA", "Docker", "Coolify", "Self-host"],
    links: [
      { href: "https://dolphinmarket.de/", icon: <ExternalLink className="h-4 w-4" />, type: "View" },
    ],
    images: [
      { src: "/projects/dolphin/suite.webp", alt: "The Dolphin Suite in one picture: the desktop app with an order to a supplier, two phone screens for spoiled goods and stock counts, and five more desktop modules. All names are invented", width: 3000, height: 1698 },
      { src: "/projects/dolphin/dolphin_home.webp", alt: "Dolphin Market homepage in dark mode with the shop's logo and a map of its location", width: 2052, height: 1368 },
      { src: "/projects/dolphin/dolphin_admin.webp", alt: "Admin dashboard with a grid of news articles to edit", width: 2052, height: 735 },
      { src: "/projects/dolphin/dolphin_fish.webp", alt: "Page about the fish counter with photos of fresh fish and prawns", width: 2052, height: 1368 },
    ],
    active: false,
    client: true,
    category: "private",
    subcategory: "Software Development",
  },
  {
    id: 15,
    title: "amfelio.de: Recruiting Platform",
    summary:
      "Freelance work for a recruiter: a website with a job board, and the admin where applicants and jobs are managed.",
    description:
      "Amfelio places technical specialists with companies and is one of my freelance clients. I built the website, which has a job board with filters for salary and location, a map of the open positions and forms for applicants and companies. Everything that comes in lands in an admin dashboard, where jobs are published and candidates are matched with companies. Both apps run on their own server with PostgreSQL.",
    year: 2026,
    slug: "amfeliode-recruiting-platform",
    image: "/projects/amfelio/amfelio.webp",
    tags: ["TypeScript", "Next.js", "React", "PostgreSQL", "Tailwind CSS", "Coolify", "Self-host"],
    links: [
      { href: "https://amfelio.de/", icon: <ExternalLink className="h-4 w-4" />, type: "View" },
    ],
    images: [
      { src: "/projects/amfelio/amfelio.webp", alt: "Amfelio homepage with an evening view of Munich and a customer review", width: 2052, height: 1368 },
      { src: "/projects/amfelio/amfelio1.webp", alt: "Job board with filters for salary and location next to the open positions", width: 2052, height: 1368 },
      { src: "/projects/amfelio/amfelio3.webp", alt: "Admin list of job postings, filled with demo data", width: 2052, height: 1368 },
      { src: "/projects/amfelio/amfelio2.webp", alt: "Admin overview with counts of jobs, applicants and companies, filled with demo data", width: 2052, height: 930 },
    ],
    active: false,
    client: true,
    category: "private",
    subcategory: "Software Development",
  },
  {
    id: 18,
    title: "Tab: Shared Expenses",
    summary:
      "An expense ledger for shared households that works out who owes whom.",
    description:
      "Tab keeps track of what a household spends together. Each expense is split between members by percentage, and the balances page shows who has to pay whom to settle up. Spending can be filtered by period and category, and a calendar sits next to the list of entries. The code is public and the app runs on your own server with Docker.",
    year: 2026,
    slug: "tab-shared-expenses",
    image: "/projects/tab/tab_expenses.webp",
    tags: ["TypeScript", "React", "TanStack", "PostgreSQL", "Drizzle ORM", "Docker", "Self-host"],
    links: [
      { href: "https://github.com/yunuseyvz/tab-expenses", icon: <Github className="h-4 w-4" />, type: "Source" },
    ],
    images: [
      { src: "/projects/tab/tab_expenses.webp", alt: "Expense list next to a calendar with the amount spent on each day", width: 2052, height: 1368 },
      { src: "/projects/tab/tab_dashboard.webp", alt: "Dashboard with the month's total, your share and spending by category", width: 2052, height: 1368 },
      { src: "/projects/tab/tab_balances.webp", alt: "Balances page listing who owes whom", width: 2052, height: 1140 },
    ],
    active: false,
    category: "private",
    subcategory: "Software Development",
  },
  {
    id: 11,
    title: "yuemya.de: Personal Portfolio",
    summary:
      "This website. Built with Next.js and self-hosted, with a CV that compiles from LaTeX on request.",
    description:
      "This website. It started from a popular template and has been reworked several times since. Projects and experience come from plain data files. The CV button compiles the PDF from its LaTeX source on the server.",
    year: 2023,
    slug: "yuemyade-personal-portfolio",
    image: "/projects/portfolio/portfolio_projects.webp",
    tags: ["TypeScript", "Next.js", "Tailwind CSS", "LaTeX", "Docker", "Coolify", "Self-host"],
    links: [
      { href: "https://github.com/yunuseyvz/portfolio", icon: <Github className="h-4 w-4" />, type: "Source" },
    ],
    images: [
      { src: "/projects/portfolio/portfolio_projects.webp", alt: "The projects page of this website", width: 2052, height: 1368 },
      { src: "/projects/portfolio/portfolio_home.webp", alt: "The homepage of this website", width: 2052, height: 1368 },
    ],
    active: false,
    category: "private",
    subcategory: "Software Development",
  },
  {
    id: 4,
    title: "Saturnalia: A React Quiz Game",
    summary:
      "A quiz and buzzer game for a game night with friends, adapted from an open-source project.",
    description:
      "A quiz and buzzer game developed for a game night with friends. Forked from a popular open-source project and customized to fit our needs.",
    year: 2024,
    slug: "saturnalia-a-react-quiz-game",
    image: "/projects/saturnalia/saturnalia_header.png",
    tags: ["JavaScript", "React", "Boardgame.io"],
    links: [
      { href: "https://github.com/yunuseyvz/saturnalia", icon: <Github className="h-4 w-4" />, type: "Source" },
      { href: "https://saturnalia.onrender.com/", icon: <GamepadIcon className="h-4 w-4" />, type: "Play" },
    ],
    images: [
      { src: "/projects/saturnalia/saturnalia_header.png", alt: "Quiz question on a card above a large round buzzer button", width: 1881, height: 937 },
      { src: "/projects/saturnalia/saturnalia_home.png", alt: "Game lobby with a choice of three game modes", width: 1295, height: 823 },
      { src: "/projects/saturnalia/saturnalia_quizmc.png", alt: "Multiple-choice question on a phone with the correct answer in green", width: 1290, height: 2796 },
    ],
    active: false,
    category: "private",
    subcategory: "Software Development",
  },

  // ── Experience Design & Prototyping ───────────────────────────
  {
    id: 19,
    title: "Master Thesis: Working with AI Coding Agents",
    summary:
      "An online study on how developers work with AI coding agents. Participants build features with a live agent in their browser.",
    description:
      "My master's thesis in Human Computer Interaction at LMU Munich is about how developers work with AI coding agents. In an online study, participants build small features of a web shop together with an agent and review the code it writes.\n\nI built the study app on top of OpenCode. Everyone who takes part gets their own container with a real codebase and a live agent, right in the browser. The study is still running, so there are no results to show yet.",
    year: 2026,
    slug: "master-thesis-ai-coding-agents",
    image: "/projects/master-thesis/study_entry.webp",
    tags: ["AI Agents", "OpenCode", "TypeScript", "LLM", "Docker", "User Studies", "R"],
    links: [],
    images: [
      { src: "/projects/master-thesis/study_entry.webp", alt: "Entry page of the study, titled Working with an AI coding agent, with the LMU logo", width: 2000, height: 1460 },
      { src: "/projects/master-thesis/study_agent.webp", alt: "Practice task in the study app: the agent has shown its plan and is working on the first step", width: 2100, height: 1330 },
    ],
    active: false,
    category: "university",
    subcategory: "Research & Thesis",
  },
  {
    id: 17,
    title: "EAZI: Dynamic LED Floor Interface for Elevator Accessibility",
    summary:
      "An LED floor that keeps space free at the elevator for people who need it. Built as a real, walkable mat and tested in a working university elevator.",
    description:
      "A physical interactive floor prototype that turns the area in front of an elevator cabin into a dynamic communication surface for priority accessibility. Developed as part of Design Workshop II at LMU Munich under the Intelligent Urban Machines topic, EAZI addresses elevator congestion during peak times by using subtle, non-coercive LED floor indicators to guide able-bodied passengers and reserve space for individuals in need (wheelchair users, strollers). Combines a retrofittable CNC-routed wooden floor mat with embedded WS2812B LED strips, custom ESP32 firmware and in-situ Guerrilla UX testing in a working university elevator.",
    year: 2026,
    slug: "eazi-dynamic-led-elevator-accessibility",
    image: "/projects/eazi/eazi_2.jpeg",
    tags: ["Hardware Prototyping", "ESP32", "Figma", "Design Workshop", "User Research", "Guerrilla UX Testing"],
    links: [
      { href: "https://github.com/yunuseyvz/dw2-testing", icon: <Github className="h-4 w-4" />, type: "Source" },
    ],
    images: [
      { src: "/projects/eazi/eazi_2.jpeg", alt: "People standing around a lit wheelchair symbol framed in blue on the LED floor", width: 1920, height: 1280 },
      { src: "/projects/eazi/eazi_1.jpeg", alt: "People standing on the LED floor while it shows green diagonal stripes", width: 1920, height: 1280 },
      { src: "/projects/eazi/eazi_3.jpeg", alt: "The LED floor in a dark room with the wheelchair symbol and coloured stripes lit", width: 1920, height: 1280 },
      { src: "/projects/eazi/eazi_4.jpeg", alt: "Two people standing beside the LED floor, which is lit in rainbow colours", width: 1280, height: 1920 },
      { src: "/projects/eazi/eazi_5.png", alt: "The mat inside an elevator, once with green stripes and once with the wheelchair symbol", width: 912, height: 619 },
      { src: "/projects/eazi/eazi_6.png", alt: "Four people working on the wooden board, and a close-up of the LED strips and wiring", width: 1323, height: 619 },
      { src: "/projects/eazi/demo.gif", alt: "Animation of the LED strips lighting up on the workbench", width: 480, height: 268 },
    ],
    active: false,
    category: "university",
    subcategory: "Experience Design & Prototyping",
  },
  {
    id: 13,
    title: "TrashSjört: Smart Trash Separation",
    summary:
      "A modular lid concept that recognizes waste with a camera and sorts it, with a companion app.",
    description:
      "A team design-workshop project reimagining household waste separation. Through user research we found that the mental load of correct recycling is a universal pain point, so we designed TrashSjört: an IKEA-inspired modular 'Smart Lid' that uses a camera and AI to detect waste types and a rotating mechanism to sort them automatically, paired with a companion app for tracking and feedback.",
    year: 2026,
    slug: "trashsjort-smart-trash-separation",
    image: "/projects/trashsjort/trashsjort.png",
    tags: ["Figma", "Prototyping", "User Research", "AI Concept", "Sustainability"],
    links: [],
    images: [
      { src: "/projects/trashsjort/trashsjort.png", alt: "Sketch of the rotating lid mechanism above two concept images of it on a bin", width: 349, height: 468 },
      { src: "/projects/trashsjort/trashsjort1.png", alt: "Early sketches of bins with faces, displays and sorting tubes", width: 379, height: 487 },
      { src: "/projects/trashsjort/trashsjort2.png", alt: "Lid sketches, cutting templates and a paper prototype of one segment", width: 351, height: 372 },
      { src: "/projects/trashsjort/trashsjort4.png", alt: "Companion app with fill levels per waste type and sorting statistics", width: 350, height: 376 },
    ],
    active: false,
    category: "university",
    subcategory: "Experience Design & Prototyping",
  },
  {
    id: 8,
    title: "WeCommuters: Car Pooling App Prototype",
    summary:
      "A high-fidelity Figma prototype for a car pooling app, based on user research.",
    description:
      "A team-designed prototype for a car pooling app. Through extensive user research and brainstorming sessions, we developed an interactive high-fidelity prototype using Figma.",
    year: 2021,
    slug: "prototype-car-pooling-app",
    image: "/projects/wecommuters/wecommuters.png",
    tags: ["Figma", "Prototyping", "User Research"],
    links: [
      { href: "https://www.figma.com/proto/Yeni4yv3NOmEcVuXCtPC9H/WeCommuters?node-id=6-2&starting-point-node-id=6%3A2&t=KQ80qou9GuY6kNgt-1", icon: <Figma className="h-4 w-4" />, type: "Demo" },
    ],
    images: [
      { src: "/projects/wecommuters/wecommuters.png", alt: "Two app screens: ride requests from other commuters, and points with rewards", width: 1920, height: 1080 },
    ],
    active: false,
    category: "university",
    subcategory: "Experience Design & Prototyping",
  },
  {
    id: 9,
    title: "WalkieTalkie: Language Learning App Prototype",
    summary:
      "An interactive Figma prototype for learning a language on your phone.",
    description:
      "A team project focused on practicing product prototyping through a mobile app concept for language learning. Built as an interactive Figma prototype with multiple user flows.",
    year: 2021,
    slug: "prototype-language-learning-app",
    image: "/projects/walkietalkie/walkietalkie.png",
    tags: ["Figma", "Prototyping"],
    links: [
      { href: "https://www.figma.com/proto/LskgvLIixXjYt6MTnyXXt2/AppPrototype?node-id=18-3&t=68zkrRk3OH4btXYn-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=18%3A3", icon: <Figma className="h-4 w-4" />, type: "Demo" },
    ],
    images: [
      { src: "/projects/walkietalkie/walkietalkie.png", alt: "Two app screens: learning modes such as videos and AR, and a choice of games", width: 1920, height: 1080 },
    ],
    active: false,
    category: "university",
    subcategory: "Experience Design & Prototyping",
  },

  // ── Software Development ────────────────────────────────────
  {
    id: 7,
    title: "The Last Chicken: Unity Minigame",
    summary:
      "A small 2D jump-and-run made in Unity.",
    description:
      "A small 2D sidescroller jump-and-run game developed as a course project using Unity. Features simple physics-based platforming and collectibles.",
    year: 2022,
    slug: "the-last-chicken-a-unity-minigame",
    image: "/projects/minigame/minigame.png",
    tags: ["Unity", "C#", "Game Dev"],
    links: [
      { href: "https://yuemya.de/game/", icon: <GamepadIcon className="h-4 w-4" />, type: "Play" },
    ],
    images: [
      { src: "/projects/minigame/minigame.png", alt: "A chicken in a desert landscape with coins on floating platforms", width: 1227, height: 684 },
    ],
    active: false,
    category: "university",
    subcategory: "Software Development",
  },

  /* ═══════════════════════════════════════════════════════════════
     UNIVERSITY PROJECTS
     ═══════════════════════════════════════════════════════════════ */

  // ── Software Development ────────────────────────────────────
  {
    id: 1,
    title: "Mila AR: AR Language Tutor",
    summary:
      "A language tutor for Meta Quest that recognizes the objects around you and talks with you about them.",
    description:
      "A multilingual AR language tutor for Meta Quest, developed as part of Praktikum Augmented Reality at LMU Munich (WS25/26). Combines Speech-to-Text (STT), LLM-based dialogue, Text-to-Speech (TTS), and Vision/Object Detection for room-aware language learning. Features free conversation practice, object tagging with AR highlights, a Word Boxes spelling game, and role-play scenarios.",
    year: 2026,
    slug: "mila-ar-ar-language-tutor",
    image: "/projects/mila-ar/mila_ar.png",
    tags: ["Unity", "C#", "LLM", "STT", "TTS", "Computer Vision", "AR", "Meta Quest"],
    links: [
      { href: "https://github.com/yunuseyvz/mila_par2526", icon: <Github className="h-4 w-4" />, type: "Source" },
    ],
    images: [
      { src: "/projects/mila-ar/mila_ar.png", alt: "Mila AR logo with a portrait of the tutor", width: 992, height: 551 },
      { src: "/projects/mila-ar/mila_ar1.png", alt: "The virtual tutor standing in a real room above a floating control panel", width: 479, height: 497 },
      { src: "/projects/mila-ar/mila_ar2.png", alt: "A real office chair outlined by the object detection", width: 600, height: 475 },
      { src: "/projects/mila-ar/mila_ar3.png", alt: "The tutor answering a greeting, with subtitles in front of her", width: 308, height: 279 },
      { src: "/projects/mila-ar/mila_ar4.png", alt: "Menu with four modes: free talk, object tagging, word boxes and role play", width: 506, height: 508 },
    ],
    active: false,
    category: "university",
    subcategory: "Software Development",
  },
  {
    id: 16,
    title: "FlowQuest: Gamified JupyterLab Companion",
    summary:
      "A JupyterLab extension that turns working in a notebook into a quest, with missions generated from your code.",
    description:
      "A gamified, context-aware JupyterLab extension that turns notebook authoring into a quest with XP, levels, ranks, missions, and quizzes. LLM-powered missions are dynamically generated from your code state. Features virtual activity cells (auto-generated quizzes, predictions, teach-backs etc.), a Flowy avatar companion, a difficulty selector and more. Built as a team of four for the Practical Intelligent Interactive Systems for Software Developers course at LMU Munich (SS26).",
    year: 2026,
    slug: "flowquest-gamified-jupyterlab-companion",
    image: "/projects/flowquest/flowquest1.png",
    tags: ["TypeScript", "Python", "LLM", "JupyterLab", "React"],
    links: [
      { href: "https://github.com/yunuseyvz/piis_ss26", icon: <Github className="h-4 w-4" />, type: "Source" },
    ],
    images: [
      { src: "/projects/flowquest/flowquest1.png", alt: "A Jupyter notebook with the FlowQuest sidebar showing level and missions", width: 1834, height: 897 },
      { src: "/projects/flowquest/flowquest_banner.gif", alt: "FlowQuest welcome banner with its green mascot", width: 800, height: 269 },
      { src: "/projects/flowquest/flowquest2.png", alt: "An error-handling task placed directly below a notebook cell", width: 1125, height: 504 },
      { src: "/projects/flowquest/flowquest3.png", alt: "The mascot asking how the analysis could be extended", width: 401, height: 254 },
    ],
    active: false,
    category: "university",
    subcategory: "Software Development",
  },

  // ── Software Development ────────────────────────────────────
  {
    id: 2,
    title: "StravaViz: Information Visualization",
    summary:
      "An interactive visualization of our professor's Strava data.",
    description:
      "An interactive information visualization project developed for a university course using Next.js. Visualizes fitness data from our professor's Strava App with multiple chart types and filtering options.",
    year: 2025,
    slug: "stravaviz-an-information-visualization-project",
    image: "/projects/infovis/stravaviz_home.webp",
    tags: ["TypeScript", "Next.js", "CI/CD", "Tailwind CSS", "Recharts", "Python"],
    links: [
      { href: "https://stravaviz.yuemya.de/", icon: <ExternalLink className="h-4 w-4" />, type: "View" },
      { href: "/projects/infovis/excellence.jpg", icon: <Award className="h-4 w-4" />, type: "Certificate" },
    ],
    images: [
      { src: "/projects/infovis/stravaviz_pie.webp", alt: "Pie chart of activity time by type of sport", width: 2052, height: 1368 },
      { src: "/projects/infovis/stravaviz_home.webp", alt: "Dashboard start page linking to seven visualizations", width: 2052, height: 1368 },
      { src: "/projects/infovis/stravaviz_distance.webp", alt: "Line chart of the distance covered in each month of 2024", width: 2052, height: 1368 },
    ],
    active: false,
    category: "university",
    subcategory: "Software Development",
  },

  // ── Software Development ──────────────────────────────────────
  {
    id: 6,
    title: "MemeMuc: Full Stack Meme Generator",
    summary:
      "A meme generator where I built the React frontend. The backend uses Express and MongoDB.",
    description:
      "A meme generator web application developed as part of a course project. I focused on frontend development using React, while the backend was built with Express.js and MongoDB.",
    year: 2023,
    slug: "mememuc-full-stack-meme-generator",
    image: "/projects/mememuc/mememuc_detail.png",
    tags: ["JavaScript", "React", "Express.js", "MongoDB"],
    links: [],
    images: [
      { src: "/projects/mememuc/mememuc_detail.png", alt: "Meme editor with an image and fields for the captions", width: 1360, height: 771 },
    ],
    active: false,
    category: "university",
    subcategory: "Software Development",
  },
  {
    id: 10,
    title: "RoboRally: Digital Board Game",
    summary:
      "The board game RoboRally as a multiplayer desktop game in Java.",
    description:
      "A digital version of the board game 'RoboRally' developed as part of a software development module using Java and JavaFX. Features turn-based movement, board elements, and multiplayer support.",
    year: 2020,
    slug: "roborally-digital-board-game",
    image: "/projects/roborally/roborally_detail.png",
    tags: ["Java", "JavaFX", "Agile Development", "Game Dev"],
    links: [],
    images: [
      { src: "/projects/roborally/roborally_detail.png", alt: "Game screen with board, shop, chat and cards, annotated by hand", width: 640, height: 347 },
    ],
    active: false,
    category: "university",
    subcategory: "Software Development",
  },

  // ── Research & Thesis ─────────────────────────────────────────
  {
    id: 5,
    title: "Bachelor Thesis: Phishing Warning Design",
    summary:
      "An eye-tracking study with 16 participants on how email clients should warn about phishing.",
    description:
      "A mixed-methods study on enhancing user detection and response to phishing through visual warning design in email clients. Involved 16 participants over two weeks, integrating eye tracking and qualitative feedback to assess interactions with various phishing warning designs in Mozilla Thunderbird.",
    year: 2024,
    slug: "bachelor-thesis-project",
    image: "/projects/bachelor-thesis/bachelor.png",
    tags: ["JavaScript", "HTML/CSS", "User Studies", "Eye Tracking"],
    links: [
      { href: "https://github.com/yunuseyvz/Bachelorthesis_Phishing", icon: <Github className="h-4 w-4" />, type: "Source" },
      { href: "/bachelorthesis", icon: <Book className="h-4 w-4" />, type: "Read" },
    ],
    images: [
      { src: "/projects/bachelor-thesis/bachelor.png", alt: "Thunderbird showing a test email with a red phishing warning inside the message", width: 960, height: 540 },
      { src: "/projects/bachelor-thesis/phishing_example1.png", alt: "Two warning variants: one listing earlier greetings for comparison, one with a short text", width: 1010, height: 520 },
      { src: "/projects/bachelor-thesis/phishing_et.png", alt: "Scatter plot of average fixation duration per participant for warnings in the centre and at the side", width: 472, height: 363 },
    ],
    active: false,
    category: "university",
    subcategory: "Research & Thesis",
  },
  {
    id: 14,
    title: "Experimental Study on Short-Form Content",
    summary:
      "Does short-form video affect attention? An online Stroop test and survey with 34 participants.",
    description:
      "An experimental study investigating the relationship between daily short-form content consumption (TikTok, Instagram Reels, YouTube Shorts) and attention span. Combined a self-developed online Stroop Test (25 trials measuring reaction time and accuracy for congruent/incongruent stimuli) with a follow-up survey on self-perceived concentration, mental fatigue, and stimulus overload. Analysis of N = 34 participants showed a moderate negative correlation between daily usage and Stroop accuracy (ρ = –0.313, p = 0.072), though not statistically significant. Conducted for the Scientific Work & Teaching module at LMU Munich.",
    year: 2025,
    slug: "wal-experimental-study-short-form-content",
    image: "/projects/wal/wal_poster.webp",
    tags: ["User Study", "Quantitative Research", "Stroop Test", "Survey Design", "Statistics"],
    links: [
      { href: "https://github.com/yunuseyvz/wal_stroop", icon: <Github className="h-4 w-4" />, type: "Source" },
      { href: "/wal-poster", icon: <FileText className="h-4 w-4" />, type: "Poster" },
    ],
    images: [
      { src: "/projects/wal/wal_poster.webp", alt: "German study poster on short-form content and attention", width: 1325, height: 1873 },
      { src: "/projects/wal/wal1.png", alt: "Welcome page of the online study explaining its three steps", width: 1077, height: 875 },
      { src: "/projects/wal/wal2.png", alt: "Instructions for the Stroop test with a correct and a wrong example", width: 865, height: 870 },
    ],
    active: false,
    category: "university",
    subcategory: "Research & Thesis",
  },
];

export function getProjects(): Project[] {
  return PROJECTS;
}

export function getProject(id: number): Project | undefined {
  return PROJECTS.find(project => project.id === id);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find(project => project.slug === slug);
}

export function getProjectsByCategory(category: ProjectCategory): Project[] {
  return PROJECTS.filter((p) => p.category === category);
}

export function getSubcategories(category: ProjectCategory): string[] {
  const subs = new Set<string>();
  PROJECTS.filter((p) => p.category === category).forEach((p) => subs.add(p.subcategory));
  return Array.from(subs);
}

export function getAllSubcategories(): string[] {
  const subs = new Set<string>();
  PROJECTS.forEach((p) => subs.add(p.subcategory));
  return Array.from(subs);
}

export const SUBCATEGORY_META: Record<string, { icon: string; color: string; bg: string; border: string }> = {
  "Software Development": {
    icon: "code",
    color: "text-sky-600 dark:text-sky-400",
    bg: "bg-sky-500/5 dark:bg-sky-400/5",
    border: "border-sky-500/20 dark:border-sky-400/20",
  },
  "Experience Design & Prototyping": {
    icon: "pen",
    color: "text-pink-600 dark:text-pink-400",
    bg: "bg-pink-500/5 dark:bg-pink-400/5",
    border: "border-pink-500/20 dark:border-pink-400/20",
  },
  "Research & Thesis": {
    icon: "book",
    color: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-500/5 dark:bg-amber-400/5",
    border: "border-amber-500/20 dark:border-amber-400/20",
  },
};

/* ═══════════════════════════════════════════════════════════════
   DISCIPLINES — the two worlds I work between: design & code.
   Each subcategory maps onto one discipline so the projects page
   can tell the HCI ↔ software engineering story.
   ═══════════════════════════════════════════════════════════════ */

export type Discipline = "design" | "engineering";

/** Which world each subcategory belongs to. */
export const DISCIPLINE_OF_SUBCATEGORY: Record<string, Discipline> = {
  "Software Development": "engineering",
  "Experience Design & Prototyping": "design",
  "Research & Thesis": "design",
};

export function getDiscipline(subcategory: string): Discipline {
  return DISCIPLINE_OF_SUBCATEGORY[subcategory] ?? "engineering";
}

export interface DisciplineMeta {
  id: Discipline;
  /** small uppercase eyebrow */
  kicker: string;
  /** human-readable title */
  label: string;
  /** one-line description / voice */
  tagline: string;
  /** path-style label used in the engineering "terminal" header */
  path: string;
  icon: "pen" | "code";
  accent: string;
  accentSoft: string;
  dot: string;
  ring: string;
  border: string;
  surface: string;
  glow: string;
  /** ordered subcategories shown inside this world */
  order: string[];
}

export const DISCIPLINE_META: Record<Discipline, DisciplineMeta> = {
  design: {
    id: "design",
    kicker: "the human side",
    label: "Design & Prototyping",
    tagline: "Research, interaction design, and high-fidelity prototypes — where I figure out what to build and why.",
    path: "~/craft",
    icon: "pen",
    accent: "text-pink-600 dark:text-pink-400",
    accentSoft: "text-pink-600/70 dark:text-pink-400/70",
    dot: "bg-pink-500 dark:bg-pink-400",
    ring: "ring-pink-500/30 dark:ring-pink-400/30",
    border: "border-pink-500/25 dark:border-pink-400/25",
    surface: "bg-pink-500/[0.04] dark:bg-pink-400/[0.05]",
    glow: "group-hover/card:shadow-pink-500/10",
    order: ["Experience Design & Prototyping", "Research & Thesis"],
  },
  engineering: {
    id: "engineering",
    kicker: "the machine side",
    label: "Software Development",
    tagline: "Full-stack apps, tools, and games — where I turn ideas into shipped, self-hosted software.",
    path: "~/code",
    icon: "code",
    accent: "text-cyan-600 dark:text-cyan-400",
    accentSoft: "text-cyan-600/70 dark:text-cyan-400/70",
    dot: "bg-cyan-500 dark:bg-cyan-400",
    ring: "ring-cyan-500/30 dark:ring-cyan-400/30",
    border: "border-cyan-500/25 dark:border-cyan-400/25",
    surface: "bg-cyan-500/[0.04] dark:bg-cyan-400/[0.05]",
    glow: "group-hover/card:shadow-cyan-500/10",
    order: ["Software Development"],
  },
};

export function getProjectsByDiscipline(discipline: Discipline): Project[] {
  return PROJECTS.filter((p) => getDiscipline(p.subcategory) === discipline);
}

/**
 * Pick a source-file extension that fits a project's primary technology,
 * used for the "code window" title bar on engineering cards.
 * Order matters: earlier matches win.
 */
const EXTENSION_RULES: { match: string[]; ext: string }[] = [
  { match: ["C#", "Unity"], ext: "cs" },
  { match: ["Java", "JavaFX"], ext: "java" },
  { match: ["C/C++", "C++"], ext: "cpp" },
  { match: ["Python"], ext: "py" },
  { match: ["Next.js", "TypeScript", "React Native"], ext: "tsx" },
  { match: ["TypeScript"], ext: "ts" },
  { match: ["React", "JavaScript", "Express.js", "Boardgame.io"], ext: "jsx" },
  { match: ["HTML/CSS"], ext: "html" },
];

export function getFileExtension(project: Pick<Project, "tags">): string {
  const tags = project.tags ?? [];
  for (const rule of EXTENSION_RULES) {
    if (rule.match.some((m) => tags.includes(m))) return rule.ext;
  }
  return "tsx";
}

/** Slug-like base filename derived from a project title (part before a dash). */
export function getFileBaseName(title: string): string {
  const base = title.split(/[—–-]/)[0].trim() || title;
  return base
    .toLowerCase()
    .replace(/\.[a-z]{2,}$/i, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Full "filename.ext" used in the engineering window/card title bars. */
export function getProjectFileName(project: Pick<Project, "title" | "tags">): string {
  return `${getFileBaseName(project.title)}.${getFileExtension(project)}`;
}
