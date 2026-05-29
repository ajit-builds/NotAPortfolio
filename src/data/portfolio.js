import {
  ArrowUpRight,
  Atom,
  Blocks,
  Bot,
  Braces,
  CircuitBoard,
  Cpu,
  Github,
  Layers3,
  Mail,
  PenTool,
  Sparkles,
} from "lucide-react";

export const profile = {
  name: "Ajit Singh",
  github: "https://github.com/ajit-builds",
  email: "mailto:aartianilsingh02@gmail.com",
  linkedin: "https://www.linkedin.com/in/ajit-singh-a47a47371/in",
  tagline: "Building at the intersection of AI, Design & Systems.",
  intro:
    "I explore frontend engineering, AI workflows, visual systems, automation, and digital product thinking while building publicly and learning through experimentation.",
  bio:
    "I study systems by breaking them apart, understanding the underlying patterns, and rebuilding them with improvements. My work spans frontend development, AI workflows, visual design, automation, and multidisciplinary digital systems.",
};

export const navigation = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Timeline", href: "#timeline" },
  { label: "Contact", href: "#contact" },
];

export const principles = [
  "Reverse Engineering",
  "Adaptive Replication",
  "System Decomposition",
  "Iterative Improvement",
];

export const skillGroups = [
  {
    title: "Frontend Engineering",
    icon: Braces,
    skills: ["React", "JavaScript", "Tailwind CSS", "HTML/CSS"],
  },
  {
    title: "Creative Systems",
    icon: PenTool,
    skills: ["UI Design", "Visual Hierarchy", "Branding", "Motion Thinking"],
  },
  {
    title: "AI Workflow Systems",
    icon: Bot,
    skills: ["Prompt Engineering", "AI-assisted Development", "Automation Thinking"],
  },
  {
    title: "Learning Domains",
    icon: CircuitBoard,
    skills: ["Python", "C Programming", "System Design"],
  },
];

export const projects = [
  {
    name: "Thanda",
    github: "https://github.com/ajit-builds/Thanda",
    description:
      "Modern UI-focused frontend project emphasizing visual hierarchy, responsive layout systems, and clean interface structure.",
    focus: ["UI Architecture", "Responsiveness", "Visual Systems"],
  },
  {
    name: "Advertising Agency Website",
    github: "https://github.com/ajit-builds/Advertising-Agency-Website-",
    description:
      "A modern agency-style website focused on branding aesthetics, layout composition, and premium visual presentation.",
    focus: ["Branding", "Layout Composition", "Agency-style UI"],
  },
  {
    name: "Restaurant Webpage",
    github: "https://github.com/ajit-builds/Restaurent_Webpage",
    description:
      "Responsive restaurant interface recreation project focused on layout structuring and UI implementation.",
    focus: ["Responsive Layout", "UI Recreation", "Frontend Structuring"],
  },
  {
    name: "Zomato Clone",
    github: "https://github.com/ajit-builds/zomato-clone-html-css",
    description:
      "Frontend recreation of the Zomato landing experience using HTML and CSS while studying UI replication and responsive layouts.",
    focus: ["UI Replication", "Responsive Design", "HTML/CSS"],
  },
];

export const explorations = [
  { label: "AI Agents", icon: Bot },
  { label: "Automation Systems", icon: Cpu },
  { label: "Frontend Architecture", icon: Layers3 },
  { label: "Creative Coding", icon: Sparkles },
  { label: "Animation", icon: Atom },
  { label: "System Design", icon: Blocks },
  { label: "Content Systems", icon: CircuitBoard },
  { label: "Human + AI Workflows", icon: ArrowUpRight },
];

export const timeline = [
  {
    year: "2024",
    details: ["Started frontend development", "UI exploration", "HTML/CSS learning"],
  },
  {
    year: "2025",
    details: [
      "Built multiple frontend projects",
      "Started JavaScript",
      "Explored AI-assisted workflows",
      "Worked on visual systems",
    ],
  },
  {
    year: "2026",
    details: [
      "Systems thinking",
      "Hackathons",
      "Scalable digital building",
      "AI-native workflows",
      "Portfolio evolution",
    ],
  },
];

export const contactLinks = [
  { label: "GitHub", href: profile.github, icon: Github },
  { label: "Email", href: profile.email, icon: Mail },
  { label: "LinkedIn", href: profile.linkedin, icon: ArrowUpRight },
];
