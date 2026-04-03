import { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  BatteryFull,
  Briefcase,
  ChevronRight,
  Code2,
  Download,
  FileText,
  Gamepad2,
  GraduationCap,
  Mail,
  Search,
  Sparkles,
  UserRound,
  Wifi,
} from "lucide-react";

import MacOSDock from "@/components/ui/mac-os-dock";
import { cn } from "@/lib/utils";

import finderIcon from "../../assets/apple-icons/finder.png";
import folderIcon from "../../assets/apple-icons/folder-cherry.svg";
import folderOpenIcon from "../../assets/apple-icons/folder-cherry-open.svg";
import gameCenterIcon from "../../assets/apple-icons/game-center.png";
import mailIcon from "../../assets/apple-icons/mail.png";
import photosIcon from "../../assets/apple-icons/photos.png";
import previewIcon from "../../assets/apple-icons/preview.png";
import terminalIcon from "../../assets/apple-icons/terminal.png";
import textFileIcon from "../../assets/apple-icons/text.png";
import trashFullIcon from "../../assets/apple-icons/trash-full.png";
import altPortraitImage from "../../../assets/6D944532-DE73-4D81-8324-64EE3DB41EC2.JPG";
import chatGptWallpaper from "../../../assets/ChatGPT Image Apr 2, 2026, 11_52_31 PM.png";
import portraitImage from "../../../assets/F4B8D91D-7D79-473A-B173-A8EE6F05A83D.JPG";
import secondaryPortraitImage from "../../../assets/BB36BF6A-2C1A-4690-AAE3-50EA1292CB88.JPG";
import profilePdf from "../../../assets/Profile.pdf";
import projectEditorialImage from "../../../assets/project-editorial.png";
import projectPlannerImage from "../../../assets/project-planner.png";
import projectSentinelImage from "../../../assets/project-sentinel.png";

const transitionEase = [0.22, 1, 0.36, 1];
const desktopMargin = 18;
const menuBarHeight = 42;
const dockReserve = 110;

const projectCards = [
  {
    id: "sentinel",
    title: "Sentinel Studio",
    category: "Cybersecurity Dashboard",
    description:
      "A calm, signal-first security interface with hierarchy that feels crisp instead of chaotic.",
    image: projectSentinelImage,
    tags: ["dashboard", "security", "ui systems"],
  },
  {
    id: "planner",
    title: "North Star Planner",
    category: "Student Productivity App",
    description:
      "A study planner designed around clear routines, soft structure, and daily focus.",
    image: projectPlannerImage,
    tags: ["productivity", "planner", "student app"],
  },
  {
    id: "editorial",
    title: "Editorial Self",
    category: "Portfolio Direction",
    description:
      "An exploration of how code, composition, and personal narrative can feel intentional together.",
    image: projectEditorialImage,
    tags: ["portfolio", "editorial", "creative tech"],
  },
];

const photoLibrary = [
  {
    id: "portrait-night",
    title: "City Lights",
    caption: "Portraits with a cleaner, editorial mood.",
    image: portraitImage,
  },
  {
    id: "portrait-soft",
    title: "Soft Focus",
    caption: "A softer portrait with warmer tones and daylight.",
    image: altPortraitImage,
  },
  {
    id: "portrait-detail",
    title: "Close Study",
    caption: "A closer crop that feels more personal and direct.",
    image: secondaryPortraitImage,
  },
  {
    id: "planner-shot",
    title: "Planner Preview",
    caption: "A project screen from North Star Planner.",
    image: projectPlannerImage,
  },
];

const terminalFileContents = {
  "bio.txt": [
    "Nivedita Gulia",
    "Incoming computer science student with a strong interest in thoughtful systems,",
    "cybersecurity, design clarity, and building work that feels polished and useful.",
  ],
  "values.md": [
    "# values",
    "- clarity over noise",
    "- strong systems over quick hacks",
    "- warm leadership over empty polish",
    "- visual taste that supports usability",
  ],
  "focus.txt": [
    "currently learning: python, cybersecurity, interface systems, and problem solving",
  ],
  "links.txt": [
    "email: hello@niveditagulia.dev",
    "linkedin: linkedin.com/in/nivedita-gulia",
  ],
  "terminal-guide.txt": [
    "Try: hello, who are you, impress me, open projects, open cv",
    "Built-ins still work: help, ls, cat bio.txt, photos, trash, easter_eggs",
    "If you flirt with the terminal, expect a polished rejection.",
  ],
};

const trashFiles = [
  {
    id: "trash-passwords",
    label: "passwords.txt",
    message:
      "Absolutely not. PS don't store your passwords in a .txt file like EVER.",
  },
  {
    id: "trash-journal",
    label: "journal_2020-2022.txt",
    message: "Nope. Nope. Nope.",
  },
  {
    id: "trash-bank",
    label: "bank_transactions_2021.csv",
    message: "Financial data is not part of the portfolio.",
  },
  {
    id: "trash-roi",
    label: "side_projects_roi.csv",
    message: "Some metrics hurt more than they help.",
  },
];

const mailThreads = [
  {
    subject: "Thoughtful and disciplined",
    sender: "Mentor",
    preview:
      "Nivedita brings real structure to her work and strong instincts around clarity.",
    body:
      "Nivedita has a calm, strategic way of thinking that makes her stand out. She combines initiative, visual judgment, and a clear process, which makes collaboration easy and her work feel considered from the start.",
  },
  {
    subject: "Strong systems mindset",
    sender: "Teacher",
    preview:
      "She consistently approaches work with patience, rigor, and a builder's mindset.",
    body:
      "Whether she is leading students, working through technical ideas, or refining a presentation, she brings the same strengths: composure, ambition, and attention to structure. She thinks in systems, not just tasks.",
  },
  {
    subject: "Creative and reliable",
    sender: "Club Team",
    preview:
      "She brings energy without losing focus, and her taste is matched by follow-through.",
    body:
      "Nivedita contributes both ideas and execution. She cares about how things work and how they feel, which is rare. That balance of reliability and creative instinct gives her work real presence.",
  },
];

const dockApps = [
  { id: "finder", name: "Finder", icon: finderIcon },
  { id: "terminal", name: "Terminal", icon: terminalIcon },
  { id: "mail", name: "Mail", icon: mailIcon },
  { id: "photos", name: "Photos", icon: photosIcon },
  { id: "projects", name: "Projects", icon: folderIcon },
  { id: "cv", name: "Preview", icon: previewIcon },
  { id: "minesweeper", name: "Playground", icon: gameCenterIcon },
  { id: "trash", name: "Trash", icon: trashFullIcon },
];

const windowRegistry = {
  finder: {
    title: "Finder",
    subtitle: "Portfolio Home",
    minWidth: 940,
    minHeight: 560,
    closable: true,
    minimizable: false,
  },
  about: {
    title: "About Me",
    subtitle: "Profile Document",
    minWidth: 560,
    minHeight: 470,
  },
  projects: {
    title: "Projects",
    subtitle: "Project Browser",
    minWidth: 760,
    minHeight: 540,
  },
  skills: {
    title: "Skills",
    subtitle: "Capability Board",
    minWidth: 620,
    minHeight: 460,
  },
  leadership: {
    title: "Leadership",
    subtitle: "Notes",
    minWidth: 560,
    minHeight: 420,
  },
  contact: {
    title: "Contact",
    subtitle: "Contact Card",
    minWidth: 460,
    minHeight: 360,
  },
  terminal: {
    title: "Terminal",
    subtitle: "Portfolio CLI",
    minWidth: 540,
    minHeight: 360,
  },
  mail: {
    title: "Mail",
    subtitle: "Testimonials",
    minWidth: 720,
    minHeight: 520,
  },
  photos: {
    title: "Photos",
    subtitle: "Library",
    minWidth: 760,
    minHeight: 540,
  },
  cv: {
    title: "Preview",
    subtitle: "cv.pdf",
    minWidth: 780,
    minHeight: 620,
  },
  minesweeper: {
    title: "Charm Match",
    subtitle: "Playground",
    minWidth: 430,
    minHeight: 520,
  },
  trash: {
    title: "Trash",
    subtitle: "Recently Discarded",
    minWidth: 360,
    minHeight: 320,
  },
};

const finderNodes = {
  root: {
    id: "root",
    kind: "folder",
    label: "Nivedita",
    description: "Portfolio desktop home.",
    children: [
      "about-folder",
      "projects-folder",
      "skills-folder",
      "leadership-folder",
      "contact-folder",
      "photos-library",
      "cv-file",
      "playground-folder",
    ],
  },
  "about-folder": {
    id: "about-folder",
    kind: "folder",
    label: "About Me",
    description: "Profile, values, and direction.",
    children: ["bio-file", "values-file", "focus-file"],
    tags: ["profile", "story", "identity"],
  },
  "bio-file": {
    id: "bio-file",
    kind: "file",
    fileType: "text",
    label: "bio.txt",
    description: "A clear introduction to who I am and what I care about.",
    windowId: "about",
  },
  "values-file": {
    id: "values-file",
    kind: "file",
    fileType: "markdown",
    label: "values.md",
    description: "The principles behind how I lead, build, and learn.",
    windowId: "about",
  },
  "focus-file": {
    id: "focus-file",
    kind: "file",
    fileType: "text",
    label: "focus.txt",
    description: "A snapshot of what I am currently learning and building.",
    windowId: "skills",
  },
  "projects-folder": {
    id: "projects-folder",
    kind: "folder",
    label: "Projects",
    description: "Selected work in product, design, and technical systems.",
    children: ["sentinel-project", "planner-project", "editorial-project"],
    tags: ["portfolio", "selected work"],
  },
  "sentinel-project": {
    id: "sentinel-project",
    kind: "project",
    label: "Sentinel Studio.project",
    description: "Cybersecurity dashboard concept with calm, signal-first UX.",
    windowId: "projects",
    image: projectSentinelImage,
    tags: ["cybersecurity", "dashboard"],
  },
  "planner-project": {
    id: "planner-project",
    kind: "project",
    label: "North Star Planner.project",
    description: "A student planner designed around consistency, clarity, and focus.",
    windowId: "projects",
    image: projectPlannerImage,
    tags: ["productivity", "planner"],
  },
  "editorial-project": {
    id: "editorial-project",
    kind: "project",
    label: "Editorial Self.project",
    description: "A portfolio concept where layout, code, and narrative all matter.",
    windowId: "projects",
    image: projectEditorialImage,
    tags: ["portfolio", "editorial"],
  },
  "skills-folder": {
    id: "skills-folder",
    kind: "folder",
    label: "Skills",
    description: "Coding, design, and strategy working together.",
    children: ["coding-file", "design-file", "strategy-file"],
    tags: ["systems", "design", "strategy"],
  },
  "coding-file": {
    id: "coding-file",
    kind: "file",
    fileType: "text",
    label: "coding.txt",
    description: "Python, CS foundations, and cybersecurity curiosity.",
    windowId: "skills",
  },
  "design-file": {
    id: "design-file",
    kind: "file",
    fileType: "text",
    label: "design.txt",
    description: "UI/UX, hierarchy, composition, and digital polish.",
    windowId: "skills",
  },
  "strategy-file": {
    id: "strategy-file",
    kind: "file",
    fileType: "text",
    label: "strategy.txt",
    description: "Leadership, momentum building, and thinking a few moves ahead.",
    windowId: "skills",
  },
  "leadership-folder": {
    id: "leadership-folder",
    kind: "folder",
    label: "Leadership",
    description: "Clubs, initiative, and the way I build communities.",
    children: ["chess-note", "science-note", "competition-note"],
    tags: ["clubs", "leadership"],
  },
  "chess-note": {
    id: "chess-note",
    kind: "file",
    fileType: "note",
    label: "chess-club.note",
    description: "Founder of a strategy-focused student community.",
    windowId: "leadership",
  },
  "science-note": {
    id: "science-note",
    kind: "file",
    fileType: "note",
    label: "science-club.note",
    description: "Director helping make STEM feel energized and collaborative.",
    windowId: "leadership",
  },
  "competition-note": {
    id: "competition-note",
    kind: "file",
    fileType: "note",
    label: "competitive-chess.note",
    description: "Pattern recognition, patience, and composed decision making.",
    windowId: "leadership",
  },
  "contact-folder": {
    id: "contact-folder",
    kind: "folder",
    label: "Contact",
    description: "Direct ways to connect and collaborate.",
    children: ["contact-card", "testimonials-mailbox", "links-file"],
    tags: ["email", "reach out"],
  },
  "photos-library": {
    id: "photos-library",
    kind: "photos",
    label: "photos.library",
    description: "A small gallery with portraits and project snapshots.",
    windowId: "photos",
    tags: ["gallery", "portraits", "snapshots"],
  },
  "contact-card": {
    id: "contact-card",
    kind: "file",
    fileType: "card",
    label: "contact.card",
    description: "Email, links, and collaboration info.",
    windowId: "contact",
  },
  "testimonials-mailbox": {
    id: "testimonials-mailbox",
    kind: "mailbox",
    label: "testimonials.mailbox",
    description: "Messages from mentors and collaborators.",
    windowId: "mail",
  },
  "links-file": {
    id: "links-file",
    kind: "file",
    fileType: "text",
    label: "links.txt",
    description: "Quick links and professional contact points.",
    windowId: "contact",
  },
  "cv-file": {
    id: "cv-file",
    kind: "pdf",
    label: "cv.pdf",
    description: "Preview and download the full resume.",
    windowId: "cv",
  },
  "playground-folder": {
    id: "playground-folder",
    kind: "folder",
    label: "Playground",
    description: "Smaller experiments, playful extras, and hidden details.",
    children: ["terminal-guide", "minesweeper-app"],
    tags: ["fun", "extras"],
  },
  "terminal-guide": {
    id: "terminal-guide",
    kind: "file",
    fileType: "text",
    label: "terminal-guide.txt",
    description: "Use simple commands to open parts of the portfolio.",
    windowId: "terminal",
  },
  "minesweeper-app": {
    id: "minesweeper-app",
    kind: "app",
    label: "charm-match.app",
    description: "A softer memory game tucked inside the desktop.",
    windowId: "minesweeper",
  },
};

