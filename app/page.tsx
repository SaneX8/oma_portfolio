"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import {
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Sun,
  X,
  Code2,
  Server,
  BarChart3,
  Palette,
} from "lucide-react";
import ChatUI from "@/components/ui/ChatUI";

import { profile, projects, skillGroups as skillData } from "@/lib/data/profile";

const EMAIL = profile.email;
const GITHUB = profile.github;
const LINKEDIN = profile.linkedin;

const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "ask", label: "Ask AI" },
  { id: "contact", label: "Contact" },
];

const skillIcons: Record<string, typeof Code2> = {
  Frontend: Code2,
  Backend: Server,
  "Data & BI": BarChart3,
  Design: Palette,
};

const skillGroups = skillData.map((g) => ({
  ...g,
  icon: skillIcons[g.title] ?? Code2,
}));

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.5, ease: "easeOut" },
};

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-10">
      <p className="font-mono text-sm text-primary mb-2">{eyebrow}</p>
      <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
        {title}
      </h2>
    </div>
  );
}

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const isDark = !mounted || resolvedTheme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border bg-card/50 text-muted-foreground transition hover:text-foreground hover:border-primary/50"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {mounted && (isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />)}
    </button>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled || open
          ? "border-b bg-background/70 backdrop-blur-lg"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a href="#" className="font-mono text-sm font-semibold tracking-tight">
          santeri<span className="text-primary">.dev</span>
        </a>

        <div className="hidden items-center gap-8 sm:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-sm text-muted-foreground transition hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 sm:hidden">
          <ThemeToggle />
          <button
            onClick={() => setOpen(!open)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t px-6 py-4 sm:hidden">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setOpen(false)}
              className="block py-2 text-muted-foreground hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

export default function Portfolio() {
  return (
    <div className="relative overflow-x-hidden">
      <Nav />

      {/* Hero */}
      <section className="relative">
        <div className="bg-grid pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />

        <div className="relative mx-auto flex min-h-[90vh] max-w-5xl flex-col justify-center px-6 pt-24 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-card/60 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Open to new opportunities
            </div>

            <h1 className="text-4xl font-semibold tracking-tight min-[400px]:text-5xl sm:text-7xl">
              {profile.name}
            </h1>
            <p className="mt-4 text-2xl font-medium tracking-tight text-muted-foreground sm:text-3xl">
              {profile.title}
            </p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {profile.tagline}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/25 transition hover:opacity-90"
              >
                View my work
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border bg-card/60 px-6 py-3 text-sm font-medium backdrop-blur transition hover:border-primary/50"
              >
                Get in touch
              </a>
              <div className="ml-1 flex items-center gap-1">
                <a
                  href={GITHUB}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="rounded-full p-2 text-muted-foreground transition hover:text-foreground"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a
                  href={LINKEDIN}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-full p-2 text-muted-foreground transition hover:text-foreground"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <main className="mx-auto max-w-5xl space-y-32 px-6 pb-32">
        {/* About */}
        <motion.section id="about" {...fadeUp}>
          <SectionHeading eyebrow="01 / about" title="About me" />
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
            <div className="space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {profile.about.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-4 self-start">
              {[
                { value: "10+", label: "Technologies" },
                { value: "Frontend", label: "Main focus" },
                { value: "2024", label: "IT graduate, LAB" },
                { value: "FI / EN", label: "Languages" },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl border bg-card p-5">
                  <div className="text-2xl font-semibold tracking-tight">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Skills */}
        <motion.section id="skills" {...fadeUp}>
          <SectionHeading eyebrow="02 / skills" title="What I work with" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map(({ title, icon: Icon, items }) => (
              <div
                key={title}
                className="rounded-2xl border bg-card p-6 transition hover:border-primary/40"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mb-3 font-medium">{title}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border bg-secondary/50 px-2 py-1 font-mono text-xs text-muted-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Projects */}
        <motion.section id="projects" {...fadeUp}>
          <SectionHeading eyebrow="03 / projects" title="Selected work" />
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project, i) => {
              const href = project.live ?? project.code;
              return (
                <motion.article
                  key={project.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className={`group relative flex flex-col rounded-2xl border bg-card p-6 transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 ${
                    projects.length % 2 === 1 && i === 0 ? "md:col-span-2" : ""
                  }`}
                >
                  <div className="mb-3 flex items-start justify-between gap-4">
                    <h3 className="text-xl font-semibold tracking-tight">
                      {project.name}
                    </h3>
                    {href && (
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                    )}
                  </div>
                  <p className="mb-6 flex-1 leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-accent px-2.5 py-0.5 font-mono text-xs text-accent-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {(project.live || project.code) && (
                    <div className="mt-6 flex gap-4 text-sm">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-primary hover:underline after:absolute after:inset-0"
                        >
                          Live site →
                        </a>
                      )}
                      {project.code && (
                        <a
                          href={project.code}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`relative z-10 font-medium text-primary hover:underline ${
                            project.live ? "" : "after:absolute after:inset-0"
                          }`}
                        >
                          Source code →
                        </a>
                      )}
                    </div>
                  )}
                </motion.article>
              );
            })}
          </div>
        </motion.section>

        {/* AI chat */}
        <motion.section id="ask" {...fadeUp}>
          <SectionHeading eyebrow="04 / ask" title="Ask my AI assistant" />
          <p className="-mt-6 mb-8 max-w-xl text-muted-foreground">
            Curious about my projects? Ask the assistant — it knows what
            I&apos;ve built and how.
          </p>
          <ChatUI />
        </motion.section>

        {/* Contact */}
        <motion.section id="contact" {...fadeUp}>
          <div className="relative overflow-hidden rounded-3xl border bg-card px-6 py-16 text-center sm:px-16">
            <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[560px] -translate-x-1/2 rounded-full bg-primary/20 blur-[100px]" />
            <p className="relative font-mono text-sm text-primary">
              05 / contact
            </p>
            <h2 className="relative mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              Let&apos;s build something together
            </h2>
            <p className="relative mx-auto mt-4 max-w-md text-muted-foreground">
              I&apos;m open to new roles and projects. My inbox is always open —
              I&apos;ll get back to you as soon as I can.
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/25 transition hover:opacity-90"
            >
              <Mail className="h-4 w-4" />
              Say hello
            </a>
            <div className="relative mt-8 flex justify-center gap-6 text-sm text-muted-foreground">
              <a
                href={GITHUB}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-foreground"
              >
                <Github className="h-4 w-4" /> GitHub
              </a>
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-foreground"
              >
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
            </div>
          </div>
        </motion.section>
      </main>

      <footer className="border-t">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-6 py-8 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Santeri Pikkarainen</p>
          <p className="font-mono text-xs">Built with Next.js & Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}
