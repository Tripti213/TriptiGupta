import { useState, useEffect, type ReactNode, type FormEvent } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import triptiPhoto from "@/assets/tripti.webp";
import projectGharbill from "@/assets/project-gharbill.webp";
import projectCopilot from "@/assets/project-research-copilot.webp";
import projectCollabix from "@/assets/project-collabix.png";
import {
  Award,
  Star,
  Trophy,
  Medal,
  ArrowRight,
  Download,
  Zap,
  Braces,
  Server,
  Monitor,
  Database,
  Sparkles,
  Cpu,
} from "lucide-react";
import type { IconType } from "react-icons";
import { FaJava, FaLinkedin } from "react-icons/fa";
import * as Si from "react-icons/si";
import LaptopMockup from "@/components/LaptopMockup";

const BADGE_ICONS = { award: Award, star: Star, trophy: Trophy, medal: Medal };

const LINKS = {
  github: "https://github.com/Tripti213",
  linkedin: "https://www.linkedin.com/in/tripti-gupta-314772324/",
  leetcode: "https://leetcode.com/u/tripti_gupta13/",
  codolio: "https://codolio.com/profile/triptig",
  resume: "/resume.pdf",
};

const LEETCODE_USERNAME = "tripti_gupta13";
const CODECHEF_USERNAME = "tripti13";

const NAV = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "beyond", label: "Beyond" },
  { id: "contact", label: "Contact" },
];

const PROJECTS = [
  {
    title: "Collabix",
    tag: "Real-time PM Platform · MERN",
    image: projectCollabix,
    blurb:
      "Kanban project management with real-time sync over project-scoped Socket.IO rooms, Redis cache-aside reads, JWT auth, and Groq-powered task generation, meeting-to-tasks and project health summaries.",
    stack: ["React", "Node.js", "MongoDB", "Redis", "Socket.IO", "Groq LLM"],
    role: "Solo full-stack developer",
    impact: "Live updates without polling, with MongoDB fallback if Redis is down",
    link: "https://collabix-mu.vercel.app/",
    github: "https://github.com/Tripti213/collabix",
    uses: ["JavaScript", "React", "Node.js", "Express.js", "REST APIs", "Socket.IO", "WebSockets", "MongoDB", "Redis"],
  },
  {
    title: "GharBill",
    tag: "Household Bills · Next.js",
    image: projectGharbill,
    blurb:
      "Parents upload a bill and their children review, approve or question it. Gemini reads the bill fields, simple arithmetic flags unusual amounts, and live events keep both sides in sync. Payments are sandbox only.",
    stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Drizzle", "Gemini API"],
    role: "Full-stack developer",
    impact: "AI-read bills that a person checks before they are sent",
    link: "https://gharbill.vercel.app/",
    github: "https://github.com/Tripti213/GharBill",
    uses: ["TypeScript", "React", "Next.js", "Tailwind CSS", "CSS", "PostgreSQL", "Supabase", "Gemini API", "Vercel"],
  },
  {
    title: "Research Copilot",
    tag: "RAG Research Assistant · pgvector",
    image: projectCopilot,
    blurb:
      "Answers questions across published papers and internal lab documents with numbered citations, combining MiniLM vector search, keyword matching and a biomedical knowledge graph in PostgreSQL.",
    stack: ["React", "Node.js", "Express", "PostgreSQL", "pgvector", "Transformers.js"],
    role: "Full-stack developer",
    impact: "Cited answers from hybrid retrieval",
    link: "https://research-copilot-chi.vercel.app/",
    github: "https://github.com/Tripti213/research-copilot",
    uses: ["JavaScript", "React", "Node.js", "Express.js", "PostgreSQL", "pgvector", "RAG", "Knowledge Graphs"],
  },
];

