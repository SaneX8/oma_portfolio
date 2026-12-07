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
  { title: "Backend", items: ["Node.js", "C#", "SQL"] },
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
