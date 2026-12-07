// Single source of truth for the portfolio content.
// Used both by the page (app/page.tsx) and by the AI assistant (app/api/chat/route.ts),
// so whatever you add here, the chatbot automatically knows about.

export const profile = {
  name: "Santeri Pikkarainen",
  title: "Front-end Developer",
  location: "Finland",
  languages: ["Finnish (native)", "English (good)", "Swedish (basic)", "Japanese (basic)"],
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
    name: "Reflex Arena",
    description:
      "A fast-paced browser reflex game: read the enemy's attack, click the matching stance and swap gear before time runs out — across a 3-act campaign with bosses and perks.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Web Audio API"],
    live: "https://reflex.santeripikkarainen.com/",
    code: "https://github.com/SaneX8/reflex-arena",
    details:
      "The enemy attacks with one of three styles (Arc, Blade, Bolt); the player clicks the matching stance icon, which appears in random spots, and switches to the matching gear (staff, sword, bow) with the A/S/D keys. Faster reactions give more XP (Perfect vs Good), and feint attacks change mid-swing to punish guessing. The campaign has 3 acts (Ember Outskirts, Frozen Citadel, The Hollow Throne), each with 4 waves and an HP boss; after every wave the player picks one of three perks. Beating the campaign unlocks Endless mode. Also includes three difficulty levels, combo multiplier and hype texts, persistent progression with achievements and unlockable arena themes (saved in localStorage), and procedurally generated background music built with the Web Audio API that changes for boss fights. Game logic is built around a React reducer. Playable online at reflex.santeripikkarainen.com; source code is on GitHub.",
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
Note: this CV may be slightly out of date. For his current situation, suggest contacting him.

Profile: IT graduate (Bachelor of Business Administration, IT) specialised in frontend technologies. Learns new tools and systems quickly, works efficiently under pressure and fits naturally into a team. Looking for roles where he can use his skills and grow as a software developer.

Strengths: problem solving, teamwork, ability to learn, accuracy and attention to detail, working under pressure.

Education:
- 2024 — LAB University of Applied Sciences: Bachelor of Business Administration in IT (IT-tradenomi)
- 2017 — Omnia Leppävaara: Vocational qualification in ICT (Datanomi), software development track

Work experience:
- 08/2024 – Salesperson, Alepa Lintuvaara (full-time). Customer service at the checkout and in the store, shelving, quality control of fresh products and keeping the store tidy. Also works as evening shift lead, making sure remaining tasks get done on time and delegating work to the team as needed.
- 05/2023 – 07/2023 Maintenance Planner, HSY (Helsinki Region Environmental Services) (full-time). Data visualisation with QlikView, turning raw data into user-friendly charts.
- 01/2022 – 03/2023 QlikView Designer, HSY (part-time). Data visualisation with QlikView, turning raw data into user-friendly charts.
- 03/2016 – 07/2016 Junior Sitebuilder, Frantic Helsinki (full-time). Updated a client's website HTML and CSS content; the work also required JavaScript, FreeMarker and XML.

Technical skills (from CV): HTML, CSS, JavaScript, Java, Next.js, C#, SQL, XML, Git/GitHub, data visualisation, Kanban/agile ways of working.

Languages: Finnish (native), English (good), Swedish (basic), Japanese (basic).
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