const desktopShortcuts = [
  {
    id: "about-folder",
    positionClassName: "left-8 top-24 xl:left-10 xl:top-28",
  },
  {
    id: "projects-folder",
    positionClassName: "left-8 top-[39%] -translate-y-1/2 xl:left-10",
  },
  {
    id: "photos-library",
    positionClassName: "left-8 bottom-48 xl:left-10",
  },
  {
    id: "cv-file",
    positionClassName: "right-8 top-24 xl:right-10 xl:top-28",
  },
  {
    id: "contact-folder",
    positionClassName: "right-8 bottom-48 xl:right-10",
  },
];

const finderSidebarGroups = [
  {
    label: "Favorites",
    items: [
      { nodeId: "root", label: "Home", icon: Sparkles },
      { nodeId: "about-folder", label: "About Me", icon: UserRound },
      { nodeId: "projects-folder", label: "Projects", icon: Briefcase },
      { nodeId: "skills-folder", label: "Skills", icon: Code2 },
      { nodeId: "leadership-folder", label: "Leadership", icon: GraduationCap },
      { nodeId: "contact-folder", label: "Contact", icon: Mail },
    ],
  },
  {
    label: "Quick Files",
    items: [
      { nodeId: "cv-file", label: "cv.pdf", icon: FileText },
      { nodeId: "photos-library", label: "Photos", icon: Sparkles },
      { nodeId: "testimonials-mailbox", label: "Mail", icon: Mail },
      { nodeId: "playground-folder", label: "Playground", icon: Gamepad2 },
    ],
  },
];

const terminalAliasMap = {
  about: "about",
  projects: "projects",
  skills: "skills",
  leadership: "leadership",
  contact: "contact",
  mail: "mail",
  email: "mail",
  cv: "cv",
  resume: "cv",
  finder: "finder",
  minesweeper: "minesweeper",
  playground: "minesweeper",
  charm: "minesweeper",
  tetris: "minesweeper",
  photos: "photos",
  trash: "trash",
  "about me": "about",
  "cv.pdf": "cv",
};

const terminalPromptLabel = "nivedita@portfolio:~$";
const terminalGreetingCommands = ["hi", "hello", "hey", "sup", "yo"];
const terminalHelpCommands = ["help", "commands", "what can i do", "menu"];
const terminalIdentityCommands = [
  "who are you",
  "what are you",
  "introduce yourself",
];
const terminalExitCommands = ["exit", "quit", "close", "bye"];
const terminalSudoCommands = ["sudo", "sudo rm -rf /", "hack", "root", "admin"];
const terminalDogCommands = ["dog", "puppy", "pet", "poodle"];
const terminalImpressCommands = ["impress me", "wow me", "show me something cool"];
const terminalFlirtPhrases = [
  "i love you",
  "love you",
  "do you love me",
  "marry me",
  "date me",
  "be my girlfriend",
  "go out with me",
  "you're cute",
  "you're hot",
  "kiss me",
  "i want you",
  "are you single",
  "can i take you out",
  "will you be mine",
  "you're beautiful",
];

const terminalGreetingResponses = [
  "hi :)",
  "hey, welcome in",
  "hello hello",
  "you found the terminal",
  "hey. type carefully.",
];

const terminalHelpResponses = [
  "try being curious.",
  "explore a little.",
  "you're in CS. investigate.",
  "start with hello, help, who are you, or impress me.",
  "not everything is listed. that's the point.",
];

const terminalIdentityResponses = [
  "I'm the quietest part of the portfolio.",
  "an interactive corner of Nivedita's world.",
  "part terminal, part personality test.",
  "I'm here to see if you explore or just scroll.",
];

const terminalExitResponses = [
  "you can leave, but the site stays iconic.",
  "session ended. taste remains.",
  "leaving already?",
  "bye. be interesting.",
];

const terminalSudoResponses = [
  "nice try. no root access here.",
  "permission denied.",
  "absolutely not.",
  "this is a portfolio, not a vulnerability.",
  "access level: not yours.",
];

const terminalDogResponses = [
  "she runs this site. i just work here.",
  "management is fluffy.",
  "the dog has final approval.",
  "yes, she knows she's the star.",
];

const terminalImpressResponses = [
  "scroll.",
  "keep exploring.",
  "the best part is never the first screen.",
  "impress yourself first.",
  "open the work section.",
];

const terminalVResponses = [
  "always.",
  "obviously.",
  "only.",
  "without question.",
];

const terminalVQuestionResponses = [
  "someone you don't need to compete with.",
  "classified information.",
  "top secret.",
  "need-to-know basis.",
  "the blueprint.",
  "not public data.",
  "you wouldn't get it.",
  "the only exception.",
];

const terminalFallbackResponses = [
  "unknown command. try curiosity.",
  "no match found. maybe try again, prettier.",
  "that command does not exist in this universe.",
  "unrecognized. but points for effort.",
  "try help, or type something more interesting.",
];

const terminalLoveModeResponses = [
  "love mode enabled. tastefully, obviously.",
  "love mode on. keep it elegant.",
  "soft launch complete. hearts permitted.",
  "love mode, but make it curated.",
];

const terminalLoveModeActiveResponses = [
  "love mode is already on. don't overstyle it.",
  "still in love mode. breathe.",
  "already active. subtlety matters.",
];

const terminalLoveModeOffResponses = [
  "love mode off. composure restored.",
  "back to standard operating elegance.",
];

const terminalFlirtResponsesByTier = {
  1: [
    "hmm... bold of you. too bad i only love V.",
    "aww... that's sweet. too bad i only love V.",
    "i'm flattered, but my heart belongs to V.",
    "cute. unfortunately, V got here first.",
  ],
  2: [
    "you're smooth... but not smoother than V.",
    "still not V though.",
    "nice try. V already won.",
    "i appreciate the confidence. still, only V.",
  ],
  3: [
    "okay this is getting embarrassing. V still clears.",
    "romantic detected. wrong target.",
    "this terminal is taken. very taken.",
    "application rejected. V supremacy.",
  ],
  4: [
    "i'm going to pretend this didn't happen.",
    "sorry, this heart is V-locked.",
    "we're past flirting and into denial.",
    "shutting this down gently. only V.",
  ],
};

const normalizeTerminalInput = (value) =>
  value
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\s+/g, " ")
    .trim();

const sanitizeTerminalInput = (value) =>
  normalizeTerminalInput(value).replace(/[!?.,]/g, "");

const matchesPhraseGroup = (input, phrases) =>
  phrases.some((phrase) => input === phrase || input.includes(phrase));

const matchesExactCommand = (input, commands) =>
  commands.some((command) => input === command);

const pickRandom = (items) => items[Math.floor(Math.random() * items.length)];

const getFinderNodeKindLabel = (node) => {
  switch (node.kind) {
    case "folder":
      return "Folder";
    case "project":
      return "Project";
    case "photos":
      return "Photos Library";
    case "mailbox":
      return "Mailbox";
    case "pdf":
      return "PDF";
    case "app":
      return "Application";
    default:
      if (node.fileType === "markdown") return "Markdown";
      if (node.fileType === "note") return "Note";
      if (node.fileType === "card") return "Card";
      return "Text Document";
  }
};

const getFinderNodeMeta = (node) => {
  if ((node.tags ?? []).length) {
    return node.tags.join(" • ");
  }

  if (node.kind === "folder") {
    return `${getFinderChildren(node.id).length} items`;
  }

  return node.description;
};

const isFlirtInput = (input) => {
  if (matchesPhraseGroup(input, terminalFlirtPhrases)) {
    return true;
  }

  return [
    /love\s+(?:you|me)\b/,
    /\bmarry\s+me\b/,
    /\bdate\s+me\b/,
    /\bbe\s+my\s+girlfriend\b/,
    /\bgo\s+out\s+with\s+me\b/,
    /\byou(?:'re)?\s+(?:cute|hot|beautiful)\b/,
    /\bkiss\s+me\b/,
    /\bi\s+want\s+you\b/,
    /\bare\s+you\s+single\b/,
    /\btake\s+me?\s*out\b/,
    /\bwill\s+you\s+be\s+mine\b/,
  ].some((pattern) => pattern.test(input));
};

const isVQuestionInput = (input) =>
  /\b(?:who|what)\b.*\bv\b/.test(input) ||
  input.includes("tell me about v");

const isGreetingInput = (input) =>
  terminalGreetingCommands.some(
    (command) => input === command || input.startsWith(`${command} `),
  );

const isHelpInput = (input) => matchesPhraseGroup(input, terminalHelpCommands);

const isIdentityInput = (input) =>
  matchesPhraseGroup(input, terminalIdentityCommands);

const isExitInput = (input) => matchesExactCommand(input, terminalExitCommands);

const isSudoInput = (input) =>
  matchesPhraseGroup(input, terminalSudoCommands) || input.startsWith("sudo ");

const isDogInput = (input) =>
  terminalDogCommands.some((command) =>
    new RegExp(`(^|\\s)${command}(\\s|$)`).test(input),
  );

const isImpressInput = (input) =>
  matchesPhraseGroup(input, terminalImpressCommands);

const resizeHandles = [
  { direction: "top", className: "left-5 right-5 top-0 h-2 cursor-ns-resize" },
  { direction: "right", className: "right-0 top-5 bottom-5 w-2 cursor-ew-resize" },
  { direction: "bottom", className: "bottom-0 left-5 right-5 h-2 cursor-ns-resize" },
  { direction: "left", className: "left-0 top-5 bottom-5 w-2 cursor-ew-resize" },
  {
    direction: "top-left",
    className: "left-0 top-0 h-4 w-4 cursor-nwse-resize",
  },
  {
    direction: "top-right",
    className: "right-0 top-0 h-4 w-4 cursor-nesw-resize",
  },
  {
    direction: "bottom-right",
    className: "bottom-0 right-0 h-4 w-4 cursor-nwse-resize",
  },
  {
    direction: "bottom-left",
    className: "bottom-0 left-0 h-4 w-4 cursor-nesw-resize",
  },
];

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const getDesktopViewport = () => {
  if (typeof window === "undefined") {
    return { width: 1440, height: 860 };
  }

  return {
    width: window.innerWidth,
    height: window.innerHeight - menuBarHeight - dockReserve,
  };
};

const createDefaultBounds = (viewport = getDesktopViewport()) => {
  const compactDesktop = viewport.width < 1380;
  const fullWidth = viewport.width - 48;
  const fullHeight = viewport.height - 32;
  const finderWidth = compactDesktop
    ? fullWidth
    : Math.min(1320, viewport.width - 84);
  const finderHeight = compactDesktop
    ? fullHeight
    : Math.min(760, viewport.height - 28);

  return {
    finder: {
      x: Math.round((viewport.width - finderWidth) / 2),
      y: 18,
      width: finderWidth,
      height: finderHeight,
      minWidth: windowRegistry.finder.minWidth,
      minHeight: windowRegistry.finder.minHeight,
    },
    about: {
      x: compactDesktop ? 24 : 72,
      y: compactDesktop ? 20 : 76,
      width: compactDesktop ? fullWidth : 760,
      height: compactDesktop ? fullHeight : 620,
      minWidth: windowRegistry.about.minWidth,
      minHeight: windowRegistry.about.minHeight,
    },
    projects: {
      x: compactDesktop ? 24 : Math.max(180, viewport.width - 1080),
      y: compactDesktop ? 20 : 76,
      width: compactDesktop ? fullWidth : 1040,
      height: compactDesktop ? fullHeight : 700,
      minWidth: windowRegistry.projects.minWidth,
      minHeight: windowRegistry.projects.minHeight,
    },
    skills: {
      x: compactDesktop ? 24 : Math.max(220, viewport.width - 820),
      y: compactDesktop ? 20 : 92,
      width: compactDesktop ? fullWidth : 780,
      height: compactDesktop ? fullHeight : 580,
      minWidth: windowRegistry.skills.minWidth,
      minHeight: windowRegistry.skills.minHeight,
    },
    leadership: {
      x: compactDesktop ? 24 : 84,
      y: compactDesktop ? 20 : Math.max(120, viewport.height - 480),
      width: compactDesktop ? fullWidth : 720,
      height: compactDesktop ? fullHeight : 440,
      minWidth: windowRegistry.leadership.minWidth,
      minHeight: windowRegistry.leadership.minHeight,
    },
    contact: {
      x: compactDesktop ? 24 : Math.max(360, viewport.width - 620),
      y: compactDesktop ? 20 : Math.max(110, viewport.height - 430),
      width: compactDesktop ? fullWidth : 560,
      height: compactDesktop ? fullHeight : 410,
      minWidth: windowRegistry.contact.minWidth,
      minHeight: windowRegistry.contact.minHeight,
    },
    terminal: {
      x: compactDesktop ? 24 : Math.max(200, viewport.width - 820),
      y: compactDesktop ? 20 : 82,
      width: compactDesktop ? fullWidth : 760,
      height: compactDesktop ? fullHeight : 480,
      minWidth: windowRegistry.terminal.minWidth,
      minHeight: windowRegistry.terminal.minHeight,
    },
    mail: {
      x: compactDesktop ? 24 : Math.max(140, viewport.width - 980),
      y: compactDesktop ? 20 : 74,
      width: compactDesktop ? fullWidth : 940,
      height: compactDesktop ? fullHeight : 620,
      minWidth: windowRegistry.mail.minWidth,
      minHeight: windowRegistry.mail.minHeight,
    },
    photos: {
      x: compactDesktop ? 24 : Math.max(120, viewport.width - 1040),
      y: compactDesktop ? 20 : 72,
      width: compactDesktop ? fullWidth : 980,
      height: compactDesktop ? fullHeight : 680,
      minWidth: windowRegistry.photos.minWidth,
      minHeight: windowRegistry.photos.minHeight,
    },
    cv: {
      x: compactDesktop ? 24 : Math.round((viewport.width - 980) / 2),
      y: 20,
      width: compactDesktop ? fullWidth : 980,
      height: compactDesktop ? fullHeight : Math.min(760, viewport.height - 24),
      minWidth: windowRegistry.cv.minWidth,
      minHeight: windowRegistry.cv.minHeight,
    },
    minesweeper: {
      x: compactDesktop ? 24 : Math.max(360, viewport.width - 620),
      y: compactDesktop ? 20 : 92,
      width: compactDesktop ? fullWidth : 560,
      height: compactDesktop ? fullHeight : 620,
      minWidth: windowRegistry.minesweeper.minWidth,
      minHeight: windowRegistry.minesweeper.minHeight,
    },
    trash: {
      x: compactDesktop ? 24 : Math.max(320, viewport.width - 560),
      y: compactDesktop ? 20 : 120,
      width: compactDesktop ? fullWidth : 520,
      height: compactDesktop ? fullHeight : 440,
      minWidth: windowRegistry.trash.minWidth,
      minHeight: windowRegistry.trash.minHeight,
    },
  };
};

const clampBounds = (bounds, viewport) => {
  const width = clamp(
    bounds.width,
    bounds.minWidth,
    Math.max(bounds.minWidth, viewport.width - desktopMargin * 2),
  );
  const height = clamp(
    bounds.height,
    bounds.minHeight,
    Math.max(bounds.minHeight, viewport.height - desktopMargin * 2),
  );

  return {
    ...bounds,
    width,
    height,
    x: clamp(bounds.x, desktopMargin, viewport.width - width - desktopMargin),
    y: clamp(bounds.y, desktopMargin, viewport.height - height - desktopMargin),
  };
};

const calculateResizedBounds = (startBounds, direction, deltaX, deltaY, viewport) => {
  let nextX = startBounds.x;
  let nextY = startBounds.y;
  let nextWidth = startBounds.width;
  let nextHeight = startBounds.height;

  if (direction.includes("right")) {
    nextWidth = startBounds.width + deltaX;
  }

  if (direction.includes("bottom")) {
    nextHeight = startBounds.height + deltaY;
  }

  if (direction.includes("left")) {
    const maxLeft = startBounds.x + startBounds.width - startBounds.minWidth;
    nextX = clamp(startBounds.x + deltaX, desktopMargin, maxLeft);
    nextWidth = startBounds.width - (nextX - startBounds.x);
  }

  if (direction.includes("top")) {
    const maxTop = startBounds.y + startBounds.height - startBounds.minHeight;
    nextY = clamp(startBounds.y + deltaY, desktopMargin, maxTop);
    nextHeight = startBounds.height - (nextY - startBounds.y);
  }

  return clampBounds(
    {
      ...startBounds,
      x: nextX,
      y: nextY,
      width: nextWidth,
      height: nextHeight,
    },
    viewport,
  );
};

const getFinderNode = (nodeId) => finderNodes[nodeId];

const getFinderChildren = (nodeId) =>
  (getFinderNode(nodeId)?.children ?? [])
    .map((childId) => getFinderNode(childId))
    .filter(Boolean);

const findFinderPath = (targetId, currentId = "root", trail = ["root"]) => {
  if (currentId === targetId) {
    return trail;
  }

  const currentNode = getFinderNode(currentId);
  if (!currentNode?.children) {
    return null;
  }

  for (const childId of currentNode.children) {
    const childNode = getFinderNode(childId);
    if (!childNode) continue;

    if (childNode.id === targetId) {
      return [...trail, childId];
    }

    if (childNode.kind === "folder") {
      const nextPath = findFinderPath(targetId, childId, [...trail, childId]);
      if (nextPath) return nextPath;
    }
  }

  return null;
};

function DesktopItemArtwork({ kind, selected = false, compact = false }) {
  const isFolderLike = kind === "folder" || kind === "project";
  const iconSrc =
    isFolderLike
      ? selected
        ? folderOpenIcon
        : folderIcon
      : kind === "pdf"
        ? previewIcon
        : kind === "mailbox"
          ? mailIcon
          : kind === "photos"
            ? photosIcon
            : kind === "app"
              ? gameCenterIcon
              : textFileIcon;

  return (
    <div
      className={cn(
        "flex items-center justify-center",
        compact ? "h-16 w-16" : "h-20 w-20",
      )}
    >
        <img
        src={iconSrc}
        alt=""
        aria-hidden="true"
        className={cn(
          "select-none object-contain drop-shadow-[0_16px_28px_rgba(58,42,48,0.16)]",
          compact ? "h-12 w-12" : "h-[4.8rem] w-[4.8rem]",
          isFolderLike && !compact && "h-[4.9rem] w-[5.4rem]",
          isFolderLike && compact && "h-[3.2rem] w-[3.7rem]",
        )}
      />
    </div>
  );
}

function FinderTile({ node, selected, onSelect, onOpen }) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      onDoubleClick={onOpen}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "flex flex-col items-center gap-2 rounded-[1.1rem] border px-2 py-2.5 text-center transition-colors",
        selected
          ? "border-[#eed8e2] bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(255,245,250,0.92))] shadow-[0_12px_26px_rgba(110,78,92,0.08)]"
          : "border-transparent bg-transparent hover:bg-white/58",
      )}
    >
      <DesktopItemArtwork
        kind={node.kind === "folder" ? "folder" : node.kind}
        selected={selected}
        compact
      />
      <div>
        <p className="text-[0.92rem] font-semibold leading-5 text-[#2c2522] [overflow-wrap:anywhere]">
          {node.label}
        </p>
      </div>
    </motion.button>
  );
}

