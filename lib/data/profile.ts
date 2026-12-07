// Single source of truth for the portfolio content.
// Used both by the page (app/page.tsx) and by the AI assistant (app/api/chat/route.ts),
// so whatever you add here, the chatbot automatically knows about.

export const profile = {
  name: "Santeri Pikkarainen",
  title: "Front-end Developer",
  location: "Finland",
  languages: ["Finnish", "English"],
  email: "santeripikkarainen@gmail.com",
  github: "https://github.com/SaneX8",
  linkedin: "https://linkedin.com/in/santeri-pikkarainen-360a4113a",
  tagline:
    "I build clean, intuitive and reliable web applications — turning ideas into fast, user-centered digital experiences.",
  about: [
    "I'm a frontend-focused IT graduate who enjoys the space where design meets engineering. I care about interfaces that feel effortless, code that stays maintainable, and products that actually solve a problem.",
    "Alongside web development I have a background in data and business intelligence, which helps me build tools that turn information into something people can act on.",
  ],
};

export const skillGroups = [
  { title: "Frontend", items: ["TypeScript", "React", "Next.js", "Flutter"] },
  { title: "Backend", items: ["Node.js", "C#", "Java", "SQL"] },
  { title: "Data & BI", items: ["Power BI", "QlikView"] },
  { title: "Design", items: ["Figma", "UI/UX"] },
] as const;

export type Project = {
  name: string;
  description: string;
  tags: string[];
  live?: string;
  code?: string;
  /** Extra detail only the chatbot uses (not shown on the page). */
  details?: string;
};

export const projects: Project[] = [
  {
    name: "EAN Barcode Generator",
    description:
      "A production-ready web tool for generating printable EAN barcode sheets from CSV or manual input.",
    tags: ["Next.js", "Python", "ReportLab", "Vercel", "Render"],
    live: "https://ean.santeripikkarainen.com/",
    details:
      "Frontend built with Next.js and deployed on Vercel; PDF generation runs in a Python (ReportLab) backend deployed on Render.",
  },
  {
    name: "UIM Herb XP",
    description:
      "A RuneLite plugin for Old School RuneScape Ultimate Ironman players that scans your herbs and calculates the total Herblore XP you can gain from them.",
    tags: ["Java", "RuneLite", "Gradle"],
    code: "https://github.com/SaneX8/uim-herb-xp",
    details:
      "Counts grimy, clean and noted herbs in the inventory, looting bag and seed box, covering every herb from Guam leaf to Torstol. The user picks which potion to make from each herb, and XP and level progress update to match. Herb seeds count as the herbs they would grow (configurable average yield, default 8 per seed). Optional cleaning XP. Shows the current Herblore level and the level after making everything, and updates automatically when inventory, looting bag or seed box contents change. Submitted to the RuneLite Plugin Hub (review pending).",
  },
];

// Paste your CV here as plain text (education, work experience, certificates, etc.).
// The chatbot uses it to answer questions; it is not shown on the page.
export const cv = `
`;

export function buildKnowledge(): string {
  const skills = skillGroups
    .map((g) => `- ${g.title}: ${g.items.join(", ")}`)
    .join("\n");
  const projectText = projects
    .map((p) =>
      [
        `### ${p.name}`,
        p.description,
        p.details,
        `Tech: ${p.tags.join(", ")}`,
        p.live && `Live: ${p.live}`,
        p.code && `Source: ${p.code}`,
      ]
        .filter(Boolean)
        .join("\n")
    )
    .join("\n\n");

  return `
# ${profile.name} — ${profile.title}
Location: ${profile.location}
Languages: ${profile.languages.join(", ")}
Email: ${profile.email}
GitHub: ${profile.github}
LinkedIn: ${profile.linkedin}

## About
${profile.tagline}
${profile.about.join("\n")}

## Skills
${skills}

## Projects
${projectText}
${cv.trim() ? `\n## CV\n${cv.trim()}` : ""}
`.trim();
}
