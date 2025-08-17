import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Globe,
  ArrowUpRight,
  Download,
  Moon,
  Sun,
  Briefcase,
  GraduationCap,
  Award,
  Code,
  CheckCircle2,
} from "lucide-react";

/**
 * MyPage Pro
 * A production-grade, international-ready personal site component.
 * - Fully responsive, a11y-first, keyboard navigable
 * - Clean visual hierarchy, modern motion, dark/light theme
 * - Clear HR-focused sections: Summary, Impact, Experience, Projects, Skills, Education, Certifications, Contact
 * - Minimal deps: React, framer-motion, lucide-react, TailwindCSS
 *
 * How to use:
 * 1) Add Tailwind to your project (https://tailwindcss.com/docs/installation)
 * 2) Place this component in src/MyPagePro.jsx and import in App.jsx
 * 3) Start dev server. Tweak the DATA object to personalize content.
 */

// ====== DATA (Edit this for your profile) ======
const DATA = {
  name: "Jonibek Qodirov",
  role: "Sofware Engineer (React / Next.js)",
  location: "Tashkent, Uzbekistan",
  brief:
    "Front‑end engineer with a strong focus on performance, reliability, and DX. I design and ship highly accessible, scalable React apps used by thousands.",
  highlights: [
    "Cut LCP by 47% on a high‑traffic news portal (Core Web Vitals green across the board)",
    "Delivered 5+ production features with 0 post‑release P0/P1 incidents",
    "Built reusable UI system with Storybook; reduced UI bugs by ~35%",
  ],
  contacts: {
    email: "jonibekqodirovv@gmail.com",
    phone: "+998901114122",
    github: "https://github.com/Jonibekweb01",
    linkedin: "https://www.linkedin.com/in/jonibek-jonibek-400685251/",
    website: "https://your-domain.com",
  },
  experience: [
    {
      company: "Smart Market",
      title: "React Engineer",
      period: "2024 — Present",
      location: "Remote / Tashkent",
      bullets: [
        "Owning product pages, cart, and checkout flows in a scalable React + Next.js app",
        "Introduced granular code-splitting (+route-level caching) → –32% JS shipped to first render",
        "Implemented accessibility checklist (axe + testing-library) → 0 critical a11y violations",
      ],
      stack: [
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind",
        "React Query",
        "Vitest",
      ],
    },
    {
      company: "CoddyCamp",
      title: "IT Instructor (Front-End Development)",
      period: "2024 — Present",
      location: "Tashkent",
      bullets: [
        "Taught modern web development (React, JavaScript, UI/UX) to 100+ students",
        "Developed project-based curriculum focusing on real-world coding challenges",
        "Mentored students from zero to junior developer, with several landing tech internships",
      ],
      stack: ["React", "JavaScript", "HTML", "CSS", "Git"],
    },
    {
      company: "Meta Academy",
      title: "Front-End Mentor",
      period: "2023 — 2024",
      location: "Tashkent",
      bullets: [
        "Conducted hands-on training sessions in React and modern front-end tooling",
        "Guided students through building full-stack apps with clean code practices",
        "Supported 50+ learners in completing capstone projects",
      ],
      stack: ["React", "Vite", "Tailwind", "Node.js"],
    },
    {
      company: "JA Teach",
      title:
        "Head of Software Engineering · JA Teach | Crafting Scalable & Reliable Software",
      period: "2022 — 2023",
      location: "Tashkent",
      bullets: [
        "Led a team of engineers in building scalable education technology products",
        "Defined software architecture and coding standards for multiple projects",
        "Introduced agile practices (scrum, code review) → boosted delivery speed by 30%",
      ],
      stack: ["React", "Node.js", "Express", "MongoDB", "Docker"],
    },
  ],
  projects: [
    {
      name: "Smart Market",
      description:
        "E-commerce platform with scalable product pages, cart, and checkout built in React + Next.js.",
      impact: [
        "Owned core flows: product pages, cart, and checkout",
        "Introduced granular code-splitting + route-level caching → –32% JS shipped to first render",
        "Implemented accessibility checklist (axe + testing-library) → 0 critical a11y violations",
      ],
      tags: [
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind",
        "React Query",
        "Vitest",
      ],
      links: [],
    },
    {
      name: "Kun.Uz (concept)",
      description:
        "Redesign of a high-traffic news portal, focusing on readability, speed, and responsive design.",
      impact: [
        "Redesigned article detail & home feed for clarity and performance",
        "Shipped image CDN presets & responsive art direction → –58% image payload",
        "Refactored legacy CSS → componentized design tokens; dark mode with CSS vars",
      ],
      tags: ["React", "Vite", "Tailwind", "Framer Motion"],
      links: [],
    },
    {
      name: "Food Delivery (concept)",
      description:
        "Conceptual food delivery platform with modern UI, responsive images, and smooth UX.",
      impact: [
        "Created modern, user-friendly UI for home feed and article pages",
        "Implemented responsive image optimization (CDN presets, art direction) → –58% payload",
        "Refactored legacy CSS into scalable design system with tokens + dark mode",
        "Enhanced interactivity with animations via Framer Motion",
      ],
      tags: ["React", "Vite", "Scss", "LineChart"],
      links: [],
    },
    {
      name: "Reiwa Consulting",
      description:
        "Consulting project focused on UI/UX modernization and scalable front-end architecture.",
      impact: [
        "Designed and delivered intuitive UIs for home feed and article pages",
        "Optimized responsive images with CDN presets → –58% payload",
        "Refactored legacy CSS into scalable design system with tokens + dark mode",
        "Boosted engagement with smooth, accessible animations (Framer Motion)",
      ],
      tags: ["HTML", "CSS", "Slick.js"],
      links: [],
    },
    {
      name: "Recipes Finder (React Native)",
      description:
        "Mobile app to discover recipes by ingredients. Offline cache, instant search, and nutrition tags.",
      impact: [
        "Indexed 25k recipes; median search <120ms",
        "Implemented optimistic UI with rollback",
      ],
      links: [
        { label: "GitHub", href: "#" },
        { label: "Case Study", href: "#" },
      ],
      tags: ["React Native", "Expo", "TMDB/Edamam APIs", "TypeScript"],
    },
    {
      name: "Interactive Food Map",
      description:
        "Clickable world map showing traditional dishes by region; users can add restaurants and markets.",
      impact: [
        "Over 1.2k user submissions in pilot",
        "Robust moderation & rate-limit",
      ],
      links: [
        { label: "Live", href: "#" },
        { label: "Repo", href: "#" },
      ],
      tags: ["React", "Leaflet", "Supabase", "Vite"],
    },
  ],
  skills: {
    primary: [
      "React",
      "TypeScript",
      "Next.js",
      "React Query",
      "Zustand",
      "TailwindCSS",
      "Framer Motion",
      "HTML",
      "CSS",
      "SCSS",
      "BOOTSTRAP",
      "Leaflet",

      "Jest/Vitest",
      "RTL",
    ],
    secondary: [
      "Node.js",
      "Express",
      "REST",
      "PostgreSQL",
      "Supabase",
      "CI/CD (GitHub Actions)",
    ],
    languages: ["Uzbek (Native)", "Russian (Fluent)", "English (B2/C1)"],
  },
  education: [
    {
      school: "Tashkent State University of Economy",
      degree: "Bachelor’s Degree (2nd Year)",
      period: "2024 — 2028",
      notes: [
        "Faculty of Economics and Management",
        "Focus: Business Analytics & Digital Economy",
      ],
    },
  ],
  // certifications: [
  //   { title: "Google UX Fundamentals", org: "Coursera", year: 2023 },
  //   { title: "Meta Front‑End Developer", org: "Coursera", year: 2024 },
  // ],
  resumeURL: "/resume/Jonibek_Qodirov_Resume.pdf", // put your real file path
};