const SKILLS = [
  {
    group: "Languages",
    items: ["C++", "Java", "Python", "C", "JavaScript", "TypeScript", "SQL"],
  },
  {
    group: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "Socket.IO", "WebSockets"],
  },
  {
    group: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    group: "Data",
    items: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Supabase", "pgvector"],
  },
  {
    group: "AI / Tools",
    items: ["RAG", "Knowledge Graphs", "Gemini API", "Git", "GitHub", "Postman", "Vercel", "Render"],
  },
  {
    group: "Core CS",
    items: ["DSA", "Complexity Analysis", "OOP", "DBMS", "OS"],
  },
];

const ACHIEVEMENTS = [
  {
    title: "ICPC AlgoQueen 2026",
    desc: "Ranked 93 in the College Category.",
    icon: "trophy",
  },
  {
    title: "Odoo Hackathon 2026 Finalist",
    desc: "Among the top 857 teams from 20,000+ registrations.",
    icon: "award",
  },
  {
    title: "Top 3 at HackIIITV",
    desc: "Placed in the top 3 of the AI/ML domain with a Crop Disease Detection project.",
    icon: "trophy",
  },
  {
    title: "Top 20 at IIITV Ideathon",
    desc: "Selected in the top 20 for the Piezotiles idea.",
    icon: "medal",
  },
  {
    title: "GSSoC 2025",
    desc: "Open-source contributor in GirlScript Summer of Code.",
    icon: "star",
  },
  {
    title: "SSoC 2025",
    desc: "Open-source contributor in SSoC.",
    icon: "star",
  },
];

const EXPERIENCE = [
  { role: "Design Co-lead", org: "Finance & Consulting Club, IIIT Vadodara", period: "2025 – 2026" },
  { role: "Technical Volunteer", org: "Microsoft Learn Student Ambassadors (MLSA), IIITV", period: "2024 – 2025" },
  { role: "Class Representative", org: "CS Batch of 2028, IIIT Vadodara", period: "Current" },
  { role: "B.Tech, Computer Science", org: "IIIT Vadodara · CPI 8.65", period: "2024 – 2028" },
];

function Section({ id, children, className = "" }: { id: string; children: ReactNode; className?: string }) {
  if (id === "top") {
    return (
      <section id={id} className={`relative mx-auto w-full max-w-7xl px-6 py-24 md:px-12 md:py-32 lg:px-24 ${className}`}>
        {children}
      </section>
    );
  }
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={`relative mx-auto w-full max-w-7xl px-6 py-24 md:px-12 md:py-32 lg:px-24 ${className}`}
    >
      {children}
    </motion.section>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed left-0 top-0 z-[60] h-[2px] w-full origin-left bg-gradient-to-r from-[#a78bfa] via-[#4ade80] to-[#a78bfa]"
    />
  );
}

function Aurora() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="animate-aurora absolute -left-40 top-10 h-[520px] w-[520px] rounded-full bg-[#a78bfa]/20 blur-[140px]" />
      <div className="animate-aurora absolute right-[-10%] top-[40%] h-[600px] w-[600px] rounded-full bg-[#4ade80]/12 blur-[160px] [animation-delay:-6s]" />
      <div className="animate-aurora absolute bottom-[-20%] left-[30%] h-[500px] w-[500px] rounded-full bg-[#a78bfa]/14 blur-[150px] [animation-delay:-12s]" />
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:36px_36px] opacity-40" />
    </div>
  );
}

function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Asia/Kolkata",
      }).format(new Date());
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="fixed left-6 top-6 z-50 hidden items-center gap-2 rounded-full border border-white/10 bg-[#0b1020]/70 px-4 py-2 backdrop-blur-xl md:flex">
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ade80] opacity-75" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#4ade80]" />
      </span>
      <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-slate-400">
        Tripti Gupta · {time || "--:--"} IST
      </span>
    </div>
  );
}

