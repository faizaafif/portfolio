/** App registry: id, window title, default width and icon. Components are mapped in components/window/appComponents.tsx. */

export type AppId =
  | "welcome"
  | "projects"
  | "education"
  | "leetcode"
  | "skills"
  | "about"
  | "resume"
  | "contact"
  | "play"
  | "terminal"
  | "recruiter"
  | "readme-ugao"
  | "readme-smart_desk"
  | "readme-career_consultant"
  | "case-ugao"
  | "case-smart_desk"
  | "case-career_consultant";

export type IconKind =
  | "monitor"
  | "folder"
  | "skills"
  | "person"
  | "document"
  | "envelope"
  | "controller"
  | "terminal"
  | "star";

export type AppMeta = {
  id: AppId;
  title: string;
  width: number;
  icon: IconKind;
  /** Opens maximised (Recruiter mode). */
  maximized?: boolean;
};

export const APPS: Record<AppId, AppMeta> = {
  welcome: { id: "welcome", title: "Welcome.exe", width: 860, icon: "monitor" },
  projects: { id: "projects", title: "Projects", width: 680, icon: "folder" },
  education: { id: "education", title: "Education", width: 620, icon: "folder" },
  leetcode: { id: "leetcode", title: "LeetCode", width: 520, icon: "folder" },
  skills: { id: "skills", title: "Skills.app", width: 620, icon: "skills" },
  about: { id: "about", title: "About.txt", width: 580, icon: "person" },
  resume: { id: "resume", title: "Resume.pdf", width: 540, icon: "document" },
  contact: { id: "contact", title: "Contact.app", width: 500, icon: "envelope" },
  play: { id: "play", title: "Play.exe", width: 480, icon: "controller" },
  terminal: {
    id: "terminal",
    title: "Terminal: competitive_programming",
    width: 560,
    icon: "terminal",
  },
  recruiter: {
    id: "recruiter",
    title: "Recruiter mode",
    width: 900,
    icon: "star",
    maximized: true,
  },
  "readme-ugao": { id: "readme-ugao", title: "ugao/README.md", width: 600, icon: "folder" },
  "readme-smart_desk": {
    id: "readme-smart_desk",
    title: "smart_desk/README.md",
    width: 600,
    icon: "folder",
  },
  "readme-career_consultant": {
    id: "readme-career_consultant",
    title: "ai_career_consultant/README.md",
    width: 600,
    icon: "folder",
  },
  "case-ugao": { id: "case-ugao", title: "ugao/CASE_STUDY.md", width: 760, icon: "document" },
  "case-smart_desk": {
    id: "case-smart_desk",
    title: "smart_desk/CASE_STUDY.md",
    width: 760,
    icon: "document",
  },
  "case-career_consultant": {
    id: "case-career_consultant",
    title: "ai_career_consultant/CASE_STUDY.md",
    width: 760,
    icon: "document",
  },
};

/** Desktop icons, top to bottom. */
export const DESKTOP_ICONS: { label: string; icon: IconKind; opens: AppId }[] = [
  { label: "Home", icon: "monitor", opens: "welcome" },
  { label: "Projects", icon: "folder", opens: "projects" },
  { label: "Education", icon: "folder", opens: "education" },
  { label: "LeetCode", icon: "folder", opens: "leetcode" },
  { label: "Skills", icon: "skills", opens: "skills" },
  { label: "About", icon: "person", opens: "about" },
  { label: "Resume", icon: "document", opens: "resume" },
  { label: "Contact", icon: "envelope", opens: "contact" },
  { label: "Play", icon: "controller", opens: "play" },
];

/** Start menu items. */
export const START_ITEMS: { label: string; opens: AppId }[] = [
  { label: "Welcome", opens: "welcome" },
  { label: "Projects", opens: "projects" },
  { label: "Education", opens: "education" },
  { label: "LeetCode", opens: "leetcode" },
  { label: "Skills", opens: "skills" },
  { label: "About", opens: "about" },
  { label: "Resume", opens: "resume" },
  { label: "Contact", opens: "contact" },
  { label: "Play", opens: "play" },
  { label: "Terminal", opens: "terminal" },
];

/** `?app=` deep-link names → app ids. */
export const DEEP_LINKS: Record<string, AppId> = {
  welcome: "welcome",
  projects: "projects",
  education: "education",
  leetcode: "leetcode",
  skills: "skills",
  about: "about",
  resume: "resume",
  contact: "contact",
  play: "play",
  terminal: "terminal",
  ugao: "readme-ugao",
  smart_desk: "readme-smart_desk",
  career_consultant: "readme-career_consultant",
};

export const TASKBAR_HEIGHT = 52;
export const MOBILE_QUERY = "(max-width: 767px)";