// ====== UTILITIES ======
const sectionIds = [
  "home",
  "summary",
  "experience",
  "projects",
  "skills",
  "education",
  "certs",
  "contact",
];

const useScrollSpy = (ids) => {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const observers = [];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => entry.isIntersecting && setActive(id),
        { rootMargin: "-40% 0px -55% 0px", threshold: 0.01 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [ids]);
  return active;
};

const Badge = ({ children }) => (
  <span className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium">
    {children}
  </span>
);

const Pill = ({ children }) => (
  <span className="inline-flex items-center rounded-2xl bg-muted px-3 py-1 text-xs">
    {children}
  </span>
);

// ====== COMPONENT ======
export default function MyPagePro() {
  const [dark, setDark] = useState(false);
  const activeId = useScrollSpy(sectionIds);
  const prefersDark = useRef(false);

  useEffect(() => {
    prefersDark.current =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(prefersDark.current);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [dark]);

  const nav = useMemo(
    () => [
      { id: "home", label: "Home" },
      { id: "summary", label: "Summary" },
      { id: "experience", label: "Experience" },
      { id: "projects", label: "Projects" },
      { id: "skills", label: "Skills" },
      { id: "education", label: "Education" },
      // { id: "certs", label: "Certifications" },
      { id: "contact", label: "Contact" },
    ],
    []
  );

  return (
    <div className="min-h-dvh bg-background text-foreground antialiased">
      {/* Header */}
      <header
       
        className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60"
      >
        <div  style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }} className="mx-auto flex max-w-6xl items-center justify-between  py-3">
          <a href="#home" className="flex items-center gap-2 font-semibold">
            <div className="h-7 w-7 rounded-xl bg-foreground/10" aria-hidden />
            <span className="hidden sm:inline">
              {DATA.name.split(" ")[0]} • Portfolio
            </span>
            <span className="sr-only">Skip to content</span>
          </a>
          <nav className="hidden gap-2 md:flex" aria-label="Primary">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-xl px-3 py-2 text-sm transition-colors hover:bg-muted ${
                  activeId === item.id ? "bg-muted font-medium" : ""
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* Main */}
      <main id="home" className="mx-auto max-w-6xl px-4">
        {/* HERO */}
        <section className="grid gap-6 py-12 sm:py-16 md:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="md:col-span-2"
          >
            <h1 className="text-3xl font-bold leading-tight sm:text-4xl">
              {DATA.name}
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">{DATA.role}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" /> {DATA.location}
              <span className="mx-2">•</span>
              <a
                href={DATA.contacts.website}
                className="underline-offset-4 hover:underline"
              >
                <Globe className="mr-1 inline-block h-4 w-4" />
                Website
              </a>
              <span className="mx-2">•</span>
              <a
                href={DATA.contacts.github}
                className="underline-offset-4 hover:underline"
              >
                <Github className="mr-1 inline-block h-4 w-4" />
                GitHub
              </a>
              <span className="mx-2">•</span>
              <a
                href={DATA.contacts.linkedin}
                className="underline-offset-4 hover:underline"
              >
                <Linkedin className="mr-1 inline-block h-4 w-4" />
                LinkedIn
              </a>
            </div>
            <p className="mt-6 max-w-prose text-base leading-relaxed text-muted-foreground">
              {DATA.brief}
            </p>
            <ul className="mt-4 grid gap-2">
              {DATA.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-sm">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-2xl bg-foreground px-4 py-2 text-sm font-semibold text-background shadow-sm transition hover:opacity-90"
              >
                Contact Me <ArrowUpRight className="ml-1 h-4 w-4" />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-2xl border px-4 py-2 text-sm font-medium hover:bg-muted"
              >
                View Projects
              </a>
            </div>
          </motion.div>
          <motion.aside
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="rounded-3xl border p-4 md:col-span-1"
            aria-label="Contact card"
          >
            <h2 className="text-sm font-semibold">Get in touch</h2>
            <div className="mt-3 grid gap-2 text-sm">
              <a
                className="inline-flex items-center gap-2"
                href={`mailto:${DATA.contacts.email}`}
              >
                <Mail className="h-4 w-4" /> {DATA.contacts.email}
              </a>
              <div className="inline-flex items-center gap-2">
                <Phone className="h-4 w-4" /> {DATA.contacts.phone}
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {DATA.skills.primary.slice(0, 6).map((s) => (
                <Pill key={s}>{s}</Pill>
              ))}
            </div>
          </motion.aside>
        </section>

        {/* SUMMARY */}
        <section id="summary" className="scroll-mt-24 py-10">
          <h2 className="text-xl font-semibold">Impact Summary</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                k: "Performance",
                v: "–47% LCP",
                icon: <Award className="h-4 w-4" />,
              },
              { k: "Reliability", v: "0 P0/P1", icon: <ShieldIcon /> },
              { k: "Delivery", v: "5+ features", icon: <RocketIcon /> },
            ].map((m) => (
              <div key={m.k} className="rounded-3xl border p-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  {m.icon}
                  <span>{m.k}</span>
                </div>
                <div className="mt-1 text-2xl font-bold">{m.v}</div>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="scroll-mt-24 py-10">
          <h2 className="text-xl font-semibold">Experience</h2>
          <div className="mt-4 grid gap-4">
            {DATA.experience.map((job) => (
              <motion.article
                key={job.company}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                className="rounded-3xl border p-5"
              >
                <header className="flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="truncate text-base font-semibold">
                      {job.title} · {job.company}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {job.location} — {job.period}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {job.stack.map((t) => (
                      <Badge key={t}>{t}</Badge>
                    ))}
                  </div>
                </header>
                <ul className="mt-3 grid list-disc gap-2 pl-5 text-sm">
                  {job.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="scroll-mt-24 py-10">
          <h2 className="text-xl font-semibold">Projects</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {DATA.projects.map((p) => (
              <motion.article
                key={p.name}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                className="rounded-3xl border p-5"
              >
                <header className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold">{p.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {p.description}
                    </p>
                  </div>
                  <Code className="h-5 w-5 flex-none" />
                </header>
                <ul className="mt-3 grid gap-2 text-sm">
                  {p.impact.map((i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none" />
                      <span>{i}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {p.tags.map((t) => (
                    <Pill key={t}>{t}</Pill>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  {p.links.map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      className="inline-flex items-center gap-1 text-sm underline-offset-4 hover:underline"
                    >
                      {l.label}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="scroll-mt-24 py-10">
          <h2 className="text-xl font-semibold">Skills</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <div className="rounded-3xl border p-4">
              <h3 className="text-sm font-semibold">Primary</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {DATA.skills.primary.map((s) => (
                  <Badge key={s}>{s}</Badge>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border p-4">
              <h3 className="text-sm font-semibold">Secondary</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {DATA.skills.secondary.map((s) => (
                  <Badge key={s}>{s}</Badge>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border p-4">
              <h3 className="text-sm font-semibold">Languages</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {DATA.skills.languages.map((s) => (
                  <Badge key={s}>{s}</Badge>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* EDUCATION & CERTS */}
        <section id="education" className="scroll-mt-24 py-10">
          <h2 className="text-xl font-semibold">Education</h2>
          <div className="mt-4 grid gap-4">
            {DATA.education.map((e) => (
              <article key={e.school} className="rounded-3xl border p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-semibold">{e.school}</h3>
                    <p className="text-sm text-muted-foreground">
                      {e.degree} — {e.period}
                    </p>
                  </div>
                  <GraduationCap className="h-5 w-5" />
                </div>
                <ul className="mt-3 list-disc pl-5 text-sm text-muted-foreground">
                  {e.notes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* <section id="certs" className="scroll-mt-24 py-10">
          <h2 className="text-xl font-semibold">Certifications</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {DATA.certifications.map((c) => (
              <article key={c.title} className="rounded-3xl border p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-semibold">{c.title}</h3>
                    <p className="text-sm text-muted-foreground">{c.org} — {c.year}</p>
                  </div>
                  <Award className="h-5 w-5" />
                </div>
              </article>
            ))}
          </div>
        </section> */}

        {/* CONTACT */}
        <section id="contact" className="scroll-mt-24 py-10">
          <h2 className="text-xl font-semibold">Contact</h2>
          <div className="mt-4 grid gap-6 md:grid-cols-2">
            <form
              className="rounded-3xl border p-5"
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                const payload = Object.fromEntries(fd.entries());
                console.log("Contact form submit:", payload);
                alert("Thanks! I will get back to you shortly.");
                e.currentTarget.reset();
              }}
            >
              <label className="grid gap-1 text-sm">
                <span>Name</span>
                <input
                  name="name"
                  required
                  className="rounded-xl border bg-background px-3 py-2 outline-none focus:ring-2"
                />
              </label>
              <label className="mt-3 grid gap-1 text-sm">
                <span>Email</span>
                <input
                  type="email"
                  name="email"
                  required
                  className="rounded-xl border bg-background px-3 py-2 outline-none focus:ring-2"
                />
              </label>
              <label className="mt-3 grid gap-1 text-sm">
                <span>Message</span>
                <textarea
                  name="message"
                  rows={5}
                  required
                  className="rounded-xl border bg-background px-3 py-2 outline-none focus:ring-2"
                />
              </label>
              <button className="mt-4 inline-flex items-center justify-center rounded-2xl bg-foreground px-4 py-2 text-sm font-semibold text-background shadow-sm transition hover:opacity-90">
                Send <ArrowUpRight className="ml-1 h-4 w-4" />
              </button>
            </form>
            <div className="rounded-3xl border p-5">
              <h3 className="text-sm font-semibold">Availability</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Open to full‑time roles and selective freelance projects.
                Relocation and remote OK.
              </p>
              <div className="mt-4 grid gap-2 text-sm">
                <a
                  className="inline-flex items-center gap-2"
                  href={DATA.contacts.github}
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  className="inline-flex items-center gap-2"
                  href={DATA.contacts.linkedin}
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
                <a
                  className="inline-flex items-center gap-2"
                  href={DATA.contacts.website}
                >
                  <Globe className="h-4 w-4" />
                  Website
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-10 border-t py-8">
        <div className="mx-auto max-w-6xl px-4 text-sm text-muted-foreground">
          © {new Date().getFullYear()} {DATA.name}. Built with React, Tailwind &
          Framer Motion.
        </div>
      </footer>

      {/* Floating TOC for mobile */}
      <nav
        className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 rounded-2xl border bg-background/90 px-2 py-2 shadow-lg backdrop-blur md:hidden"
        aria-label="Mobile sections"
      >
        <ul className="flex items-center gap-1">
          {sectionIds.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`inline-block rounded-xl px-3 py-1 text-xs ${
                  activeId === id ? "bg-muted font-medium" : ""
                }`}
              >
                {id}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

// ====== SMALL ICONS (no extra deps) ======
function RocketIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden {...props}>
      <path
        fill="currentColor"
        d="M12 2c4.418 0 8 3.582 8 8 0 2.577-1.3 5.39-3.122 7.518l1.47 3.086-3.086-1.47C13.39 21.7 10.577 23 8 23 3.582 23 0 19.418 0 15c0-2.577 1.3-5.39 3.122-7.518l-1.47-3.086 3.086 1.47C10.61 3.3 13.423 2 16 2Z"
      />
    </svg>
  );
}
function ShieldIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden {...props}>
      <path
        fill="currentColor"
        d="M12 2l8 4v6c0 5.25-3.438 9.75-8 11-4.562-1.25-8-5.75-8-11V6l8-4z"
      />
    </svg>
  );
}

/*
 Tailwind design tokens (optional):
 In your globals.css add:
 :root { color-scheme: light dark; }
 .dark { color-scheme: dark; }
 @layer base {
   :root {
     --background: 255 255 255;
     --foreground: 15 23 42;
     --muted: 246 247 249;
   }
   .dark {
     --background: 10 10 12;
     --foreground: 226 232 240;
     --muted: 22 24 28;
   }
   .bg-background { background-color: rgb(var(--background)); }
   .text-foreground { color: rgb(var(--foreground)); }
   .bg-muted { background-color: rgb(var(--muted)); }
   .text-muted-foreground { color: color-mix(in oklab, rgb(var(--foreground)) 70%, transparent); }
   .border { border-color: color-mix(in oklab, rgb(var(--foreground)) 15%, transparent); }
 }
*/