function FinderListRow({ node, selected, onSelect, onOpen }) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      onDoubleClick={onOpen}
      whileTap={{ scale: 0.995 }}
      className={cn(
        "grid w-full grid-cols-[minmax(0,1.35fr)_9rem_minmax(0,1fr)_5.5rem] items-center gap-4 border-b border-[#dfe2e8]/85 px-4 py-3 text-left transition-colors",
        selected
          ? "bg-[#dbe9ff] shadow-[inset_0_1px_0_rgba(255,255,255,0.72)]"
          : "bg-transparent hover:bg-white/68",
      )}
    >
      <div className="min-w-0 flex items-center gap-3">
        <DesktopItemArtwork
          kind={node.kind === "folder" ? "folder" : node.kind}
          selected={selected}
          compact
        />
        <div className="min-w-0">
          <p className="truncate text-[14px] font-semibold tracking-[-0.01em] text-[#202327]">
            {node.label}
          </p>
          <p className="truncate text-[12px] text-[#6e747c]">{node.description}</p>
        </div>
      </div>

      <p className="text-[12px] font-medium text-[#59616a]">
        {getFinderNodeKindLabel(node)}
      </p>

      <p className="truncate text-[12px] text-[#717781]">{getFinderNodeMeta(node)}</p>

      <div className="justify-self-end">
        <span
          className={cn(
            "inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em]",
            selected
              ? "bg-white/74 text-[#2a5fb8]"
              : "bg-[#eef1f6] text-[#737b85]",
          )}
        >
          {node.kind === "folder" ? "Browse" : node.windowId ? "Open" : "View"}
        </span>
      </div>
    </motion.button>
  );
}