function Nav() {
  const [active, setActive] = useState("about");
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 220;
      for (const s of NAV) {
        const el = document.getElementById(s.id);
        if (el && el.offsetTop <= y && el.offsetTop + el.offsetHeight > y) {
          setActive(s.id);
          return;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-6 left-1/2 z-50 -translate-x-1/2">
      <nav className="flex items-center gap-1 rounded-full border border-white/10 bg-[#0b1020]/70 px-2 py-2 backdrop-blur-xl">
        <a href="#top" className="ml-2 mr-3 font-display text-lg text-white">
          T<span className="text-[#4ade80]">.</span>
        </a>
        {NAV.map((n) => (
          <a
            key={n.id}
            href={`#${n.id}`}
            className={`relative rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest transition-colors ${active === n.id ? "text-[#0b1020]" : "text-slate-400 hover:text-white"
              }`}
          >
            {active === n.id && (
              <motion.span
                layoutId="nav-pill"
                className="absolute inset-0 rounded-full bg-[#a78bfa] shadow-[0_0_24px_-4px_#a78bfa]"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative">{n.label}</span>
          </a>
        ))}
        <a
          href={LINKS.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-1 mr-1 rounded-full border border-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-slate-400 transition-colors hover:border-[#4ade80] hover:text-white"
        >
          Resume
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  const profiles = [
    { href: LINKS.github, label: "GitHub", Icon: Si.SiGithub },
    { href: LINKS.linkedin, label: "LinkedIn", Icon: FaLinkedin },
    { href: LINKS.leetcode, label: "LeetCode", Icon: Si.SiLeetcode },
  ];
  const line =
    "rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#4ade80] hover:text-[#4ade80]";

  return (
    <Section id="top" className="pt-32 md:pt-40">
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-8 inline-flex items-center gap-3 rounded-2xl border border-[#4ade80]/30 bg-[#4ade80]/5 px-4 py-2 text-sm text-[#4ade80]">
            <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-[#4ade80]" />
            Seeking Summer 2027 software engineering internships
          </p>
          <h1 className="font-display text-5xl leading-[1.05] text-white sm:text-6xl lg:text-7xl">
            TRIPTI <span className="text-[#4ade80]">GUPTA</span>
          </h1>
          <p className="mt-6 max-w-xl text-2xl font-medium leading-snug text-white md:text-3xl">
            Building thoughtful software, from real-time collaborative products to AI-powered
            applications.
          </p>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-slate-400">
            Computer Science undergraduate at IIIT Vadodara, working across full-stack
            applications, backend systems and AI-powered products.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-[#a78bfa] px-6 py-3 text-sm font-semibold text-[#0b1020] transition-transform hover:scale-[1.03]"
            >
              View projects
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#contact" className={line}>
              Contact me
            </a>
            <a href={LINKS.resume} download className={`inline-flex items-center gap-2 ${line}`}>
              <Download size={16} /> Download resume
            </a>
          </div>
          <div className="mt-6 flex gap-2">
            {profiles.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <Icon size={19} />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Arched photo with a hairline outline and two small stat cards */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.9 }}
          className="relative mx-auto w-full max-w-[18rem] sm:max-w-sm"
        >
          <div className="rounded-t-full rounded-b-3xl border border-[#a78bfa]/50 p-2">
            <img
              src={triptiPhoto}
              alt="Tripti Gupta"
              width={960}
              height={1051}
              className="h-auto w-full rounded-t-full rounded-b-2xl"
            />
          </div>
          {[
            { Icon: Trophy, value: "Rank 93", text: "ICPC AlgoQueen 2026", pos: "bottom-16 -left-4 sm:-left-14" },
            { Icon: Zap, value: "1823", text: "LeetCode contest rating", pos: "-bottom-5 -right-4 sm:-right-12" },
          ].map(({ Icon, value, text, pos }) => (
            <div
              key={value}
              className={`absolute hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#0b1020]/90 px-4 py-2.5 backdrop-blur sm:flex ${pos}`}
            >
              <Icon size={18} className="text-[#4ade80]" />
              <span className="text-xs text-slate-400">
                <strong className="block text-sm text-white">{value}</strong>
                {text}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}

function About() {
  return (
    <Section id="about">
      <div className="grid grid-cols-12 gap-12">
        <div className="col-span-12 border-l border-white/10 pl-8 lg:col-span-5">
          <span className="mb-4 block font-mono text-xs uppercase tracking-[0.4em] text-[#a78bfa]">01 · Approach</span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display text-4xl font-bold leading-tight text-white md:text-5xl"
          >
            Building at the edge of <span className="text-[#a78bfa]">AI</span> and the <span className="text-[#4ade80]">everyday web</span>.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 max-w-md text-lg leading-relaxed text-slate-400"
          >
            I'm a Computer Science undergrad at <span className="text-white">IIIT Vadodara</span>. My work lives at
            the intersection of <span className="text-white">generative AI</span> and{" "}
            <span className="text-white">full-stack engineering</span> — shipping systems that feel fast, useful,
            and quietly intelligent.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="col-span-12 lg:col-span-7"
        >
          <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.4em] text-slate-500">Timeline</p>
          <ol className="relative space-y-8 border-l border-white/10 pl-8">
            {EXPERIENCE.map((e) => (
              <li key={e.role} className="relative">
                <span className="absolute -left-[calc(2rem+3px)] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#0b1020] bg-[#4ade80]" />
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h4 className="font-display text-lg font-bold text-white">{e.role}</h4>
                  <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#a78bfa]">{e.period}</span>
                </div>
                <p className="mt-1 text-sm text-slate-400">{e.org}</p>
              </li>
            ))}
          </ol>
        </motion.div>
      </div>
    </Section>
  );
}

const LOGOS: Record<string, [IconType, string]> = {
  "C++": [Si.SiCplusplus, "#659ad2"],
  Java: [FaJava, "#f89820"],
  Python: [Si.SiPython, "#6ba6d9"],
  JavaScript: [Si.SiJavascript, "#f7df1e"],
  TypeScript: [Si.SiTypescript, "#62a0e8"],
  "Node.js": [Si.SiNodedotjs, "#8cc84b"],
  "Express.js": [Si.SiExpress, "#e8eaf6"],
  "Socket.IO": [Si.SiSocketdotio, "#e8eaf6"],
  React: [Si.SiReact, "#61dafb"],
  "Next.js": [Si.SiNextdotjs, "#f4f4f8"],
  "Tailwind CSS": [Si.SiTailwindcss, "#38bdf8"],
  HTML: [Si.SiHtml5, "#f06529"],
  CSS: [Si.SiCss, "#b085e0"],
  PostgreSQL: [Si.SiPostgresql, "#7ea8d6"],
  MongoDB: [Si.SiMongodb, "#6cc24a"],
  MySQL: [Si.SiMysql, "#4fb3d9"],
  Redis: [Si.SiRedis, "#ff6b63"],
  Supabase: [Si.SiSupabase, "#3ecf8e"],
  "Gemini API": [Si.SiGooglegemini, "#8ea2ff"],
  Git: [Si.SiGit, "#f4764f"],
  GitHub: [Si.SiGithub, "#f4f4f8"],
  Postman: [Si.SiPostman, "#ff7a45"],
  Vercel: [Si.SiVercel, "#f4f4f8"],
  Render: [Si.SiRender, "#e8eaf6"],
};

const GROUP_ICONS = [Braces, Server, Monitor, Database, Sparkles, Cpu];

function Skills() {
  const [project, setProject] = useState<string | null>(null);
  const [skill, setSkill] = useState<string | null>(null);

  const usedIn = (name: string) => PROJECTS.filter((p) => p.uses.includes(name));
  const shown = skill ? usedIn(skill).map((p) => p.title) : project ? [project] : [];
  const active = Boolean(skill || project);
  const related = (name: string) => name === skill || usedIn(name).some((p) => shown.includes(p.title));
  const context = skill
    ? shown.length
      ? `${skill} is used in ${shown.join(", ")}. Highlighted: technologies used alongside it.`
      : `${skill} is part of my toolkit, outside the three featured projects.`
    : project
      ? `Highlighted: what ${project} is built with.`
      : "Hover or tap a technology, or pick a project, to see how they connect.";

  return (
    <Section id="skills">
      <div className="mb-12 flex items-center gap-4">
        <span className="font-mono text-sm text-[#4ade80]">// Stack</span>
        <div className="h-px flex-1 bg-white/10" />
        <span className="font-mono text-xs uppercase tracking-[0.4em] text-slate-500">02 · Toolkit</span>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="font-display text-4xl font-bold uppercase leading-tight text-white md:text-5xl">
          A connected <span className="text-[#4ade80]">toolkit</span>
        </h2>
        <div className="flex flex-wrap gap-2">
          {PROJECTS.map((p) => (
            <button
              key={p.title}
              type="button"
              aria-pressed={project === p.title}
              onClick={() => {
                setSkill(null);
                setProject(project === p.title ? null : p.title);
              }}
              className={`min-h-11 rounded-full border px-5 text-sm font-semibold transition-colors ${
                project === p.title
                  ? "border-[#a78bfa] bg-[#a78bfa] text-[#0b1020]"
                  : "border-white/15 text-white hover:border-[#a78bfa]"
              }`}
            >
              {p.title}
            </button>
          ))}
        </div>
      </div>

      <p aria-live="polite" className="mt-6 min-h-12 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-400">
        {context}
      </p>

      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((group, i) => {
          const GroupIcon = GROUP_ICONS[i];
          return (
            <div
              key={group.group}
              className="rounded-2xl border border-white/10 bg-[#1a1a3e]/70 p-6 transition-colors hover:border-[#a78bfa]/50"
            >
              <div className="mb-5 flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-slate-500">0{i + 1}</span>
                <h4 className="flex items-center gap-3 font-display text-lg font-bold uppercase tracking-wider text-white">
                  {group.group}
                  <GroupIcon size={18} className="text-[#a78bfa]" />
                </h4>
              </div>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((name) => {
                  const [Logo, color] = LOGOS[name] ?? [null, "#a78bfa"];
                  const on = active && related(name);
                  return (
                    <li key={name}>
                      <button
                        type="button"
                        onPointerEnter={(e) => e.pointerType === "mouse" && setSkill(name)}
                        onPointerLeave={(e) => e.pointerType === "mouse" && setSkill(null)}
                        onFocus={() => setSkill(name)}
                        onBlur={() => setSkill(null)}
                        className={`inline-flex min-h-11 items-center gap-2 rounded-xl border px-3 text-sm text-slate-200 transition-all hover:-translate-y-0.5 ${
                          on ? "border-[#a78bfa] bg-[#a78bfa]/20" : "border-white/10"
                        } ${active && !on ? "opacity-40" : ""}`}
                      >
                        {Logo ? (
                          <Logo aria-hidden style={{ color }} />
                        ) : (
                          <span aria-hidden className="h-2 w-2 rounded-full" style={{ background: color }} />
                        )}
                        {name}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

function Work() {
  const [idx, setIdx] = useState(0);
  const p = PROJECTS[idx];

  return (
    <Section id="work" className="pt-16">
      <span className="mb-16 block font-mono text-xs uppercase tracking-[0.4em] text-[#a78bfa]">
        03 · Selected Work
      </span>

      <div className="grid grid-cols-12 items-center gap-8 lg:gap-12">
        {/* Side-oriented laptop — 8/12 */}
        <div className="col-span-12 lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="group relative mx-auto w-full"
            >
              <LaptopMockup>
                {/* browser chrome */}
                <div className="absolute inset-x-0 top-0 z-10 flex h-7 items-center gap-1.5 border-b border-white/5 bg-[#0b1020]/80 px-3 backdrop-blur">
                  <span className="h-2 w-2 rounded-full bg-red-500/60" />
                  <span className="h-2 w-2 rounded-full bg-yellow-500/60" />
                  <span className="h-2 w-2 rounded-full bg-green-500/60" />
                  <span className="ml-3 font-mono text-[9px] uppercase tracking-widest text-slate-500">
                    tripti.dev / {p.title.toLowerCase().replace(/\s+/g, "-")}
                  </span>
                </div>
                <img
                  src={p.image}
                  alt={p.title}
                  className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0b1020]/40 via-transparent to-white/5" />
              </LaptopMockup>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Details strip — 4/12 */}
        <div className="col-span-12 lg:col-span-4 lg:min-h-[460px] lg:border-l lg:border-white/10 lg:pl-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.45 }}
              className="flex h-full flex-col justify-center"
            >
              <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.35em] text-[#4ade80]">{p.tag}</p>
              <h3 className="mb-6 font-display text-4xl font-bold uppercase text-white md:text-5xl">
                {p.title}
              </h3>
              <p className="mb-8 leading-relaxed text-slate-400">{p.blurb}</p>

              <div className="mb-8 space-y-2 border-t border-white/10 pt-6 text-sm">
                <div className="flex gap-2">
                  <span className="w-16 shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-600">Role</span>
                  <span className="text-slate-300">{p.role}</span>
                </div>
                <div className="flex gap-2">
                  <span className="w-16 shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-600">Impact</span>
                  <span className="text-slate-300">{p.impact}</span>
                </div>
              </div>

              <div className="mb-10 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="border border-[#a78bfa]/30 bg-[#1a1a3e] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#a78bfa]"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <div className="flex gap-2">
                  {PROJECTS.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setIdx(i)}
                      className={`flex h-9 w-9 items-center justify-center rounded-full border font-mono text-[10px] transition-colors ${i === idx
                          ? "border-white bg-white text-[#0b1020]"
                          : "border-white/15 text-slate-500 hover:border-[#a78bfa] hover:text-white"
                        }`}
                      aria-label={`Project ${i + 1}`}
                    >
                      0{i + 1}
                    </button>
                  ))}
                </div>
                <div className="h-px w-8 bg-white/10" />
                {p.link && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold uppercase tracking-[0.3em] text-[#4ade80] transition-transform hover:translate-x-1"
                  >
                    Live →
                  </a>
                )}
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold uppercase tracking-[0.3em] text-slate-400 transition-transform hover:translate-x-1 hover:text-white"
                >
                  Code →
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}

function CodingStats() {
  const stats = {
    leetcode: { rating: "1823+" },
    codechef: { rating: "1640", stars: "3★" },
  };

  return (
    <div className="mt-16">
      <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.4em] text-[#4ade80]">Competitive Profiles</p>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* LeetCode Premium Card */}
        <a
          href={LINKS.leetcode}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#1a1a3e]/30 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#ffa116]/40 hover:bg-[#1a1a3e]/50"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">LeetCode</span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-wider text-slate-500">Contest Rating</p>
                <p className="mt-1 font-display text-2xl font-bold text-white transition-colors group-hover:text-[#ffa116]">
                  {stats.leetcode.rating}
                </p>
              </div>
            </div>
          </div>

          {/* Minimal Sparkline Contest Graph */}
          <div className="mt-8 h-16 w-full opacity-60 transition-opacity group-hover:opacity-100">
            <svg className="h-full w-full" viewBox="0 0 100 30" preserveAspectRatio="none">
              <defs>
                <linearGradient id="lc-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ffa116" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#ffa116" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M 0 25 Q 15 22 25 18 T 50 12 T 75 14 T 100 5"
                fill="none"
                stroke="#ffa116"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M 0 25 Q 15 22 25 18 T 50 12 T 75 14 T 100 5 L 100 30 L 0 30 Z"
                fill="url(#lc-grad)"
              />
              <circle cx="100" cy="5" r="3" fill="#ffa116" className="animate-pulse" />
            </svg>
          </div>
        </a>

        {/* CodeChef Premium Card */}
        <a
          href={`https://www.codechef.com/users/${CODECHEF_USERNAME}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#1a1a3e]/30 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#4ade80]/40 hover:bg-[#1a1a3e]/50"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">CodeChef</span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-wider text-slate-500">Contest Rating</p>
                <p className="mt-1 font-display text-2xl font-bold text-white transition-colors group-hover:text-[#4ade80]">
                  {stats.codechef.rating}
                </p>
              </div>
              <div>
                <p className="font-mono text-[9px] uppercase tracking-wider text-slate-500">Stars</p>
                <p className="mt-1 font-display text-2xl font-bold text-slate-300">
                  {stats.codechef.stars}
                </p>
              </div>
            </div>
          </div>

          {/* Minimal Sparkline Contest Graph */}
          <div className="mt-8 h-16 w-full opacity-60 transition-opacity group-hover:opacity-100">
            <svg className="h-full w-full" viewBox="0 0 100 30" preserveAspectRatio="none">
              <defs>
                <linearGradient id="cc-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4ade80" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#4ade80" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M 0 28 Q 20 25 35 20 T 60 18 T 80 12 T 100 8"
                fill="none"
                stroke="#4ade80"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M 0 28 Q 20 25 35 20 T 60 18 T 80 12 T 100 8 L 100 30 L 0 30 Z"
                fill="url(#cc-grad)"
              />
              <circle cx="100" cy="8" r="3" fill="#4ade80" className="animate-pulse" />
            </svg>
          </div>
        </a>
      </div>

      <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.2em] text-slate-600">
        Click cards to view full live submission metrics on respective platforms.
      </p>
    </div>
  );
}

function Beyond() {
  return (
    <Section id="beyond">
      <span className="mb-12 block font-mono text-xs uppercase tracking-[0.4em] text-[#a78bfa]">04 · Beyond Code</span>
      <h2 className="mb-16 max-w-2xl font-display text-4xl font-bold uppercase leading-tight text-white md:text-6xl">
        A few <span className="text-[#4ade80]">signals</span>.
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3">
        {ACHIEVEMENTS.map((a, i) => {
          const BadgeIcon = BADGE_ICONS[a.icon as keyof typeof BADGE_ICONS];
          return (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className={`group relative border-b border-white/10 p-8 transition-colors hover:bg-[#1a1a3e]/20 sm:p-10 ${i % 3 !== 2 ? "md:border-r" : ""
                }`}
            >
              {/* Theme-native gradient icon */}
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#a78bfa] to-[#4ade80] shadow-[0_0_24px_-8px_rgba(167,139,250,0.5)]">
                <BadgeIcon size={20} className="text-[#0b1020]" />
              </div>

              <h3 className="mb-3 font-display text-lg font-bold text-white leading-tight">
                {a.title}
              </h3>

              <p className="text-sm leading-relaxed text-slate-400">
                {a.desc}
              </p>
            </motion.div>
          );
        })}
      </div>

      <CodingStats />

      <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-[#1a1a3e]/40 p-8 backdrop-blur-sm">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.4em] text-[#4ade80]">Currently</p>
          <p className="text-slate-400">
            Open to <span className="text-white">SWE / AI internships</span> and collaborative build-in-public
            projects. Actively exploring agentic RAG pipelines and real-time systems.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#1a1a3e]/40 p-8 backdrop-blur-sm">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.4em] text-[#4ade80]">Elsewhere</p>
          <div className="flex flex-wrap gap-4 text-sm text-slate-400">
            <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">GitHub</a>
            <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">LinkedIn</a>
            <a href={LINKS.leetcode} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">LeetCode</a>
            <a href={LINKS.codolio} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">Codolio</a>
          </div>
        </div>
      </div>
    </Section>
  );
}

type FormStatus = "idle" | "loading" | "success" | "error";

function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (!endpoint) {
      // Fallback: no form backend configured yet, open the user's email client instead.
      const subject = encodeURIComponent(`Portfolio contact from ${data.get("name")}`);
      const body = encodeURIComponent(
        `${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`
      );
      window.location.href = `mailto:gtripti613@gmail.com?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4">
      <div>
        <label htmlFor="name" className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.3em] text-slate-500">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          className="w-full rounded-lg border border-white/10 bg-[#1a1a3e]/60 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-600 focus:border-[#a78bfa]"
          placeholder="Your name"
        />
      </div>
      <div>
        <label htmlFor="email" className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.3em] text-slate-500">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full rounded-lg border border-white/10 bg-[#1a1a3e]/60 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-600 focus:border-[#a78bfa]"
          placeholder="you@example.com"
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.3em] text-slate-500">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          className="w-full resize-none rounded-lg border border-white/10 bg-[#1a1a3e]/60 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-600 focus:border-[#a78bfa]"
          placeholder="Let's build something..."
        />
      </div>
      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center gap-2 rounded-full bg-[#a78bfa] px-6 py-3 text-sm font-semibold text-[#0b1020] transition-transform hover:scale-[1.03] disabled:opacity-60"
      >
        {status === "loading" ? "Sending..." : "Send message"}
      </button>
      {status === "success" && (
        <p className="font-mono text-xs text-[#4ade80]">Thanks — your message is on its way. I'll reply soon.</p>
      )}
      {status === "error" && (
        <p className="font-mono text-xs text-red-400">
          Something went wrong. Try again, or email me directly below.
        </p>
      )}
      {!endpoint && (
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-600">
          Submitting will open your email app until a form backend is connected.
        </p>
      )}
    </form>
  );
}

function Contact() {
  return (
    <Section id="contact" className="border-t border-white/10">
      <div className="flex flex-col items-start justify-between gap-16 md:flex-row md:items-start">
        <div className="w-full md:w-auto">
          <span className="mb-6 block font-mono text-xs uppercase tracking-[0.4em] text-[#a78bfa]">05 · Contact</span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-10 font-display text-6xl font-extrabold uppercase leading-[0.85] tracking-tighter text-white md:text-8xl"
          >
            Let's <br /> <span className="text-[#4ade80]">talk</span>.
          </motion.h2>
          <ContactForm />
        </div>
        <div className="flex flex-col items-start gap-5">
          <a
            href="mailto:gtripti613@gmail.com"
            className="border-b border-transparent text-xl text-white transition-colors hover:border-[#a78bfa] hover:text-[#a78bfa] md:text-2xl"
          >
            gtripti613@gmail.com
          </a>
          <a
            href="tel:+919389023447"
            className="text-slate-400 transition-colors hover:text-white"
          >
            +91 93890 23447
          </a>
          <div className="mt-6 flex flex-wrap gap-6 font-mono text-xs uppercase tracking-[0.3em] text-slate-500">
            <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">LinkedIn</a>
            <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">GitHub</a>
            <a href={LINKS.leetcode} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">LeetCode</a>
            <a href={LINKS.codolio} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">Codolio</a>
          </div>
          <a
            href={LINKS.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 rounded-full border border-white/15 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:border-[#a78bfa] hover:text-[#a78bfa]"
          >
            Download resume
          </a>
        </div>
      </div>
      <footer className="mt-24 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-slate-600">
          © 2026 Tripti Gupta — designed &amp; built from scratch
        </p>
        <div className="flex flex-wrap gap-5 font-mono text-[10px] uppercase tracking-[0.3em] text-slate-500">
          <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">GitHub</a>
          <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">LinkedIn</a>
          <a href="mailto:gtripti613@gmail.com" className="transition-colors hover:text-white">Email</a>
        </div>
      </footer>
    </Section>
  );
}

export default function Portfolio() {
  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-[#0b1020] text-slate-200">
      <ScrollProgress />
      <Aurora />
      <div className="relative z-10">
        <Nav />
        <LocalTime />
        <Hero />
        <About />
        <Skills />
        <Work />
        <Beyond />
        <Contact />
      </div>
    </main>
  );
}