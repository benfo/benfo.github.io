export interface Project {
  title: string;
  description: string;
  year: string;
  tags: string[];
  url?: string;
  repo?: string;
  featured?: boolean;
}

export interface SocialLink {
  label: string;
  href: string;
  handle?: string;
}

export interface Highlight {
  title: string;
  subtitle: string;
  description: string;
}

export interface SiteConfig {
  name: string;
  domain: string;
  url: string;
  role: string;
  location?: string;
  availability?: string;
  tagline: string;
  about: {
    intro: string;
    paragraphs: string[];
    highlights: Highlight[];
    focusAreas: string[];
  };
  projects: Project[];
  socials: SocialLink[];
}

export const siteConfig: SiteConfig = {
  name: "Ben Fourie",
  domain: "benfourie.com",
  url: "https://www.benfourie.com",
  role: "Full-Stack Software Developer & Engineering Leader",
  tagline:
    "Building delightful web interfaces, modernising software, and creating tools that keep developers in the flow.",
  about: {
    intro:
      "I'm a full-stack software developer and engineering leader. I enjoy creating web applications that are a pleasure to use, and helping teams build software that's easier to maintain.",
    paragraphs: [
      "My side projects usually start with something I want to use myself. I build developer tools, keyboard-first desktop apps, and command-line utilities, mostly in .NET/C#, Go, and TypeScript.",
    ],
    highlights: [
      {
        title: "Development",
        subtitle: "Web interfaces & full-stack development",
        description:
          "My day-to-day work centres on building web interfaces. I care about how they look and feel, and the small details that make them intuitive and enjoyable to use.",
      },
      {
        title: "Tinkering",
        subtitle: "Gadgets, electronics & automation",
        description:
          "I enjoy tinkering with gadgets, electronics, and small automations that make everyday tasks easier.",
      },
      {
        title: "Running",
        subtitle: "Roads, trails & ultras",
        description:
          "Running has been a big part of my life, with plenty of long days on roads and trails, including ultras.",
      },
    ],
    focusAreas: [
      "Web UI Development",
      ".NET & C#",
      "TypeScript & React",
      "Go",
      "Developer Tooling & CLIs",
      "Code Modernisation & Refactoring",
      "Engineering Leadership",
    ],
  },
  projects: [
    {
      title: "upkeep",
      description:
        "Runs a project's services from one terminal screen. It finds your .NET, Node and Docker Compose services, starts them in the right order, shows their status and logs, and keeps them running after you close it.",
      year: "2026",
      tags: ["Go", "TUI", "Docker", "Cross-Platform"],
      url: "https://www.benfourie.com/upkeep/",
      repo: "https://github.com/benfo/upkeep",
      featured: true,
    },
    {
      title: "Oak",
      description:
        "A modern, keyboard-friendly Git GUI for Windows (with experimental Linux support), designed for speed and clarity.",
      year: "2026",
      tags: ["Windows", "Git GUI", "TypeScript"],
      url: "https://www.benfourie.com/oak/",
      repo: "https://github.com/benfo/oak",
      featured: true,
    },
    {
      title: "syscope",
      description:
        "A terminal task manager that explains what your system is doing: processes, performance, GPU, and ports, on Windows, Linux, and macOS.",
      year: "2026",
      tags: ["Go", "TUI", "Cross-Platform", "System Monitor"],
      repo: "https://github.com/benfo/syscope",
      featured: true,
    },
    {
      title: "Calendar for Command Palette",
      description:
        "A Microsoft PowerToys Command Palette extension that shows your daily schedule and lets you join Teams, Zoom, Meet, or Webex meetings in a single keystroke.",
      year: "2026",
      tags: ["C#", ".NET", "PowerToys", "Windows"],
      repo: "https://github.com/benfo/cmdpal-calendar",
      featured: true,
    },
    {
      title: "browser-router",
      description:
        "Set it as your default browser on Windows, macOS, or Linux to automatically route and open each URL in the specific browser or profile you choose by rule.",
      year: "2026",
      tags: ["Go", "Cross-Platform", "CLI"],
      repo: "https://github.com/benfo/browser-router",
      featured: true,
    },
    {
      title: "flow",
      description:
        "A keyboard-driven terminal dashboard for developers to browse Jira tasks, update statuses, and manage linked Git branches without leaving the terminal.",
      year: "2026",
      tags: ["Go", "TUI", "Jira", "Git"],
      repo: "https://github.com/benfo/flow",
      featured: true,
    },
    {
      title: "QR Code Generator",
      description:
        "A fast, free, client-side QR code generator web app with zero tracking or clutter.",
      year: "2024",
      tags: ["TypeScript", "React", "Vite"],
      url: "https://www.benfourie.com/qr/",
      repo: "https://github.com/benfo/qr",
      featured: false,
    },
  ],
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/benfo",
      handle: "@benfo",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/benfourie",
      handle: "in/benfourie",
    },
    {
      label: "X / Twitter",
      href: "https://x.com/benfourie",
      handle: "@benfourie",
    },
  ],
};