function FinderPreviewPane({ previewNode, currentNode, onOpenWindow }) {
  if (!previewNode && currentNode.id === "root") {
    return (
      <aside className="border-l border-[#d9dde5] bg-[#f4f5f7] p-3.5">
        <div className="rounded-[1.35rem] border border-white/88 bg-[linear-gradient(180deg,#ffffff_0%,#f5f6f8_100%)] p-4 shadow-[0_18px_42px_rgba(31,37,45,0.06)]">
          <div className="relative overflow-hidden rounded-[1.25rem] bg-[linear-gradient(180deg,#f4ebe7_0%,#e8dde4_100%)]">
            <img
              src={portraitImage}
              alt="Portrait of Nivedita Gulia"
              className="h-36 w-full object-cover object-[center_36%]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.12),transparent_35%,rgba(20,18,19,0.12)_100%)]" />
          </div>

          <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#7d8490]">
            Quick Preview
          </p>
          <h2 className="font-editorial mt-2 text-[1.95rem] leading-[0.92] tracking-[-0.05em] text-[#171717]">
            Nivedita Gulia
          </h2>
          <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#7f8790]">
            Incoming computer science student
          </p>
          <p className="mt-3 text-[14px] leading-6 text-[#525862]">
            Code, design, and strategy with a calm systems mindset.
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {["python", "cybersecurity", "ux taste"].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#d6dce8] bg-[#f7f9fc] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#5e6772]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2">
            {[
              { label: "Open Projects", id: "projects" },
              { label: "Open Photos", id: "photos" },
              { label: "Open CV", id: "cv" },
              { label: "Open Contact", id: "contact" },
            ].map((action) => (
              <button
                key={action.id}
                type="button"
                onClick={() => onOpenWindow(action.id)}
                className="flex items-center justify-between rounded-[0.95rem] border border-[#d8dde6] bg-white px-3 py-2.5 text-[12px] font-semibold text-[#171717] transition-colors hover:bg-[#f7faff]"
              >
                {action.label}
                <ArrowUpRight className="h-4 w-4" />
              </button>
            ))}
          </div>
        </div>
      </aside>
    );
  }

  const node = previewNode ?? currentNode;
  const previewImage =
    node.id === "projects-folder"
      ? projectSentinelImage
      : node.id === "sentinel-project"
        ? projectSentinelImage
        : node.id === "planner-project"
          ? projectPlannerImage
          : node.id === "editorial-project"
            ? projectEditorialImage
            : node.id === "about-folder"
              ? secondaryPortraitImage
              : node.id === "photos-library"
                ? altPortraitImage
              : node.id === "contact-folder"
                ? altPortraitImage
                : null;

  return (
    <aside className="border-l border-[#d9dde5] bg-[#f4f5f7] p-3.5">
      <div className="rounded-[1.35rem] border border-white/88 bg-[linear-gradient(180deg,#ffffff_0%,#f5f6f8_100%)] p-4 shadow-[0_18px_42px_rgba(31,37,45,0.06)]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#7d8490]">
              {node.kind === "folder" ? "Folder Preview" : "Item Preview"}
            </p>
            <h3 className="mt-2 text-[1.15rem] font-semibold tracking-[-0.03em] text-[#171717]">
              {node.label}
            </h3>
          </div>
          <DesktopItemArtwork kind={node.kind === "folder" ? "folder" : node.kind} compact />
        </div>

        {previewImage ? (
          <div className="mt-4 overflow-hidden rounded-[1.15rem] border border-[#d7dbe3]">
            <img
              src={previewImage}
              alt={node.label}
              className="h-36 w-full object-cover object-center"
            />
          </div>
        ) : null}

        <p className="mt-4 text-[14px] leading-6 text-[#5c6470]">
          {node.description}
        </p>

        {(node.tags ?? []).length ? (
          <div className="mt-4 flex flex-wrap gap-2">
            {node.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#d6dce8] bg-[#f7f9fc] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#5f6771]"
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}

        {node.kind === "folder" ? (
          <div className="mt-5 border-t border-[#dde2ea] pt-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#838a95]">
              Inside This Folder
            </p>
            <div className="mt-3 space-y-2">
              {getFinderChildren(node.id).slice(0, 4).map((childNode) => (
                <div
                  key={childNode.id}
                  className="rounded-[0.95rem] border border-[#dce1e8] bg-white px-3 py-2 text-sm text-[#4d5560]"
                >
                  {childNode.label}
                </div>
              ))}
            </div>
          </div>
        ) : node.windowId ? (
          <button
            type="button"
            onClick={() => onOpenWindow(node.windowId)}
            className="mt-5 flex w-full items-center justify-between rounded-[1rem] border border-[#d8dde6] bg-white px-4 py-3 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#f7faff]"
          >
            Open {windowRegistry[node.windowId]?.title ?? "Item"}
            <ArrowUpRight className="h-4 w-4" />
          </button>
        ) : null}
      </div>
    </aside>
  );
}

function FinderWindowContent({
  compact = false,
  finderPath,
  finderSelectionId,
  onNavigateFinder,
  onSelectFinderItem,
  onOpenFinderItem,
  onOpenWindow,
}) {
  const [finderView, setFinderView] = useState("list");
  const currentNodeId = finderPath[finderPath.length - 1];
  const currentNode = getFinderNode(currentNodeId);
  const currentChildren = getFinderChildren(currentNodeId);
  const selectedNode =
    finderSelectionId && currentChildren.some((node) => node.id === finderSelectionId)
      ? getFinderNode(finderSelectionId)
      : null;
  const breadcrumbNodes = finderPath.map((nodeId) => getFinderNode(nodeId));
  const breadcrumbLabel =
    currentNode.id === "root" ? "Recents" : currentNode.label;

  return (
    <div className="flex h-full min-h-0 flex-col bg-[#f0f2f5]">
      <div className="border-b border-[#d7dbe2] bg-[linear-gradient(180deg,rgba(249,250,252,0.98),rgba(241,243,246,0.94))]">
        <div className="flex h-12 items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 rounded-[0.9rem] border border-[#d8dde5] bg-white/82 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.88)]">
              <button
                type="button"
                onClick={() => onNavigateFinder(finderPath[finderPath.length - 2] ?? "root")}
                disabled={finderPath.length <= 1}
                className={cn(
                  "inline-flex h-7 w-7 items-center justify-center rounded-[0.7rem] transition-colors",
                  finderPath.length <= 1
                    ? "text-[#b0b6bf]"
                    : "text-[#4f5660] hover:bg-[#eef2f8]",
                )}
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                disabled
                className="inline-flex h-7 w-7 items-center justify-center rounded-[0.7rem] text-[#c2c7d0]"
              >
                <ArrowLeft className="h-4 w-4 rotate-180" />
              </button>
            </div>

            {!compact ? (
              <div className="flex items-center gap-1 rounded-[0.9rem] border border-[#d8dde5] bg-white/82 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.88)]">
                {[
                  { id: "list", label: "List" },
                  { id: "grid", label: "Icons" },
                ].map((view) => (
                  <button
                    key={view.id}
                    type="button"
                    onClick={() => setFinderView(view.id)}
                    className={cn(
                      "rounded-[0.7rem] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors",
                      finderView === view.id
                        ? "bg-[#e5eefc] text-[#215eb3]"
                        : "text-[#6f7680] hover:bg-[#f2f5fa]",
                    )}
                  >
                    {view.label}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <div className="hidden min-w-0 items-center justify-center md:flex">
            <div className="rounded-full bg-white/74 px-4 py-1.5 text-sm font-semibold tracking-[-0.01em] text-[#2b3036] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
              {breadcrumbLabel}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-[0.95rem] border border-[#d8dde5] bg-white/86 px-3 py-1.5 text-sm text-[#7b828b] shadow-[0_10px_24px_rgba(55,61,71,0.05)]">
              <Search className="h-4 w-4" />
              <span className="hidden sm:inline">Search</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-white/70 px-4 py-2">
          <div className="min-w-0 flex flex-wrap items-center gap-1 text-[12px] font-semibold text-[#58606a]">
            {breadcrumbNodes.map((node, index) => (
              <div key={node.id} className="flex items-center gap-1">
                {index > 0 ? <ChevronRight className="h-3.5 w-3.5 text-[#98a1ad]" /> : null}
                <button
                  type="button"
                  onClick={() => onNavigateFinder(node.id)}
                  className={cn(
                    "rounded-full px-2.5 py-1 transition-colors",
                    index === breadcrumbNodes.length - 1
                      ? "bg-white/90 text-[#1f2328] shadow-[0_6px_14px_rgba(55,61,71,0.05)]"
                      : "hover:bg-white/62",
                  )}
                >
                  {index === 0 ? "Home" : node.label}
                </button>
              </div>
            ))}
          </div>

          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8a919b]">
            {currentChildren.length} items
          </p>
        </div>
      </div>

      <div
        className={cn(
          "min-h-0 flex-1",
          compact
            ? "flex flex-col overflow-auto"
            : "grid grid-cols-[14rem_minmax(0,1fr)_19rem]",
        )}
      >
        <aside
          className={cn(
            "border-r border-[#d8dce4] bg-[linear-gradient(180deg,#f7f8fa_0%,#eceff4_100%)]",
            compact ? "border-r-0 border-b px-4 py-4" : "p-4",
          )}
        >
          {compact ? (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {finderSidebarGroups.flatMap((group) => group.items).map((item) => {
                const node = getFinderNode(item.nodeId);
                const active =
                  finderPath.includes(item.nodeId) || finderSelectionId === item.nodeId;
                return (
                  <button
                    key={item.nodeId}
                    type="button"
                    onClick={() => {
                      if (node.kind === "folder") {
                        onNavigateFinder(node.id);
                      } else if (node.windowId) {
                        onOpenWindow(node.windowId);
                      }
                    }}
                    className={cn(
                      "whitespace-nowrap rounded-full border px-3 py-2 text-xs font-semibold uppercase tracking-[0.22em]",
                      active
                        ? "border-[#bcd2f6] bg-[#e6efff] text-[#245dad]"
                        : "border-white/55 bg-white/56 text-[#67707a]",
                    )}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="space-y-6">
              {finderSidebarGroups.map((group) => (
                <div key={group.label}>
                  <p className="px-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#89919b]">
                    {group.label}
                  </p>
                  <div className="mt-3 space-y-1.5">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const node = getFinderNode(item.nodeId);
                      const active =
                        finderPath.includes(item.nodeId) ||
                        finderSelectionId === item.nodeId;

                      return (
                        <button
                          key={item.nodeId}
                          type="button"
                          onClick={() => {
                            if (node.kind === "folder") {
                              onNavigateFinder(node.id);
                            } else if (node.windowId) {
                              onOpenWindow(node.windowId);
                            }
                          }}
                          className={cn(
                            "flex w-full items-center gap-3 rounded-[0.9rem] px-3 py-2.5 text-left text-[14px] font-medium transition-colors",
                            active
                              ? "bg-[#dbe9ff] text-[#194f9c] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]"
                              : "text-[#5f6872] hover:bg-white/72",
                          )}
                        >
                          <Icon className={cn("h-4 w-4", active ? "text-[#1e5bb0]" : "text-[#87909b]")} />
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </aside>

        <div className={cn("min-h-0 overflow-hidden bg-[#fbfcfd]", compact ? "border-b border-[#d8dde4]" : "")}>
          <div className="flex items-center justify-between border-b border-[#e0e4eb] px-5 py-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#8a919b]">
                {currentNode.id === "root" ? "Recents" : "Finder View"}
              </p>
              <h2 className="mt-2 text-[1.75rem] font-semibold tracking-[-0.04em] text-[#171717]">
                {breadcrumbLabel}
              </h2>
            </div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8a919b]">
              Styled like Finder
            </p>
          </div>

          {compact || finderView === "grid" ? (
            <div className="min-h-0 overflow-auto">
              <div className="grid content-start grid-cols-3 gap-x-3 gap-y-5 p-5 xl:grid-cols-4 2xl:grid-cols-5">
                {currentChildren.map((node) => (
                  <FinderTile
                    key={node.id}
                    node={node}
                    selected={finderSelectionId === node.id}
                    onSelect={() => onSelectFinderItem(node.id)}
                    onOpen={() => onOpenFinderItem(node.id)}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="flex h-full min-h-0 flex-col">
              <div className="grid grid-cols-[minmax(0,1.35fr)_9rem_minmax(0,1fr)_5.5rem] gap-4 border-b border-[#e0e4eb] bg-[#f6f7f9] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8b929d]">
                <span>Name</span>
                <span>Kind</span>
                <span>Details</span>
                <span className="justify-self-end">Open</span>
              </div>

              <div className="min-h-0 flex-1 overflow-auto">
                {currentChildren.map((node) => (
                  <FinderListRow
                    key={node.id}
                    node={node}
                    selected={finderSelectionId === node.id}
                    onSelect={() => onSelectFinderItem(node.id)}
                    onOpen={() => onOpenFinderItem(node.id)}
                  />
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-[#e0e4eb] bg-[#f6f7f9] px-4 py-2 text-[11px] text-[#7f8792]">
                <span>{currentChildren.length} items</span>
                <span>{breadcrumbNodes.map((node) => node.label).join(" / ")}</span>
              </div>
            </div>
          )}
        </div>

        <FinderPreviewPane
          previewNode={selectedNode}
          currentNode={currentNode}
          onOpenWindow={onOpenWindow}
        />
      </div>
    </div>
  );
}

function InfoLabel({ children }) {
  return (
    <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#9b8e87]">
      {children}
    </p>
  );
}

function AboutWindowContent() {
  return (
    <div className="grid h-full min-h-0 grid-cols-[17rem_minmax(0,1fr)]">
      <aside className="border-r border-[#171717]/7 bg-[linear-gradient(180deg,rgba(255,255,255,0.52),rgba(246,237,232,0.82))] p-5">
        <div className="overflow-hidden rounded-[1.8rem] border border-white/85 bg-white/70 shadow-[0_18px_42px_rgba(74,52,61,0.08)]">
          <img
            src={secondaryPortraitImage}
            alt="Portrait of Nivedita Gulia"
            className="h-56 w-full object-cover object-top"
          />
        </div>

        <div className="mt-5">
          <InfoLabel>At a Glance</InfoLabel>
          <div className="mt-3 space-y-2">
            {[
              "Incoming computer science student",
              "Curious systems thinker",
              "Visual taste with discipline",
              "Leadership rooted in strategy",
            ].map((item) => (
              <div
                key={item}
                className="rounded-[1rem] border border-white/82 bg-white/75 px-3 py-3 text-sm text-[#4e4743]"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </aside>

      <div className="min-h-0 overflow-auto p-6">
        <InfoLabel>Profile</InfoLabel>
        <h3 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#171717]">
          Thoughtful, ambitious, and systems-minded.
        </h3>
        <p className="mt-4 max-w-2xl text-base leading-8 text-[#564d49]">
          I am an incoming CS student drawn to the kind of work that feels both
          smart and human. I care about how systems work, how interfaces feel, and
          how ideas are communicated with clarity.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-[1.4rem] border border-white/82 bg-white/74 p-5">
            <InfoLabel>Technical Interests</InfoLabel>
            <p className="mt-3 text-sm leading-7 text-[#574f4a]">
              Python, cybersecurity, CS foundations, and designing experiences
              that feel calm and intentional.
            </p>
          </div>
          <div className="rounded-[1.4rem] border border-white/82 bg-white/74 p-5">
            <InfoLabel>Working Style</InfoLabel>
            <p className="mt-3 text-sm leading-7 text-[#574f4a]">
              Clear structure, steady follow-through, and a strong eye for visual
              hierarchy and presentation.
            </p>
          </div>
          <div className="rounded-[1.4rem] border border-white/82 bg-white/74 p-5">
            <InfoLabel>Leadership</InfoLabel>
            <p className="mt-3 text-sm leading-7 text-[#574f4a]">
              Founder of Chess Club and director in school STEM communities,
              building momentum through thoughtful organization.
            </p>
          </div>
          <div className="rounded-[1.4rem] border border-white/82 bg-white/74 p-5">
            <InfoLabel>Creative Direction</InfoLabel>
            <p className="mt-3 text-sm leading-7 text-[#574f4a]">
              I like digital work that looks polished, feels intuitive, and makes
              complexity easier to navigate.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectsWindowContent() {
  const [activeProjectId, setActiveProjectId] = useState(projectCards[0].id);
  const activeProject =
    projectCards.find((project) => project.id === activeProjectId) ?? projectCards[0];

  return (
    <div className="grid h-full min-h-0 grid-cols-[17rem_minmax(0,1fr)]">
      <aside className="border-r border-[#171717]/7 bg-[linear-gradient(180deg,rgba(255,255,255,0.52),rgba(246,237,232,0.82))] p-4">
        <InfoLabel>Selected Work</InfoLabel>
        <div className="mt-4 space-y-2">
          {projectCards.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setActiveProjectId(project.id)}
              className={cn(
                "w-full rounded-[1.2rem] border px-4 py-3 text-left transition-colors",
                activeProjectId === project.id
                  ? "border-white/85 bg-white/80"
                  : "border-transparent bg-white/28 hover:bg-white/50",
              )}
            >
              <p className="text-sm font-semibold text-[#171717]">{project.title}</p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#978982]">
                {project.category}
              </p>
            </button>
          ))}
        </div>
      </aside>

      <div className="min-h-0 overflow-auto p-6">
        <div className="overflow-hidden rounded-[1.8rem] border border-white/85 bg-white/72 shadow-[0_24px_60px_rgba(74,52,61,0.1)]">
          <img
            src={activeProject.image}
            alt={activeProject.title}
            className="h-64 w-full object-cover object-top"
          />
        </div>

        <div className="mt-6 flex items-start justify-between gap-4">
          <div>
            <InfoLabel>{activeProject.category}</InfoLabel>
            <h3 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#171717]">
              {activeProject.title}
            </h3>
            <p className="mt-4 max-w-2xl text-base leading-8 text-[#564d49]">
              {activeProject.description}
            </p>
          </div>
          <button
            type="button"
            className="rounded-full border border-[#171717]/10 bg-white/76 px-4 py-2 text-sm font-semibold text-[#171717]"
          >
            View Notes
          </button>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {activeProject.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[#171717]/8 bg-white/76 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#544c48]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function SkillsWindowContent() {
  const skillSections = [
    {
      label: "Coding",
      score: "01",
      body: "Python, structured logic, cybersecurity curiosity, and strong CS fundamentals in progress.",
    },
    {
      label: "Design",
      score: "02",
      body: "UI/UX, hierarchy, editorial composition, and digital experiences that feel clear and calm.",
    },
    {
      label: "Strategy",
      score: "03",
      body: "Leadership, momentum building, decision making, and thinking a few moves ahead.",
    },
  ];

  return (
    <div className="h-full overflow-auto p-6">
      <InfoLabel>Core Capabilities</InfoLabel>
      <h3 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#171717]">
        Technical depth with a design-aware point of view.
      </h3>

      <div className="mt-8 space-y-4">
        {skillSections.map((section) => (
          <div
            key={section.label}
            className="grid gap-4 rounded-[1.5rem] border border-white/82 bg-white/74 p-5 md:grid-cols-[5rem_minmax(0,1fr)]"
          >
            <div className="text-[2rem] font-semibold tracking-[-0.06em] text-[#c07a95]">
              {section.score}
            </div>
            <div>
              <InfoLabel>{section.label}</InfoLabel>
              <p className="mt-3 text-sm leading-7 text-[#564d49]">{section.body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LeadershipWindowContent() {
  const timeline = [
    {
      year: "Founder",
      title: "Chess Club",
      body: "Built a strategy-focused student community that made analytical thinking feel fun and shared.",
    },
    {
      year: "Director",
      title: "Science Club",
      body: "Helped shape STEM activities that felt collaborative, creative, and energizing.",
    },
    {
      year: "Competitor",
      title: "Chess Background",
      body: "Pattern recognition, patience, and composure under pressure continue to influence how I work.",
    },
  ];

  return (
    <div className="h-full overflow-auto p-6">
      <InfoLabel>Leadership Notes</InfoLabel>
      <h3 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#171717]">
        Strategy, community, and thoughtful momentum.
      </h3>

      <div className="mt-8 space-y-4">
        {timeline.map((item) => (
          <div
            key={item.title}
            className="rounded-[1.5rem] border border-white/82 bg-white/74 p-5"
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#b05778]">
              {item.year}
            </p>
            <h4 className="mt-2 text-xl font-semibold text-[#171717]">{item.title}</h4>
            <p className="mt-3 text-sm leading-7 text-[#564d49]">{item.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContactWindowContent() {
  return (
    <div className="grid h-full min-h-0 grid-cols-[18rem_minmax(0,1fr)]">
      <aside className="border-r border-[#171717]/7 bg-[linear-gradient(180deg,rgba(255,255,255,0.52),rgba(246,237,232,0.82))] p-5">
        <div className="overflow-hidden rounded-[1.6rem] border border-white/82 bg-white/70">
          <img
            src={altPortraitImage}
            alt="Portrait of Nivedita Gulia"
            className="h-48 w-full object-cover object-center"
          />
        </div>

        <div className="mt-5 space-y-3">
          {["Internships", "Creative technology", "Design-aware engineering"].map(
            (tag) => (
              <div
                key={tag}
                className="rounded-[1rem] border border-white/85 bg-white/76 px-3 py-3 text-sm text-[#4e4743]"
              >
                {tag}
              </div>
            ),
          )}
        </div>
      </aside>

      <div className="min-h-0 overflow-auto p-6">
        <InfoLabel>Get In Touch</InfoLabel>
        <h3 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#171717]">
          Let’s build something thoughtful.
        </h3>
        <p className="mt-4 max-w-xl text-base leading-8 text-[#564d49]">
          I’m especially interested in opportunities that bring together product
          thinking, engineering, and strong design judgment.
        </p>

        <div className="mt-8 space-y-3">
          <div className="rounded-[1.4rem] border border-white/82 bg-white/74 p-5">
            <InfoLabel>Email</InfoLabel>
            <p className="mt-3 text-lg font-semibold text-[#171717]">
              hello@niveditagulia.dev
            </p>
          </div>
          <div className="rounded-[1.4rem] border border-white/82 bg-white/74 p-5">
            <InfoLabel>LinkedIn</InfoLabel>
            <p className="mt-3 text-lg font-semibold text-[#171717]">
              nivedita-gulia
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="mailto:hello@niveditagulia.dev"
            className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-3 text-sm font-semibold text-[#fffaf7]"
          >
            Email Me
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/nivedita-gulia"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#171717]/10 bg-white/78 px-5 py-3 text-sm font-semibold text-[#171717]"
          >
            LinkedIn
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}

function TerminalWindowContent({ onOpenWindow }) {
  const [entries, setEntries] = useState([
    {
      id: "terminal-boot-1",
      type: "system",
      lines: ["Nivedita Portfolio Terminal"],
    },
    {
      id: "terminal-boot-2",
      type: "soft",
      lines: [
        "Private interface. Curated answers.",
        "Type `help`, say hello, or be interesting.",
      ],
    },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(null);
  const [flirtCount, setFlirtCount] = useState(0);
  const [loveMode, setLoveMode] = useState(false);
  const [clickHearts, setClickHearts] = useState([]);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);
  const shellRef = useRef(null);
  const entryIdRef = useRef(0);
  const heartIdRef = useRef(0);
  const timeoutIdsRef = useRef([]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [entries]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(
    () => () => {
      timeoutIdsRef.current.forEach((timeoutId) => window.clearTimeout(timeoutId));
    },
    [],
  );

  const makeEntry = (type, lines, extra = {}) => ({
    id: `terminal-${entryIdRef.current++}`,
    type,
    lines: Array.isArray(lines) ? lines : [lines],
    ...extra,
  });

  const spawnHeart = (x, y) => {
    const heartId = `heart-${heartIdRef.current++}`;

    setClickHearts((current) => [...current, { id: heartId, x, y }]);

    const timeoutId = window.setTimeout(() => {
      setClickHearts((current) => current.filter((heart) => heart.id !== heartId));
    }, 820);

    timeoutIdsRef.current.push(timeoutId);
  };

  const spawnHeartAtPointer = (event) => {
    const shell = shellRef.current;
    if (!shell) return;

    const rect = shell.getBoundingClientRect();
    spawnHeart(event.clientX - rect.left, event.clientY - rect.top);
  };

  const spawnCenterHeart = () => {
    const shell = shellRef.current;
    if (!shell) return;

    const rect = shell.getBoundingClientRect();
    spawnHeart(rect.width * 0.78, 54);
  };

  const openAlias = (value) => {
    const normalized = normalizeTerminalInput(value);
    if (!normalized) return null;

    if (terminalAliasMap[normalized]) {
      return terminalAliasMap[normalized];
    }

    const matchedNode = Object.values(finderNodes).find(
      (node) => node.label.toLowerCase() === normalized,
    );

    return matchedNode?.windowId ?? null;
  };

  const resolveCommand = (rawInput) => {
    const normalized = normalizeTerminalInput(rawInput);
    const searchable = sanitizeTerminalInput(rawInput);

    if (!normalized) {
      return { entries: [] };
    }

    const [command, ...rest] = normalized.split(/\s+/);
    const arg = rest.join(" ").trim();
    const normalizedCommand = sanitizeTerminalInput(command);

    if (normalizedCommand === "clear") {
      return { clear: true };
    }

    if (searchable === "love-mode" || searchable === "love mode") {
      if (loveMode) {
        return {
          entries: [makeEntry("soft", pickRandom(terminalLoveModeActiveResponses))],
        };
      }

      setLoveMode(true);
      window.requestAnimationFrame(spawnCenterHeart);
      return {
        entries: [
          makeEntry("response", [
            pickRandom(terminalLoveModeResponses),
            "tiny hearts are now part of the interface.",
          ]),
        ],
      };
    }

    if (
      searchable === "normal-mode" ||
      searchable === "normal mode" ||
      searchable === "love-mode off" ||
      searchable === "love mode off"
    ) {
      if (!loveMode) {
        return { entries: [makeEntry("soft", "already in standard mode.")] };
      }

      setLoveMode(false);
      return {
        entries: [makeEntry("response", pickRandom(terminalLoveModeOffResponses))],
      };
    }

    if (isHelpInput(searchable)) {
      return {
        entries: [
          makeEntry("response", [
            pickRandom(terminalHelpResponses),
            "Try `open projects`, `open photos`, `cat bio.txt`, or `easter_eggs`.",
            "Some commands are hidden on purpose.",
          ]),
        ],
      };
    }

    if (isGreetingInput(searchable)) {
      return {
        entries: [makeEntry("response", pickRandom(terminalGreetingResponses))],
      };
    }

    if (isIdentityInput(searchable)) {
      return {
        entries: [makeEntry("response", pickRandom(terminalIdentityResponses))],
      };
    }

    if (isFlirtInput(searchable)) {
      const nextFlirtCount = flirtCount + 1;
      const flirtTier = Math.min(nextFlirtCount, 4);
      setFlirtCount(nextFlirtCount);

      return {
        entries: [
          makeEntry(
            "response",
            pickRandom(terminalFlirtResponsesByTier[flirtTier]),
          ),
        ],
      };
    }

    if (isVQuestionInput(searchable)) {
      return {
        entries: [makeEntry("response", pickRandom(terminalVQuestionResponses))],
      };
    }

    if (searchable === "v") {
      return {
        entries: [makeEntry("response", pickRandom(terminalVResponses))],
      };
    }

    if (isExitInput(searchable)) {
      return {
        entries: [makeEntry("response", pickRandom(terminalExitResponses))],
      };
    }

    if (isSudoInput(searchable)) {
      return {
        entries: [makeEntry("response", pickRandom(terminalSudoResponses))],
      };
    }

    if (isDogInput(searchable)) {
      return {
        entries: [makeEntry("response", pickRandom(terminalDogResponses))],
      };
    }

    if (isImpressInput(searchable)) {
      return {
        entries: [makeEntry("response", pickRandom(terminalImpressResponses))],
      };
    }

    if (normalizedCommand === "help") {
      return {
        entries: [makeEntry("response", pickRandom(terminalHelpResponses))],
      };
    }

    if (normalizedCommand === "ls") {
      if (arg === "trash") {
        return {
          entries: [
            makeEntry("response", ["Trash:", ...trashFiles.map((file) => `- ${file.label}`)]),
          ],
        };
      }

      if (arg === "photos") {
        return {
          entries: [
            makeEntry("response", [
              "Photos:",
              ...photoLibrary.map((photo) => `- ${photo.title}`),
            ]),
          ],
        };
      }

      if (arg === "about") {
        return {
          entries: [
            makeEntry("response", ["About Me:", "- bio.txt", "- values.md", "- focus.txt"]),
          ],
        };
      }

      return {
        entries: [
          makeEntry("response", [
            "Desktop:",
            "- About Me",
            "- Projects",
            "- Skills",
            "- Leadership",
            "- Contact",
            "- photos.library",
            "- cv.pdf",
            "- Playground",
            "- Trash",
          ]),
        ],
      };
    }

    if (normalizedCommand === "whoami") {
      return {
        entries: [
          makeEntry("response", [
            "nivedita",
            "incoming computer science student",
            "visual thinker",
            "systems-minded builder",
          ]),
        ],
      };
    }

    if (normalizedCommand === "cat") {
      if (!arg) {
        return { entries: [makeEntry("soft", "usage: cat <file>")] };
      }

      const protectedTrashFile = trashFiles.find(
        (file) => file.label.toLowerCase() === arg,
      );
      if (protectedTrashFile) {
        return { entries: [makeEntry("response", protectedTrashFile.message)] };
      }

      const fileContent = terminalFileContents[arg];
      if (fileContent) {
        return { entries: [makeEntry("response", fileContent)] };
      }

      return {
        entries: [makeEntry("soft", `No readable file named ${arg}`)],
      };
    }

    if (normalizedCommand === "open") {
      if (!arg) {
        return { entries: [makeEntry("soft", "usage: open <item>")] };
      }

      const protectedTrashFile = trashFiles.find(
        (file) => file.label.toLowerCase() === arg,
      );
      if (protectedTrashFile) {
        return { entries: [makeEntry("response", protectedTrashFile.message)] };
      }

      const target = openAlias(arg);
      if (target) {
        onOpenWindow(target);
        return { entries: [makeEntry("response", `opening ${arg}...`)] };
      }

      return { entries: [makeEntry("soft", `unknown item: ${arg}`)] };
    }

    if (normalizedCommand === "easter_eggs") {
      return {
        entries: [
          makeEntry("response", [
            "Try these:",
            "- `who is v`",
            "- `impress me`",
            "- `dog`",
            "- `cat terminal-guide.txt`",
          ]),
        ],
      };
    }

    const directTarget = openAlias(normalized);
    if (directTarget) {
      onOpenWindow(directTarget);
      return {
        entries: [makeEntry("response", `opening ${normalized}...`)],
      };
    }

    return {
      entries: [makeEntry("soft", pickRandom(terminalFallbackResponses))],
    };
  };

  return (
    <div
      ref={shellRef}
      className={cn(
        "relative flex h-full min-h-0 flex-col overflow-hidden font-mono text-sm",
        loveMode
          ? "bg-[radial-gradient(circle_at_top,#412438_0%,#1a131a_44%,#0f0d12_100%)] text-[#fff7fb]"
          : "bg-[radial-gradient(circle_at_top,#221a23_0%,#151217_42%,#0f0d12_100%)] text-[#f3ebf0]",
      )}
      onMouseDown={() => inputRef.current?.focus()}
      onClick={spawnHeartAtPointer}
    >
      <AnimatePresence>
        {clickHearts.map((heart) => (
          <motion.span
            key={heart.id}
            initial={{ opacity: 0, scale: 0.45, y: 2 }}
            animate={{ opacity: 1, scale: 1, y: -10 }}
            exit={{ opacity: 0, scale: 0.65, y: -24 }}
            transition={{ duration: 0.72, ease: transitionEase }}
            className={cn(
              "pointer-events-none absolute z-20 select-none text-[11px]",
              loveMode ? "text-[#ffbad0]" : "text-[#f0a5bf]",
            )}
            style={{ left: heart.x, top: heart.y }}
          >
            ♥
          </motion.span>
        ))}
      </AnimatePresence>

      <div className="border-b border-white/8 px-5 py-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#d6a7bc]">
              portfolio terminal
            </p>
            <p className="mt-1 text-xs text-[#9e9098]">
              Stylish, selective, and lightly opinionated.
            </p>
          </div>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex-1 overflow-auto px-5 py-4 [scrollbar-color:rgba(255,255,255,0.14)_transparent]"
      >
        <div className="space-y-3">
          {entries.map((entry, index) => (
            <div key={entry.id ?? `${index}`} className="space-y-1">
              {entry.type === "command" ? (
                <div className="flex items-start gap-3 leading-6">
                  <span className="font-semibold text-[#f2a7c1]">
                    {terminalPromptLabel}
                  </span>
                  <span className="text-[#fff7fb]">{entry.command}</span>
                </div>
              ) : (
                entry.lines.map((line, lineIndex) => (
                  <p
                    key={`${entry.id}-${lineIndex}`}
                    className={cn(
                      "leading-6",
                      entry.type === "system" && "font-semibold tracking-[0.02em] text-[#fff8fb]",
                      entry.type === "soft" && "text-[#baaab2]",
                      entry.type === "response" && "text-[#efe4ea]",
                    )}
                  >
                    {line}
                  </p>
                ))
              )}
            </div>
          ))}

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/6 pt-4">
            <span className="font-semibold text-[#f2a7c1]">{terminalPromptLabel}</span>
            <input
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  const currentInput = input.trim();
                  if (!currentInput) return;

                  const result = resolveCommand(currentInput);

                  if (result?.clear) {
                    setEntries([]);
                  } else {
                    setEntries((current) => [
                      ...current,
                      {
                        id: `terminal-command-${entryIdRef.current++}`,
                        type: "command",
                        command: currentInput,
                      },
                      ...(result?.entries ?? []),
                    ]);
                  }

                  setHistory((current) => [currentInput, ...current]);
                  setHistoryIndex(null);
                  setInput("");
                }

                if (event.key === "ArrowUp" && history.length > 0) {
                  event.preventDefault();
                  const nextIndex =
                    historyIndex === null
                      ? 0
                      : Math.min(historyIndex + 1, history.length - 1);
                  setHistoryIndex(nextIndex);
                  setInput(history[nextIndex]);
                }

                if (event.key === "ArrowDown" && history.length > 0) {
                  event.preventDefault();
                  if (historyIndex === null) return;
                  const nextIndex = historyIndex - 1;
                  if (nextIndex < 0) {
                    setHistoryIndex(null);
                    setInput("");
                    return;
                  }
                  setHistoryIndex(nextIndex);
                  setInput(history[nextIndex]);
                }
              }}
              className="min-w-[14rem] flex-1 bg-transparent text-[#fff7fb] outline-none placeholder:text-[#8f8289]"
              spellCheck="false"
              autoCapitalize="off"
              autoComplete="off"
              placeholder={loveMode ? "type delicately" : "type a command"}
            />
            <span className="inline-block h-4 w-2 animate-pulse rounded-sm bg-[#f3d5e1]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function PhotosWindowContent() {
  const [activePhotoId, setActivePhotoId] = useState(photoLibrary[0].id);
  const activePhoto =
    photoLibrary.find((photo) => photo.id === activePhotoId) ?? photoLibrary[0];

  return (
    <div className="grid h-full min-h-0 grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="border-r border-[#171717]/7 bg-[linear-gradient(180deg,rgba(255,255,255,0.55),rgba(246,237,232,0.82))] p-4">
        <InfoLabel>Library</InfoLabel>
        <div className="mt-4 space-y-2">
          {photoLibrary.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActivePhotoId(photo.id)}
              className={cn(
                "flex w-full items-center gap-3 rounded-[1.2rem] border px-3 py-3 text-left transition-colors",
                activePhotoId === photo.id
                  ? "border-white/85 bg-white/82"
                  : "border-transparent bg-white/28 hover:bg-white/50",
              )}
            >
              <img
                src={photo.image}
                alt={photo.title}
                className="h-12 w-12 rounded-[0.9rem] object-cover"
              />
              <div>
                <p className="text-sm font-semibold text-[#171717]">{photo.title}</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.24em] text-[#978982]">
                  photo
                </p>
              </div>
            </button>
          ))}
        </div>
      </aside>

      <div className="min-h-0 overflow-auto p-6">
        <div className="overflow-hidden rounded-[1.8rem] border border-white/85 bg-white/72 shadow-[0_24px_60px_rgba(74,52,61,0.1)]">
          <img
            src={activePhoto.image}
            alt={activePhoto.title}
            className="h-[23rem] w-full object-cover object-center"
          />
        </div>

        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <InfoLabel>Photos</InfoLabel>
            <h3 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#171717]">
              {activePhoto.title}
            </h3>
            <p className="mt-4 max-w-2xl text-base leading-8 text-[#564d49]">
              {activePhoto.caption}
            </p>
          </div>
          <div className="rounded-full border border-[#171717]/10 bg-white/76 px-4 py-2 text-sm font-semibold text-[#171717]">
            {photoLibrary.findIndex((photo) => photo.id === activePhoto.id) + 1} /{" "}
            {photoLibrary.length}
          </div>
        </div>
      </div>
    </div>
  );
}

function MailWindowContent() {
  const [activeMailIndex, setActiveMailIndex] = useState(0);
  const activeMail = mailThreads[activeMailIndex];

  return (
    <div className="grid h-full min-h-0 grid-cols-[16rem_minmax(0,1fr)]">
      <aside className="border-r border-[#171717]/7 bg-[linear-gradient(180deg,rgba(255,255,255,0.55),rgba(246,237,232,0.82))] p-4">
        <InfoLabel>Inbox</InfoLabel>
        <div className="mt-4 space-y-2">
          {mailThreads.map((thread, index) => (
            <button
              key={thread.subject}
              type="button"
              onClick={() => setActiveMailIndex(index)}
              className={cn(
                "w-full rounded-[1.2rem] border px-3 py-3 text-left transition-colors",
                activeMailIndex === index
                  ? "border-white/85 bg-white/82"
                  : "border-transparent bg-white/28 hover:bg-white/50",
              )}
            >
              <p className="text-sm font-semibold text-[#171717]">{thread.subject}</p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#978982]">
                {thread.sender}
              </p>
              <p className="mt-2 text-sm leading-6 text-[#655b56]">
                {thread.preview}
              </p>
            </button>
          ))}
        </div>
      </aside>

      <div className="min-h-0 overflow-auto p-6">
        <InfoLabel>{activeMail.sender}</InfoLabel>
        <h3 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#171717]">
          {activeMail.subject}
        </h3>
        <p className="mt-5 max-w-2xl text-base leading-8 text-[#4d4642]">
          {activeMail.body}
        </p>
      </div>
    </div>
  );
}

function PdfWindowContent() {
  return (
    <div className="flex h-full min-h-0 flex-col bg-[#faf7f4]">
      <div className="flex items-center justify-between border-b border-[#171717]/8 px-5 py-3">
        <div>
          <InfoLabel>Preview</InfoLabel>
          <p className="mt-1 text-sm font-semibold text-[#171717]">cv.pdf</p>
        </div>
        <a
          href={profilePdf}
          download="Nivedita-Gulia-CV.pdf"
          className="inline-flex items-center gap-2 rounded-full border border-[#171717]/10 bg-white px-4 py-2 text-sm font-semibold text-[#171717]"
        >
          <Download className="h-4 w-4" />
          Download
        </a>
      </div>

      <iframe title="Nivedita Gulia CV" src={profilePdf} className="min-h-0 flex-1 bg-white" />
    </div>
  );
}

function createCharmMatchDeck() {
  const charms = ["🌸", "🎀", "💌", "🫧", "🦢", "✨"];
  const deck = [...charms, ...charms]
    .map((symbol, index) => ({
      id: `${symbol}-${index}`,
      symbol,
      flipped: false,
      matched: false,
    }))
    .sort(() => Math.random() - 0.5);

  return deck;
}

function MinesweeperWindowContent() {
  const [cards, setCards] = useState(() => createCharmMatchDeck());
  const [selectedIds, setSelectedIds] = useState([]);
  const [locked, setLocked] = useState(false);

  const matchedCount = cards.filter((card) => card.matched).length / 2;
  const hasWon = matchedCount === cards.length / 2;

  const resetGame = () => {
    setCards(createCharmMatchDeck());
    setSelectedIds([]);
    setLocked(false);
  };

  const handleFlip = (cardId) => {
    if (locked || hasWon) return;

    const card = cards.find((item) => item.id === cardId);
    if (!card || card.flipped || card.matched) return;

    const nextSelectedIds = [...selectedIds, cardId];
    setCards((current) =>
      current.map((item) =>
        item.id === cardId ? { ...item, flipped: true } : item,
      ),
    );
    setSelectedIds(nextSelectedIds);

    if (nextSelectedIds.length !== 2) return;

    setLocked(true);
    const [firstId, secondId] = nextSelectedIds;
    const firstCard = cards.find((item) => item.id === firstId);
    const secondCard = cards.find((item) => item.id === secondId);

    if (firstCard?.symbol === secondCard?.symbol) {
      window.setTimeout(() => {
        setCards((current) =>
          current.map((item) =>
            nextSelectedIds.includes(item.id)
              ? { ...item, matched: true }
              : item,
          ),
        );
        setSelectedIds([]);
        setLocked(false);
      }, 280);
      return;
    }

    window.setTimeout(() => {
      setCards((current) =>
        current.map((item) =>
          nextSelectedIds.includes(item.id)
            ? { ...item, flipped: false }
            : item,
        ),
      );
      setSelectedIds([]);
      setLocked(false);
    }, 760);
  };

  return (
    <div className="flex h-full min-h-0 flex-col bg-[linear-gradient(180deg,#fff9fb_0%,#f4e7f4_100%)] p-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <InfoLabel>Playground</InfoLabel>
          <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-[#171717]">
            Charm Match
          </h3>
          <p className="mt-2 text-sm leading-7 text-[#6a5b63]">
            Flip the cards and pair all the little charms.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-full border border-white/85 bg-white/82 px-4 py-2 text-sm font-semibold text-[#8b5572]">
            {matchedCount} / {cards.length / 2} pairs
          </div>
          <button
            type="button"
            onClick={resetGame}
            className="rounded-full border border-[#171717]/10 bg-white/84 px-4 py-2 text-sm font-semibold text-[#171717]"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="mt-5 grid flex-1 grid-cols-4 gap-3">
        {cards.map((card) => {
          const revealed = card.flipped || card.matched;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => handleFlip(card.id)}
              className={cn(
                "group relative aspect-[0.8] overflow-hidden rounded-[1.25rem] border transition-all",
                revealed
                  ? "border-white/90 bg-white shadow-[0_16px_28px_rgba(92,58,76,0.12)]"
                  : "border-white/75 bg-[linear-gradient(180deg,#f4bfd6_0%,#d8c5f3_100%)] hover:-translate-y-1 hover:shadow-[0_16px_32px_rgba(92,58,76,0.16)]",
                card.matched && "ring-2 ring-[#f1bfd5]",
              )}
            >
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.22),transparent_45%)]" />
              <div className="flex h-full items-center justify-center text-4xl">
                {revealed ? (
                  <span>{card.symbol}</span>
                ) : (
                  <span className="text-2xl text-white/80">♡</span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-sm text-[#655b56]">
        {hasWon
          ? "You matched every charm."
          : locked
            ? "Checking the pair..."
            : "Choose two cards."}
      </p>
    </div>
  );
}

function TrashWindowContent() {
  const [activeMessage, setActiveMessage] = useState(null);

  return (
    <div className="relative flex h-full min-h-0 flex-col p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <InfoLabel>Trash</InfoLabel>
          <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-[#171717]">
            Protected curiosities.
          </h3>
          <p className="mt-3 max-w-md text-sm leading-7 text-[#655b56]">
            These files are here for fun. Clicking one will absolutely not open it.
          </p>
        </div>

        <img src={trashFullIcon} alt="" aria-hidden="true" className="h-16 w-16 object-contain" />
      </div>

      <div className="mt-5 grid gap-3">
        {trashFiles.map((file) => (
          <button
            key={file.id}
            type="button"
            onClick={() => setActiveMessage(file.message)}
            className="flex items-center gap-4 rounded-[1.2rem] border border-white/82 bg-white/74 px-4 py-3 text-left transition-colors hover:bg-white"
          >
            <img src={textFileIcon} alt="" aria-hidden="true" className="h-10 w-10 object-contain" />
            <div className="min-w-0">
              <p className="text-sm font-semibold leading-5 text-[#171717] [overflow-wrap:anywhere]">
                {file.label}
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.24em] text-[#998b84]">
                inaccessible
              </p>
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {activeMessage ? (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: transitionEase }}
            className="absolute bottom-5 right-5 max-w-xs rounded-[1.3rem] border border-white/86 bg-white/92 px-4 py-3 shadow-[0_20px_40px_rgba(74,52,61,0.14)]"
          >
            <p className="text-sm leading-6 text-[#453d39]">{activeMessage}</p>
            <button
              type="button"
              onClick={() => setActiveMessage(null)}
              className="mt-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#9a5375]"
            >
              dismiss
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function AppWindowContent({ windowId, onOpenWindow }) {
  if (windowId === "finder") {
    return null;
  }

  if (windowId === "about") {
    return <AboutWindowContent />;
  }

  if (windowId === "projects") {
    return <ProjectsWindowContent />;
  }

  if (windowId === "skills") {
    return <SkillsWindowContent />;
  }

  if (windowId === "leadership") {
    return <LeadershipWindowContent />;
  }

  if (windowId === "contact") {
    return <ContactWindowContent />;
  }

  if (windowId === "terminal") {
    return <TerminalWindowContent onOpenWindow={onOpenWindow} />;
  }

  if (windowId === "mail") {
    return <MailWindowContent />;
  }

  if (windowId === "photos") {
    return <PhotosWindowContent />;
  }

  if (windowId === "cv") {
    return <PdfWindowContent />;
  }

  if (windowId === "minesweeper") {
    return <MinesweeperWindowContent />;
  }

  if (windowId === "trash") {
    return <TrashWindowContent />;
  }

  return null;
}

function WindowFrame({
  windowId,
  bounds,
  viewport,
  title,
  subtitle,
  isFocused,
  zIndex,
  canClose,
  canMinimize,
  onFocus,
  onClose,
  onMinimize,
  onReset,
  onBoundsChange,
  children,
}) {
  const startInteraction = (event, mode, direction = "") => {
    if (event.button !== 0) return;

    event.preventDefault();
    event.stopPropagation();
    onFocus(windowId);

    const startX = event.clientX;
    const startY = event.clientY;
    const startBounds = { ...bounds };

    const handlePointerMove = (moveEvent) => {
      const deltaX = moveEvent.clientX - startX;
      const deltaY = moveEvent.clientY - startY;

      if (mode === "drag") {
        onBoundsChange(
          windowId,
          clampBounds(
            {
              ...startBounds,
              x: startBounds.x + deltaX,
              y: startBounds.y + deltaY,
            },
            viewport,
          ),
        );
        return;
      }

      onBoundsChange(
        windowId,
        calculateResizedBounds(startBounds, direction, deltaX, deltaY, viewport),
      );
    };

    const handlePointerUp = () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
  };

  return (
    <motion.section
      key={windowId}
      initial={{ opacity: 0, y: 24, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 18, scale: 0.985 }}
      transition={{ duration: 0.34, ease: transitionEase }}
      onMouseDown={() => onFocus(windowId)}
      className={cn(
        "absolute overflow-hidden rounded-[1.8rem] border border-white/92 bg-[linear-gradient(180deg,rgba(255,255,255,0.985),rgba(250,247,245,0.975))]",
        isFocused
          ? "shadow-[0_34px_110px_rgba(72,48,58,0.18)]"
          : "shadow-[0_18px_50px_rgba(72,48,58,0.08)] saturate-[0.92]",
      )}
      style={{
        zIndex,
        left: bounds.x,
        top: bounds.y,
        width: bounds.width,
        height: bounds.height,
      }}
    >
      <div
        className="flex h-11 cursor-move items-center justify-between border-b border-[#171717]/7 bg-[rgba(250,249,248,0.94)] px-4 select-none backdrop-blur-xl"
        onMouseDown={(event) => startInteraction(event, "drag")}
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            onMouseDown={(event) => event.stopPropagation()}
            onClick={() => onClose(windowId)}
            disabled={!canClose}
            className={cn(
              "h-3.5 w-3.5 rounded-full transition-opacity",
              canClose ? "bg-[#ff8b80]" : "bg-[#ff8b80]/40",
            )}
            aria-label={`Close ${title}`}
          />
          <button
            type="button"
            onMouseDown={(event) => event.stopPropagation()}
            onClick={() => onMinimize(windowId)}
            disabled={!canMinimize}
            className={cn(
              "h-3.5 w-3.5 rounded-full transition-opacity",
              canMinimize ? "bg-[#ffd36f]" : "bg-[#ffd36f]/40",
            )}
            aria-label={`Minimize ${title}`}
          />
          <button
            type="button"
            onMouseDown={(event) => event.stopPropagation()}
            onClick={() => onReset(windowId)}
            className="h-3.5 w-3.5 rounded-full bg-[#6cd98b]"
            aria-label={`Reset ${title}`}
          />
        </div>

        <div className="text-center">
          <p className="text-sm font-semibold tracking-[-0.01em] text-[#2f2826]">{title}</p>
        </div>

        <div className="w-[3.5rem]" />
      </div>

      <div className="h-[calc(100%-3rem)] min-h-0 overflow-hidden">{children}</div>

      {resizeHandles.map((handle) => (
        <button
          key={handle.direction}
          type="button"
          aria-label={`Resize ${title} ${handle.direction}`}
          onMouseDown={(event) => startInteraction(event, "resize", handle.direction)}
          className={cn("absolute z-30 bg-transparent", handle.className)}
        />
      ))}
    </motion.section>
  );
}

function MenuBar({ focusedWindowId, now, onOpenWindow }) {
  const focusedLabel =
    focusedWindowId === "finder"
      ? "Finder"
      : windowRegistry[focusedWindowId]?.title ?? "Desktop";

  return (
    <div className="absolute inset-x-0 top-0 z-50 flex h-[42px] items-center justify-between border-b border-white/35 bg-[linear-gradient(180deg,rgba(227,214,250,0.92),rgba(216,208,246,0.82))] px-5 shadow-[0_8px_24px_rgba(55,43,88,0.12)] backdrop-blur-xl">
      <div className="flex items-center gap-6 text-[#171717]">
        <button
          type="button"
          onClick={() => onOpenWindow("finder")}
          className="flex items-center gap-3 text-[#171717]"
        >
          <span className="text-[1.2rem] font-bold leading-none"></span>
          <span className="text-[15px] font-extrabold tracking-tight">Nivedita's Portfolio</span>
        </button>

        <div className="hidden items-center gap-5 md:flex">
          {[
            { label: "About", id: "about" },
            { label: "Projects", id: "projects" },
            { label: "Photos", id: "photos" },
            { label: "Contact", id: "contact" },
            { label: "Resume", id: "cv" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenWindow(item.id)}
              className="text-[14px] font-medium text-[#221e2f] transition-opacity hover:opacity-70"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <p className="hidden text-[10px] font-semibold uppercase tracking-[0.34em] text-[#6e6582] xl:block">
        {focusedLabel}
      </p>

      <div className="flex items-center gap-3 text-[#171717]">
        <Search className="h-4 w-4" />
        <Wifi className="h-4 w-4" />
        <UserRound className="h-4 w-4" />
        <BatteryFull className="h-4 w-4" />
        <span className="ml-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#584f69]">
          {now.toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
          })}{" "}
          {now.toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
          })}
        </span>
      </div>
    </div>
  );
}

function DesktopShortcut({
  node,
  selected,
  onSelect,
  onOpen,
  positionClassName,
}) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      onDoubleClick={onOpen}
      whileHover={{ y: -4 }}
      className={cn(
        "absolute z-20 flex w-32 flex-col items-center gap-2.5 rounded-[1.3rem] px-2.5 py-3 text-center transition-colors",
        positionClassName,
        selected && "bg-white/26 backdrop-blur-md",
      )}
    >
      <DesktopItemArtwork kind={node.kind === "folder" ? "folder" : node.kind} selected={selected} />
      <div>
        <p className="text-sm font-semibold leading-5 text-[#2b2421] [overflow-wrap:anywhere]">
          {node.label}
        </p>
      </div>
    </motion.button>
  );
}

const createSignatureFragments = (
  text,
  { spreadX, spreadY, rotateBase, scaleBase, delayStep },
) => {
  const characters = Array.from(text);
  const center = (characters.length - 1) / 2;

  return characters.map((character, index) => {
    const distanceFromCenter = index - center;
    const direction =
      distanceFromCenter === 0 ? (index % 2 === 0 ? 1 : -1) : Math.sign(distanceFromCenter);
    const normalizedDistance = Math.abs(distanceFromCenter) / Math.max(center, 1);
    const wave = Math.sin(((index + 1) / (characters.length + 1)) * Math.PI);
    const isSpace = character === " ";

    return {
      key: `${text}-${index}`,
      value: isSpace ? "\u00A0" : character,
      scatterX: isSpace
        ? 0
        : direction * (spreadX * (0.65 + normalizedDistance * 0.95)),
      scatterY: isSpace
        ? 0
        : (index % 2 === 0 ? -1 : 1) * (spreadY * (0.7 + wave * 0.7)),
      rotate: isSpace
        ? 0
        : direction * (rotateBase * (0.8 + normalizedDistance * 0.9)),
      scale: isSpace ? 1 : scaleBase + wave * 0.03,
      delay: index * delayStep,
    };
  });
};

function DesktopSignature({ muted = false }) {
  const prefersReducedMotion = useReducedMotion();
  const [titleHovered, setTitleHovered] = useState(false);
  const hoverOffsetX = useSpring(0, { stiffness: 210, damping: 24, mass: 0.5 });
  const hoverOffsetY = useSpring(0, { stiffness: 210, damping: 24, mass: 0.5 });
  const highlightShiftX = useTransform(hoverOffsetX, (value) => value * 1.8);
  const highlightShiftY = useTransform(hoverOffsetY, (value) => value * 1.45);
  const nameShiftX = useTransform(hoverOffsetX, (value) => value * 0.5);
  const nameShiftY = useTransform(hoverOffsetY, (value) => value * 0.36);
  const nameRotate = useTransform(hoverOffsetX, (value) => value * 0.12);
  const portfolioShiftX = useTransform(hoverOffsetX, (value) => value * 0.72);
  const portfolioShiftY = useTransform(hoverOffsetY, (value) => value * 0.5);
  const portfolioRotate = useTransform(hoverOffsetX, (value) => value * 0.16);
  const nameFragments = useMemo(
    () =>
      createSignatureFragments("Nivedita Gulia's", {
        spreadX: 18,
        spreadY: 10,
        rotateBase: 6,
        scaleBase: 1.05,
        delayStep: 0.015,
      }),
    [],
  );
  const portfolioFragments = useMemo(
    () =>
      createSignatureFragments("Portfolio", {
        spreadX: 28,
        spreadY: 16,
        rotateBase: 8.5,
        scaleBase: 1.075,
        delayStep: 0.02,
      }),
    [],
  );
  const burstActive = titleHovered && !prefersReducedMotion && !muted;

  const handleTitleMove = (event) => {
    if (prefersReducedMotion || muted) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const normalizedX = ((event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
    const normalizedY = ((event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;

    hoverOffsetX.set(normalizedX * 18);
    hoverOffsetY.set(normalizedY * 14);
  };

  const resetTitleMotion = () => {
    setTitleHovered(false);
    hoverOffsetX.set(0);
    hoverOffsetY.set(0);
  };

  return (
    <motion.div
      initial={false}
      animate={{
        opacity: muted ? 0.16 : 1,
        scale: muted ? 0.985 : 1,
        y: muted ? -2 : 0,
      }}
      transition={{ duration: 0.42, ease: transitionEase }}
      className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
    >
      <div className="relative -mt-6 flex w-full max-w-[82rem] flex-col items-center px-10 text-center">
        <motion.div
          className="absolute inset-x-[4%] top-[2%] h-[82%] rounded-[4rem] bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.72)_0%,rgba(255,246,250,0.32)_34%,rgba(246,226,236,0.12)_56%,transparent_76%)] blur-3xl"
          animate={{
            opacity: muted ? 0.14 : titleHovered ? 0.42 : 0.22,
            scale: muted ? 0.97 : titleHovered ? 1.08 : 1,
          }}
          transition={{ duration: 0.35, ease: transitionEase }}
          style={prefersReducedMotion || muted ? undefined : { x: highlightShiftX, y: highlightShiftY }}
        />
        <motion.div
          className="absolute left-1/2 top-[48%] h-44 w-[34rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,146,184,0.24)_0%,rgba(255,146,184,0.1)_42%,transparent_74%)] blur-3xl"
          animate={{
            opacity: muted ? 0.12 : titleHovered ? 0.4 : 0.18,
            scale: muted ? 0.96 : titleHovered ? 1.05 : 1,
          }}
          transition={{ duration: 0.35, ease: transitionEase }}
          style={prefersReducedMotion || muted ? undefined : { x: highlightShiftX, y: highlightShiftY }}
        />

        <motion.div
          className={cn(
            "pointer-events-auto relative z-10 flex flex-col items-center",
            muted && "pointer-events-none",
          )}
          onHoverStart={() => {
            if (!prefersReducedMotion && !muted) {
              setTitleHovered(true);
            }
          }}
          onHoverEnd={resetTitleMotion}
          onMouseMove={handleTitleMove}
          style={
            prefersReducedMotion || muted
              ? undefined
              : {
                  transformPerspective: 1200,
                }
          }
        >
          <motion.h1
            initial={{ opacity: 0, y: 26, filter: "blur(10px)" }}
            animate={{
              opacity: muted ? 0.74 : 1,
              y: muted ? 2 : [0, -3, 0],
              filter: muted ? "blur(0px)" : "blur(0px)",
            }}
            transition={{
              opacity: { duration: 0.55, ease: transitionEase },
              y: muted
                ? { duration: 0.32, ease: transitionEase }
                : {
                    duration: 6.2,
                    repeat: Infinity,
                    repeatType: "mirror",
                    ease: "easeInOut",
                  },
              filter: { duration: 0.55, ease: transitionEase },
            }}
            className="font-wallpaper text-[clamp(4.8rem,9vw,8.6rem)] leading-[0.92] tracking-[-0.075em]"
            style={{
              textShadow:
                "0 1px 0 rgba(255,255,255,0.82), 0 12px 28px rgba(255,255,255,0.24), 0 24px 44px rgba(201,171,184,0.2)",
              color: muted ? "rgba(139,113,124,0.58)" : "#745764",
            }}
          >
            <motion.span
              className="inline-flex will-change-transform"
              style={
                prefersReducedMotion || muted
                  ? undefined
                  : {
                      x: nameShiftX,
                      y: nameShiftY,
                      rotate: nameRotate,
                    }
              }
            >
              {nameFragments.map((fragment) => (
                <motion.span
                  key={fragment.key}
                  className="inline-block will-change-transform"
                  animate={
                    burstActive
                      ? {
                          x: [0, fragment.scatterX, 0],
                          y: [0, fragment.scatterY, 0],
                          rotate: [0, fragment.rotate, 0],
                          scale: [1, fragment.scale, 1],
                          filter: ["blur(0px)", "blur(0.8px)", "blur(0px)"],
                        }
                      : {
                          x: 0,
                          y: 0,
                          rotate: 0,
                          scale: 1,
                          filter: "blur(0px)",
                        }
                  }
                  transition={
                    burstActive
                      ? {
                          duration: 0.82,
                          delay: fragment.delay,
                          ease: transitionEase,
                          times: [0, 0.4, 1],
                        }
                      : {
                          type: "spring",
                          stiffness: 270,
                          damping: 24,
                          mass: 0.7,
                        }
                  }
                >
                  {fragment.value}
                </motion.span>
              ))}
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22, scale: 0.98, filter: "blur(8px)" }}
            animate={{
              opacity: muted ? 0.74 : 1,
              y: muted ? 1 : [0, 4, 0],
              scale: muted ? 0.995 : 1,
              filter: "blur(0px)",
            }}
            transition={{
              opacity: { duration: 0.68, delay: 0.08, ease: transitionEase },
              scale: { duration: 0.52, delay: 0.08, ease: transitionEase },
              filter: { duration: 0.68, delay: 0.08, ease: transitionEase },
              y: muted
                ? { duration: 0.32, ease: transitionEase }
                : {
                    duration: 7.4,
                    repeat: Infinity,
                    repeatType: "mirror",
                    ease: "easeInOut",
                  },
            }}
            className="-mt-3 font-wallpaper text-[clamp(6.4rem,14vw,12rem)] leading-[0.86] tracking-[-0.09em]"
            style={{
              textShadow:
                "0 1px 0 rgba(255,255,255,0.68), 0 16px 36px rgba(214,99,148,0.22), 0 28px 56px rgba(214,99,148,0.12)",
              color: muted ? "#d9a4be" : "#c8467f",
            }}
          >
            <motion.span
              className="inline-flex will-change-transform"
              style={
                prefersReducedMotion || muted
                  ? undefined
                  : {
                      x: portfolioShiftX,
                      y: portfolioShiftY,
                      rotate: portfolioRotate,
                    }
              }
            >
              {portfolioFragments.map((fragment) => (
                <motion.span
                  key={fragment.key}
                  className="inline-block will-change-transform"
                  animate={
                    burstActive
                      ? {
                          x: [0, fragment.scatterX, 0],
                          y: [0, fragment.scatterY, 0],
                          rotate: [0, fragment.rotate, 0],
                          scale: [1, fragment.scale, 1],
                          filter: ["blur(0px)", "blur(1px)", "blur(0px)"],
                        }
                      : {
                          x: 0,
                          y: 0,
                          rotate: 0,
                          scale: 1,
                          filter: "blur(0px)",
                        }
                  }
                  transition={
                    burstActive
                      ? {
                          duration: 0.88,
                          delay: fragment.delay,
                          ease: transitionEase,
                          times: [0, 0.38, 1],
                        }
                      : {
                          type: "spring",
                          stiffness: 260,
                          damping: 24,
                          mass: 0.72,
                        }
                  }
                >
                  {fragment.value}
                </motion.span>
              ))}
            </motion.span>
          </motion.p>
        </motion.div>
      </div>
    </motion.div>
  );
}

function DesktopScene({
  now,
  desktopViewport,
  openWindowIds,
  minimizedWindowIds,
  focusedWindowId,
  orderedVisibleWindowIds,
  windowBoundsById,
  finderPath,
  finderSelectionId,
  selectedDesktopItemId,
  onBackgroundClick,
  onNavigateFinder,
  onSelectFinderItem,
  onOpenFinderItem,
  onSelectDesktopItem,
  onOpenDesktopItem,
  onOpenWindow,
  onCloseWindow,
  onMinimizeWindow,
  onResetWindow,
  onBoundsChange,
}) {
  const openDockApps = dockApps
    .filter(
      (app) =>
        openWindowIds.includes(app.id) && !minimizedWindowIds.includes(app.id),
    )
    .map((app) => app.id);

  return (
    <div className="relative hidden h-screen overflow-hidden lg:block">
      <div
        className="pointer-events-none absolute inset-0 bg-[#fff9fb]"
        style={{
          backgroundImage: `url(${chatGptWallpaper})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))]" />
      <div className="pointer-events-none absolute inset-0 opacity-18 bg-[linear-gradient(115deg,transparent_0%,rgba(255,255,255,0.06)_18%,transparent_34%),linear-gradient(200deg,transparent_18%,rgba(255,255,255,0.05)_40%,transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[16%] top-[14%] h-[20rem] w-[20rem] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.16)_0%,transparent_72%)] blur-3xl" />
        <div className="absolute right-[14%] bottom-[18%] h-[18rem] w-[18rem] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.12)_0%,transparent_72%)] blur-3xl" />
      </div>

      <MenuBar focusedWindowId={focusedWindowId} now={now} onOpenWindow={onOpenWindow} />

      <main
        className="absolute inset-x-0 bottom-0 overflow-hidden"
        style={{ top: menuBarHeight }}
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) {
            onBackgroundClick();
          }
        }}
      >
        <DesktopSignature muted={orderedVisibleWindowIds.length > 0} />

        {desktopShortcuts.map((shortcut) => {
          const node = getFinderNode(shortcut.id);
          return (
            <DesktopShortcut
              key={shortcut.id}
              node={node}
              selected={selectedDesktopItemId === shortcut.id}
              positionClassName={shortcut.positionClassName}
              onSelect={() => onSelectDesktopItem(shortcut.id)}
              onOpen={() => onOpenDesktopItem(shortcut.id)}
            />
          );
        })}

        <AnimatePresence>
          {orderedVisibleWindowIds.map((windowId, index) => {
            const meta = windowRegistry[windowId];
            const bounds = windowBoundsById[windowId];
            if (!meta || !bounds) return null;

            return (
              <WindowFrame
                key={windowId}
                windowId={windowId}
                bounds={bounds}
                viewport={desktopViewport}
                title={meta.title}
                subtitle={meta.subtitle}
                isFocused={focusedWindowId === windowId}
                zIndex={20 + index}
                canClose={meta.closable !== false}
                canMinimize={meta.minimizable !== false}
                onFocus={onOpenWindow}
                onClose={onCloseWindow}
                onMinimize={onMinimizeWindow}
                onReset={onResetWindow}
                onBoundsChange={onBoundsChange}
              >
                {windowId === "finder" ? (
                  <FinderWindowContent
                    finderPath={finderPath}
                    finderSelectionId={finderSelectionId}
                    onNavigateFinder={onNavigateFinder}
                    onSelectFinderItem={onSelectFinderItem}
                    onOpenFinderItem={onOpenFinderItem}
                    onOpenWindow={onOpenWindow}
                  />
                ) : (
                  <AppWindowContent windowId={windowId} onOpenWindow={onOpenWindow} />
                )}
              </WindowFrame>
            );
          })}
        </AnimatePresence>
      </main>

      <MacOSDock
        apps={dockApps}
        onAppClick={onOpenWindow}
        openApps={openDockApps}
        className="absolute bottom-4 left-1/2 z-50 -translate-x-1/2"
      />
    </div>
  );
}

function MobileScene({
  now,
  openWindowIds,
  minimizedWindowIds,
  focusedWindowId,
  finderPath,
  finderSelectionId,
  onNavigateFinder,
  onSelectFinderItem,
  onOpenFinderItem,
  onOpenWindow,
  onCloseWindow,
}) {
  const activeWindowId = focusedWindowId ?? null;
  const openDockApps = dockApps
    .filter(
      (app) =>
        openWindowIds.includes(app.id) && !minimizedWindowIds.includes(app.id),
    )
    .map((app) => app.id);
  const mobileApps = [
    { id: "finder", label: "Finder", icon: finderIcon },
    { id: "about", label: "About", icon: folderIcon },
    { id: "projects", label: "Projects", icon: folderIcon },
    { id: "photos", label: "Photos", icon: photosIcon },
    { id: "cv", label: "CV", icon: previewIcon },
    { id: "contact", label: "Contact", icon: folderIcon },
    { id: "terminal", label: "Terminal", icon: terminalIcon },
    { id: "minesweeper", label: "Playground", icon: gameCenterIcon },
  ];
  const mobileDockApps = [
    { id: "finder", label: "Finder", icon: finderIcon },
    { id: "photos", label: "Photos", icon: photosIcon },
    { id: "mail", label: "Mail", icon: mailIcon },
    { id: "trash", label: "Trash", icon: trashFullIcon },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-black lg:hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-[#fff9fb]"
        style={{
          backgroundImage: `url(${chatGptWallpaper})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))]" />
      <div className="pointer-events-none absolute inset-0 opacity-18 bg-[linear-gradient(120deg,transparent_15%,rgba(255,255,255,0.08)_34%,transparent_50%),linear-gradient(200deg,transparent_18%,rgba(255,255,255,0.05)_38%,transparent_60%)]" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-[430px] flex-col px-4 pb-6 pt-3">
        <div className="flex items-center justify-between px-2 text-[15px] font-semibold text-[#1f1b2f]">
          <span>
            {now.toLocaleTimeString("en-US", {
              hour: "numeric",
              minute: "2-digit",
            })}
          </span>
          <div className="absolute left-1/2 top-3 h-8 w-32 -translate-x-1/2 rounded-full bg-[#111015]/92 shadow-[0_6px_12px_rgba(0,0,0,0.2)]" />
          <div className="flex items-center gap-2">
            <Wifi className="h-4 w-4" />
            <BatteryFull className="h-4 w-4" />
          </div>
        </div>

        {!activeWindowId ? (
          <>
            <div className="pt-14">
              <div className="grid grid-cols-4 gap-x-3 gap-y-7">
                {mobileApps.map((app) => {
                  const active = openDockApps.includes(app.id);
                  return (
                    <motion.button
                      key={app.id}
                      type="button"
                      onClick={() => onOpenWindow(app.id)}
                      whileTap={{ scale: 0.94 }}
                      className="flex flex-col items-center gap-2 text-center"
                    >
                      <div
                        className={cn(
                          "flex h-[4.35rem] w-[4.35rem] items-center justify-center rounded-[1.3rem] bg-white/38 p-2.5 shadow-[0_12px_24px_rgba(57,44,79,0.14)] ring-1 ring-white/50 backdrop-blur-xl",
                          active && "bg-white/52",
                        )}
                      >
                        <img src={app.icon} alt="" aria-hidden="true" className="h-full w-full object-contain" />
                      </div>
                      <span className="text-[11px] font-medium text-[#251f33]">
                        {app.label}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="mt-auto px-1 pb-2 pt-8">
              <div className="rounded-[2rem] border border-white/55 bg-white/28 px-4 py-3 shadow-[0_18px_40px_rgba(61,46,85,0.18)] backdrop-blur-2xl">
                <div className="flex items-end justify-between gap-2">
                  {mobileDockApps.map((app) => (
                    <button
                      key={app.id}
                      type="button"
                      onClick={() => onOpenWindow(app.id)}
                      className="relative flex flex-col items-center"
                    >
                      <img src={app.icon} alt={app.label} className="h-14 w-14 object-contain" />
                      {openDockApps.includes(app.id) ? (
                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#b34d74]" />
                      ) : (
                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-transparent" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </>
        ) : null}
      </div>

      <AnimatePresence mode="wait">
        {activeWindowId ? (
          <motion.section
            key={activeWindowId}
            initial={{ opacity: 0, y: 26, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.985 }}
            transition={{ duration: 0.34, ease: transitionEase }}
            className="absolute inset-x-2 bottom-2 top-12 overflow-hidden rounded-[2rem] border border-white/85 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(248,244,241,0.96))] shadow-[0_32px_100px_rgba(72,48,58,0.16)]"
          >
            <div className="flex h-12 items-center justify-between border-b border-[#171717]/7 bg-white/46 px-4">
              <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onCloseWindow(activeWindowId)}
                disabled={windowRegistry[activeWindowId]?.closable === false}
                className={cn(
                  "h-3.5 w-3.5 rounded-full",
                  windowRegistry[activeWindowId]?.closable === false
                    ? "bg-[#ff8b80]/40"
                    : "bg-[#ff8b80]",
                )}
              />
              <span className="h-3.5 w-3.5 rounded-full bg-[#ffd36f]" />
              <span className="h-3.5 w-3.5 rounded-full bg-[#6cd98b]" />
            </div>

            <div className="text-center">
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#998b84]">
                {windowRegistry[activeWindowId]?.subtitle}
              </p>
              <p className="mt-0.5 text-sm font-semibold text-[#2f2826]">
                {windowRegistry[activeWindowId]?.title}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenWindow("finder")}
              className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7e726c]"
            >
              Home
            </button>
          </div>

            <div className="h-[calc(100%-3rem)] min-h-0 overflow-hidden">
              {activeWindowId === "finder" ? (
                <FinderWindowContent
                  compact
                finderPath={finderPath}
                finderSelectionId={finderSelectionId}
                onNavigateFinder={onNavigateFinder}
                onSelectFinderItem={onSelectFinderItem}
                onOpenFinderItem={onOpenFinderItem}
                onOpenWindow={onOpenWindow}
              />
            ) : (
              <AppWindowContent windowId={activeWindowId} onOpenWindow={onOpenWindow} />
            )}
          </div>
          </motion.section>
        ) : null}
      </AnimatePresence>

      <div className="pointer-events-none absolute bottom-2 left-1/2 z-40 h-1.5 w-32 -translate-x-1/2 rounded-full bg-[#121016]/70" />
    </div>
  );

}

export default function PortfolioDesktop() {
  const [now, setNow] = useState(() => new Date());
  const [desktopViewport, setDesktopViewport] = useState(() => getDesktopViewport());
  const [windowBoundsById, setWindowBoundsById] = useState(() =>
    createDefaultBounds(getDesktopViewport()),
  );
  const [openWindowIds, setOpenWindowIds] = useState([]);
  const [minimizedWindowIds, setMinimizedWindowIds] = useState([]);
  const [windowOrder, setWindowOrder] = useState([]);
  const [finderPath, setFinderPath] = useState(["root"]);
  const [finderSelectionId, setFinderSelectionId] = useState(null);
  const [selectedDesktopItemId, setSelectedDesktopItemId] = useState(null);

  useEffect(() => {
    const updateClock = () => setNow(new Date());
    const intervalId = window.setInterval(updateClock, 60_000);
    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const nextViewport = getDesktopViewport();
      const nextDefaults = createDefaultBounds(nextViewport);
      setDesktopViewport(nextViewport);
      setWindowBoundsById((current) =>
        Object.fromEntries(
          Object.entries({ ...nextDefaults, ...current }).map(([windowId, bounds]) => [
            windowId,
            clampBounds(
              {
                ...bounds,
                minWidth:
                  current[windowId]?.minWidth ?? nextDefaults[windowId].minWidth,
                minHeight:
                  current[windowId]?.minHeight ?? nextDefaults[windowId].minHeight,
              },
              nextViewport,
            ),
          ]),
        ),
      );
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const orderedVisibleWindowIds = useMemo(
    () =>
      windowOrder.filter(
        (windowId) =>
          openWindowIds.includes(windowId) && !minimizedWindowIds.includes(windowId),
      ),
    [openWindowIds, minimizedWindowIds, windowOrder],
  );

  const focusedWindowId = orderedVisibleWindowIds.at(-1) ?? null;

  const focusWindow = (windowId) => {
    setWindowOrder((current) => [
      ...current.filter((id) => id !== windowId),
      windowId,
    ]);
  };

  const openWindow = (windowId) => {
    setOpenWindowIds((current) =>
      current.includes(windowId) ? current : [...current, windowId],
    );
    setMinimizedWindowIds((current) => current.filter((id) => id !== windowId));
    focusWindow(windowId);
    setWindowBoundsById((current) => {
      if (current[windowId]) return current;
      const nextDefaults = createDefaultBounds(desktopViewport);
      return { ...current, [windowId]: nextDefaults[windowId] };
    });
  };

  const closeWindow = (windowId) => {
    setOpenWindowIds((current) => current.filter((id) => id !== windowId));
    setMinimizedWindowIds((current) => current.filter((id) => id !== windowId));
    setWindowOrder((current) => current.filter((id) => id !== windowId));
  };

  const minimizeWindow = (windowId) => {
    if (windowId === "finder") return;
    setMinimizedWindowIds((current) =>
      current.includes(windowId) ? current : [...current, windowId],
    );
  };

  const resetWindow = (windowId) => {
    const nextDefaults = createDefaultBounds(desktopViewport);
    setWindowBoundsById((current) => ({
      ...current,
      [windowId]: nextDefaults[windowId],
    }));
    openWindow(windowId);
  };

  const updateWindowBounds = (windowId, nextBounds) => {
    setWindowBoundsById((current) => ({
      ...current,
      [windowId]: nextBounds,
    }));
  };

  const navigateFinder = (nodeId) => {
    if (nodeId === "root") {
      setFinderPath(["root"]);
      setFinderSelectionId(null);
      setSelectedDesktopItemId(null);
      return;
    }

    const node = getFinderNode(nodeId);
    if (!node) return;

    if (node.kind === "folder") {
      const path = findFinderPath(nodeId);
      if (path) {
        setFinderPath(path);
        setFinderSelectionId(null);
      }
      return;
    }

    if (node.windowId) {
      openWindow(node.windowId);
    }
  };

  const selectFinderItem = (nodeId) => {
    setFinderSelectionId(nodeId);
  };

  const openFinderItem = (nodeId) => {
    const node = getFinderNode(nodeId);
    if (!node) return;

    if (node.kind === "folder") {
      navigateFinder(node.id);
      return;
    }

    if (node.windowId) {
      openWindow(node.windowId);
    }
  };

  const openDesktopItem = (nodeId) => {
    const node = getFinderNode(nodeId);
    if (!node) return;
    setSelectedDesktopItemId(nodeId);

    if (node.kind === "folder") {
      navigateFinder(nodeId);
      openWindow("finder");
      return;
    }

    if (node.windowId) {
      openWindow(node.windowId);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f7f1eb] text-[#171717]">
      <DesktopScene
        now={now}
        desktopViewport={desktopViewport}
        openWindowIds={openWindowIds}
        minimizedWindowIds={minimizedWindowIds}
        focusedWindowId={focusedWindowId}
        orderedVisibleWindowIds={orderedVisibleWindowIds}
        windowBoundsById={windowBoundsById}
        finderPath={finderPath}
        finderSelectionId={finderSelectionId}
        selectedDesktopItemId={selectedDesktopItemId}
        onBackgroundClick={() => setSelectedDesktopItemId(null)}
        onNavigateFinder={navigateFinder}
        onSelectFinderItem={selectFinderItem}
        onOpenFinderItem={openFinderItem}
        onSelectDesktopItem={setSelectedDesktopItemId}
        onOpenDesktopItem={openDesktopItem}
        onOpenWindow={openWindow}
        onCloseWindow={closeWindow}
        onMinimizeWindow={minimizeWindow}
        onResetWindow={resetWindow}
        onBoundsChange={updateWindowBounds}
      />

      <MobileScene
        now={now}
        openWindowIds={openWindowIds}
        minimizedWindowIds={minimizedWindowIds}
        focusedWindowId={focusedWindowId}
        finderPath={finderPath}
        finderSelectionId={finderSelectionId}
        onNavigateFinder={navigateFinder}
        onSelectFinderItem={selectFinderItem}
        onOpenFinderItem={openFinderItem}
        onOpenWindow={openWindow}
        onCloseWindow={closeWindow}
      />
    </div>
  );
}
