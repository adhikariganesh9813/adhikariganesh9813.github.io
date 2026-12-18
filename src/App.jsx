import { useCallback, useEffect, useRef, useState } from "react";
import profilePhoto from "./assets/profile.jpg";
import journalPhoto from "./assets/journal.jpg";
import japanPhoto from "./assets/cover-optimized.jpg";
import sfPhoto from "./assets/slide1.jpg";
import fujiPhoto from "./assets/slide2.jpg";
import groupPhoto from "./assets/slide3.JPG";
import resumerocksShot from "./assets/projects/resumerocks.jpg";
import turtlebotShot from "./assets/projects/turtlebot.jpg";
import geotechbrainShot from "./assets/projects/geotechbrain.jpg";
import coopChart from "./assets/projects/coop-perception.jpg";
import ppoCurve from "./assets/projects/policy-gradient.jpg";
import focusModeShot from "./assets/projects/focus-mode.jpg";
import { ArrowIcon, BackToTop, GitHubIcon, LinkedInIcon, MailIcon, Reveal, SiteFooter, SiteHeader } from "./shared.jsx";
import { EMAIL, GITHUB_PROFILE, LINKEDIN_PROFILE, navItems, prefersReducedMotion, useSpotlight } from "./site.js";

/* ───────────────────────── Content ───────────────────────── */

const roles = ["AI Software Engineer", "Data Engineer"];

const stats = [
  { value: 2, suffix: " yrs", label: "production ERP & data systems" },
  { value: 17, suffix: "", label: "professional certifications" },
  { value: 20, suffix: "+", label: "open-source projects" },
  { value: 4, suffix: "", label: "languages spoken" },
];

const stack = [
  "Python", "C#", ".NET", "SQL Server", "Node.js", "Express", "MySQL", "PostgreSQL",
  "PyTorch", "CUDA", "Spark", "pandas", "Docker", "Linux", "ROS 2", "GitHub Actions", "Tableau", "Git",
];

const skillGroups = [
  { title: "Backend", items: ["C# · .NET", "Node.js · Express", "REST APIs", "VB.NET", "Stripe integration"] },
  { title: "Data", items: ["SQL Server · MySQL · PostgreSQL", "ETL pipelines", "Spark · pandas", "Data warehousing", "Tableau"] },
  { title: "AI / ML", items: ["PyTorch", "LLM APIs (JSON mode)", "NLP (BERT)", "Reinforcement learning", "CUDA · Jetson profiling"] },
  { title: "Tools", items: ["Git · GitHub Actions", "Docker", "Linux", "ROS 2 · Gazebo", "Postman"] },
];

const experience = [
  {
    period: "Expected Dec 2026",
    title: "M.S. Computer Science",
    org: "Texas Tech University · Lubbock, TX",
    points: [
      "Graduate research on running cooperative perception for connected vehicles on edge hardware (paper under review at IEEE MOST 2027).",
      "Applied AI/ML work in NLP with BERT, reinforcement learning in PyTorch, and robot navigation with ROS 2.",
    ],
    tags: ["Research", "PyTorch", "ROS 2"],
  },
  {
    period: "2 years",
    title: "Software Engineer",
    org: "TECDIA Co., Ltd. · Tokyo, Japan",
    points: [
      "Built production ERP and integration systems in C#, .NET and SQL Server for a precision electronics manufacturer.",
      "Automated ETL workflows and tuned SQL Server performance.",
      "Integrated REST APIs across internal systems and designed analytics-ready reporting layers for KPI insights.",
    ],
    tags: ["C#", ".NET", "SQL Server", "ETL", "REST APIs"],
  },
];

const paper = {
  title: "Profiling Cooperative Perception for Autonomous Vehicles",
  venue: "Under review · IEEE MOST 2027",
  summary: [
    "Cooperative perception lets connected vehicles share intermediate LiDAR features so each car can detect objects it cannot see itself. Most work reports the accuracy this adds and the bytes it sends. This study measures what fusion actually costs on the computer a vehicle carries, inside the 100 ms budget of a 10 Hz LiDAR.",
    "Three public detectors (a no-sharing baseline, V2VNet and when2com) were profiled on the official V2X-Sim 2.0 test split, first reproducing published accuracy to within 0.01 mAP, then measuring per-module arithmetic, memory, latency and board energy on a cloud T4 GPU and on a Jetson AGX Xavier in three power modes.",
  ],
  stats: [
    { big: "37.5%", text: "of cars around a vehicle leave zero LiDAR points in its own view" },
    { big: "0.50 → 0.68", text: "mAP@0.5 when vehicles share features (V2VNet)" },
    { big: "3.8–5.1×", text: "slower on the embedded Xavier than on a cloud T4" },
    { big: "1.80×", text: "faster with training-free knobs, at half the energy per frame" },
    { big: "8×", text: "smaller messages (4-bit) with no loss in accuracy" },
    { big: "+32.7", text: "GFLOPs of message passing for every extra collaborator" },
  ],
  findings: [
    { title: "Compute binds, memory doesn't", text: "Every model peaks under 0.6 GB. Fusion doubles the arithmetic, and V2VNet's message passing alone is 51% of it." },
    { title: "Cloud profiles mislead", text: "The T4 loses about 30% after idle to clock scaling; the Xavier doesn't. Benchmarks belong on the target board." },
    { title: "Cut bits before FLOPs", text: "FP16, two message rounds and 4-bit messages compose: 1.8× faster while keeping 80% of the accuracy gain." },
    { title: "The radio is as large as the computer", text: "At 27 Mbps, airtime is 3× the compute when five agents take turns on the channel." },
    { title: "Profiling exposes dead compute", text: "when2com spends 2× the baseline arithmetic yet scores lower: its attention saturates to a one-hot choice." },
  ],
  // Jetson AGX Xavier, MAXN, five agent slots, warm mean (ms)
  latency: [
    { name: "Baseline FP16", ms: 80.8, color: "#7fcf9f" },
    { name: "when2com 1-pass FP16", ms: 111.3, color: "#4b4f57" },
    { name: "Baseline FP32", ms: 131.7, color: "#4b4f57" },
    { name: "V2VNet combined", ms: 134.8, color: "#8ab4f8" },
    { name: "V2VNet FP32", ms: 233.6, color: "#4b4f57" },
    { name: "when2com FP32", ms: 248.0, color: "#4b4f57" },
  ],
  tools: ["PyTorch", "CUDA", "Jetson AGX Xavier", "Tesla T4", "V2X-Sim 2.0", "tegrastats"],
};

const featuredProjects = [
  {
    title: "GeoTechBrain",
    kicker: "live product · built solo",
    description: "Exam-prep platform for engineers studying for the PE Civil – Geotechnical licence: timed full-length practice exams, topic quizzes and video lectures, with paid access through Stripe.",
    tags: ["Node.js", "Express", "MySQL", "Stripe"],
    href: "https://github.com/adhikariganesh9813/geotechbrain-elearning-platform",
    live: "https://www.geotechbrain.com",
    image: geotechbrainShot,
    imageAlt: "GeoTechBrain full-length timed practice exam on a laptop",
  },
  {
    title: "ResumeRocks · AI Resume Builder",
    kicker: "LLM app",
    description: "Tailors a saved profile into an ATS-friendly resume and cover letter for any job description, with guardrails that stop the model inventing facts, and PDF/DOCX export.",
    tags: ["Node.js", "MySQL", "DeepSeek", "JSON mode"],
    href: "https://github.com/adhikariganesh9813/resumerocks-ai-resume-builder",
    live: "https://mediumblue-caterpillar-247731.hostingersite.com/",
    image: resumerocksShot,
    imageAlt: "ResumeRocks sign-in page with Continue with LinkedIn",
  },
  {
    title: "Cooperative Perception on Edge Hardware",
    kicker: "graduate research",
    description: "Made V2VNet 1.64× faster without retraining and tested whether LiDAR cooperative perception fits a 100 ms budget on an NVIDIA Jetson.",
    tags: ["PyTorch", "CUDA", "Jetson AGX Xavier"],
    href: "https://github.com/adhikariganesh9813/cooperative-perception-edge-profiling",
    image: coopChart,
    imageAlt: "Chart: V2VNet latency cut from 98.4 ms to 60.0 ms, under the 100 ms deadline",
  },
  {
    title: "TurtleBot 4 Autonomous Navigation",
    kicker: "robotics",
    description: "SLAM mapping, AMCL localization and Nav2 path planning in a simulated warehouse: every goal reached with no collisions, 0.07–0.35 m final error.",
    tags: ["ROS 2", "Gazebo", "Nav2", "Docker"],
    href: "https://github.com/adhikariganesh9813/turtlebot4-autonomous-navigation",
    image: turtlebotShot,
  },
  {
    title: "Policy-Gradient RL",
    kicker: "team course project",
    description: "VPG, GAE and PPO with clipped surrogate implemented in PyTorch for inverted-pendulum control, comparing stability and sample efficiency.",
    tags: ["PyTorch", "PPO", "GAE"],
    href: "https://github.com/adhikariganesh9813/policy-gradient-rl-inverted-pendulum",
    image: ppoCurve,
    imageAlt: "PPO learning curve: episodic return rising over 500 training epochs",
    fit: "contain",
  },
  {
    title: "Focus Mode Desktop App",
    kicker: "desktop · macOS & Windows",
    description: "Cross-platform deep-work timer with water-break and voice reminders, session analytics and weekly, monthly and yearly focus charts, shipped with CI and tests.",
    tags: ["Electron", "JavaScript", "CI"],
    href: "https://github.com/adhikariganesh9813/focus-mode-desktop-app",
    image: focusModeShot,
    imageAlt: "Focus Mode app: focus timer, session length presets, water-break toggle and daily stats",
  },
];

const moreProjects = [
  { title: "Largest Banks ETL Pipeline", description: "Scrapes the world's largest banks by market cap, converts currencies and loads to CSV and SQLite, with logging and SQL queries.", link: "https://github.com/adhikariganesh9813/largest-banks-etl-pipeline", tags: ["Python", "ETL", "SQLite"], category: "Data" },
  { title: "ETL Pipeline · Multi-source", description: "Extraction, transformation and loading of structured data sources with Python.", link: "https://github.com/adhikariganesh9813/ETL-PJ-2", tags: ["Python", "ETL"], category: "Data" },
  { title: "ETL Pipeline · CSV / JSON / XML", description: "Extracts, transforms and loads CSV, JSON and XML data.", link: "https://github.com/adhikariganesh9813/ETL-PJ-1", tags: ["Python", "ETL"], category: "Data" },
  { title: "Web Scraping → SQLite", description: "Scrapes top-film data, exports to CSV and loads it into a SQLite database.", link: "https://github.com/adhikariganesh9813/Web-Scraping-1", tags: ["Python", "Scraping"], category: "Data" },
  { title: "Data Cleaning & Preprocessing", description: "Cleaning and preprocessing workflows with pandas, NumPy and scikit-learn.", link: "https://github.com/adhikariganesh9813/data-cleaning-and-preprocessing-python", tags: ["pandas", "scikit-learn"], category: "Data" },
  { title: "Missing-Data Imputation", description: "Statistical and KNN-based imputation, encoding and visualization.", link: "https://github.com/adhikariganesh9813/data-project-3-python", tags: ["pandas", "KNN"], category: "Data" },
  { title: "Missing-Value Analysis", description: "Detect, visualize and handle missing values with heatmaps and imputation strategies.", link: "https://github.com/adhikariganesh9813/data-project-2-python", tags: ["Seaborn", "Jupyter"], category: "Data" },
  { title: "Excel Survey Analysis", description: "Cleaning, pivot tables and charts to uncover music-listening behaviour.", link: "https://github.com/adhikariganesh9813/data-project-1-excel", tags: ["Excel"], category: "Data" },
  { title: "Tableau Profit Story", description: "U.S. profit performance with regional and state KPI attainment and quarterly profit-ratio trends.", link: "https://github.com/adhikariganesh9813/Tableau-Data-Visualization-Project", tags: ["Tableau", "BI"], category: "Data" },
  { title: "Database Design Proposal", description: "Relational database design for a travel company moving off spreadsheets.", link: "https://github.com/adhikariganesh9813/Proposal-for-Data-Integration-and-Database-Design---Full-Project-Report", tags: ["SQL", "Modeling"], category: "Data" },
  { title: "Machine Learning Drills", description: "Hands-on machine-learning exercises and notebooks.", link: "https://github.com/adhikariganesh9813/Machine-Learning-Drills", tags: ["Python", "ML"], category: "ML" },
  { title: "Text Analysis in Python", description: "NLP and text analysis for extracting insights from textual data.", link: "https://github.com/adhikariganesh9813/Text-Analysis-in-Python", tags: ["Python", "NLP"], category: "ML" },
  { title: "Categorical Encoding", description: "pandas get_dummies and scikit-learn LabelEncoder, dummy creation and dataset merging.", link: "https://github.com/adhikariganesh9813/data-project-4-python", tags: ["scikit-learn"], category: "ML" },
  { title: "Task Manager (Python + SQLite)", description: "Cross-platform desktop task-management app.", link: "https://github.com/adhikariganesh9813/Cross-Platform-Task-Management-Application-Python-SQLite-", tags: ["Python", "SQLite"], category: "Apps" },
  { title: "Library Management System", description: "Object-oriented library system demonstrating OOP design principles.", link: "https://github.com/adhikariganesh9813/LibraryManagementSystem-OOP", tags: ["Python", "OOP"], category: "Apps" },
  { title: "Shopping Website", description: "E-commerce site for a local shop in HTML, CSS and vanilla JavaScript.", link: "https://github.com/adhikariganesh9813/Shopping-Website---HTML-CSS-JS", tags: ["HTML", "CSS", "JS"], category: "Apps" },
  { title: "File Text Replacement Tool", description: "Replaces words in an uploaded file with user-supplied words.", link: "https://github.com/adhikariganesh9813/File-Text-Replacement-Automation-Tool-Python-", tags: ["Python", "Automation"], category: "Apps" },
];
const CATEGORIES = ["All", "Data", "ML", "Apps"];

const gallery = [
  { src: japanPhoto, caption: "Engineering years in Japan", className: "md:col-span-2 md:row-span-2" },
  { src: fujiPhoto, caption: "Mt. Fuji, Japan", className: "" },
  { src: sfPhoto, caption: "San Francisco, CA", className: "" },
  { src: groupPhoto, caption: "Friends & community in Japan", className: "md:col-span-2" },
];

/* ───────────────────────── Effects ───────────────────────── */

// Animated "sensor network" — drifting nodes that link up when close, like
// vehicles sharing what they see. Pauses off-screen; static for reduced motion.
function NetworkCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduce = prefersReducedMotion();
    let w = 0, h = 0, raf = 0, running = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: -9999, y: -9999 };
    let nodes = [];

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(80, Math.max(30, (w * h) / 16000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.6, hue: Math.random() < 0.25 ? "138,180,248" : "200,202,208",
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const link = 130;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!reduce) {
          a.x += a.vx; a.y += a.vy;
          if (a.x < 0 || a.x > w) a.vx *= -1;
          if (a.y < 0 || a.y > h) a.vy *= -1;
        }
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy);
          if (d < link) {
            ctx.strokeStyle = `rgba(255,255,255,${(1 - d / link) * 0.09})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (md < 180) {
          ctx.strokeStyle = `rgba(138,180,248,${(1 - md / 180) * 0.35})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
        ctx.fillStyle = `rgba(${a.hue},0.6)`;
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
      }
      if (running && !reduce) raf = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    };
    const io = new IntersectionObserver(([entry]) => {
      const vis = entry.isIntersecting;
      if (vis && !running) { running = true; if (!reduce) raf = requestAnimationFrame(draw); }
      if (!vis) { running = false; cancelAnimationFrame(raf); }
    });

    resize();
    draw();
    io.observe(canvas);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);
  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}

function RoleTyper() {
  const [text, setText] = useState(roles[0]);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let i = 0, pos = roles[0].length, deleting = true, t;
    const tick = () => {
      if (deleting) {
        pos -= 1;
        if (pos === 0) { deleting = false; i = (i + 1) % roles.length; }
      } else {
        pos += 1;
      }
      setText(roles[i].slice(0, pos));
      if (!deleting && pos === roles[i].length) { deleting = true; t = setTimeout(tick, 2200); return; }
      t = setTimeout(tick, deleting ? 45 : 85);
    };
    t = setTimeout(tick, 2200);
    return () => clearTimeout(t);
  }, []);
  return (
    <span className="gradient-text">
      {text}
      <span className="caret" aria-hidden="true" />
    </span>
  );
}

function CountUp({ value, suffix = "" }) {
  const ref = useRef(null);
  const [n, setN] = useState(prefersReducedMotion() ? value : 0);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = ref.current;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - start) / 1400);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return <span ref={ref}>{n}{suffix}</span>;
}

function TiltPortrait() {
  const ref = useRef(null);
  const onMove = (e) => {
    if (prefersReducedMotion() || e.pointerType !== "mouse") return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  };
  const reset = () => { if (ref.current) ref.current.style.transform = ""; };
  return (
    <div ref={ref} className="portrait mx-auto w-full max-w-[340px]" onPointerMove={onMove} onPointerLeave={reset}>
      <div className="portrait-inner aspect-[4/5]">
        <img src={profilePhoto} alt="Portrait of Ganesh Adhikari" className="h-full w-full object-cover object-[50%_15%]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0b0c0e]/80 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
          <span className="meta-pill" style={{ background: "rgba(11,12,14,0.75)", border: "1px solid rgba(255,255,255,0.14)", color: "#ececef" }}>
            <span className="status-dot" /> available Jan 2027
          </span>
        </div>
      </div>
    </div>
  );
}

function Lightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [item, onClose]);
  if (!item) return null;
  return (
    <div role="dialog" aria-modal="true" aria-label={item.caption}
      className="fixed inset-0 z-50 grid place-items-center bg-black/85 p-4 backdrop-blur-sm" onClick={onClose}>
      <figure className="max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <img src={item.src} alt={item.caption} className="max-h-[80vh] w-auto rounded-2xl object-contain" />
        <figcaption className="mono mt-3 flex items-center justify-between text-sm text-slate">
          {item.caption}
          <button className="github-btn" onClick={onClose} autoFocus>close · esc</button>
        </figcaption>
      </figure>
    </div>
  );
}

// Highlights the nav link for the section currently on screen.
function useActiveSection() {
  useEffect(() => {
    const ids = navItems.filter((n) => n.id).map((n) => n.id);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        document.querySelectorAll("[data-nav]").forEach((a) =>
          a.classList.toggle("is-active", a.dataset.nav === entry.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
}

/* ───────────────────────── Sections ───────────────────────── */

function SectionHead({ label, title, sub }) {
  return (
    <Reveal className="mb-12">
      <p className="section-label">{label}</p>
      <h2 className="section-title mt-4">{title}</h2>
      {sub && <p className="section-sub">{sub}</p>}
    </Reveal>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden" aria-label="Introduction">
      <NetworkCanvas />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0b0c0e] to-transparent" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 pb-24 pt-12 md:grid-cols-[1.15fr_0.85fr] md:pb-32 md:pt-20">
        <div>
          <Reveal>
            <p className="mono text-sm text-teal">
              <span className="text-slate">~/portfolio $</span> whoami
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-5 font-display text-5xl font-bold leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-7xl">
              Ganesh<br />Adhikari
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-5 min-h-[2.4em] font-display text-2xl font-semibold sm:text-3xl" aria-live="off">
              <RoleTyper />
            </p>
          </Reveal>
          <Reveal delay={300}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate sm:text-lg">
              I build backend, data and AI systems that hold up in production. Two years shipping ERP and integration
              systems in C#, .NET and SQL Server at TECDIA in Tokyo; now finishing an M.S. in Computer Science at Texas Tech,
              where I research AI perception on edge hardware.
            </p>
          </Reveal>
          <Reveal delay={400} className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">View my work <ArrowIcon /></a>
            <a href="#research" className="btn-secondary">Read the research</a>
            <a href={GITHUB_PROFILE} target="_blank" rel="noreferrer" className="btn-secondary" aria-label="GitHub profile">
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a href={LINKEDIN_PROFILE} target="_blank" rel="noreferrer" className="btn-secondary" aria-label="LinkedIn profile">
              <LinkedInIcon className="h-4 w-4" />
            </a>
          </Reveal>
          <Reveal delay={500} className="mt-10 flex flex-wrap gap-x-6 gap-y-2 mono text-xs text-slate">
            <span>Lubbock, TX · open to relocation</span>
            <span>Available January 2027</span>
          </Reveal>
        </div>
        <Reveal delay={250} className="animate-float-y">
          <TiltPortrait />
        </Reveal>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="mx-auto max-w-6xl px-6" aria-label="At a glance">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 90} className="spotlight bg-[#121418] p-6 md:p-8">
            <p className="font-display text-4xl font-bold text-ink md:text-5xl">
              <CountUp value={s.value} suffix={s.suffix} />
            </p>
            <p className="mono mt-2 text-xs text-slate">{s.label}</p>
          </Reveal>
        ))}
      </div>
      <div className="marquee mt-12" aria-label="Technology stack">
        <div className="marquee-track">
          {[...stack, ...stack].map((t, i) => (
            <span key={i} className="mono whitespace-nowrap text-sm text-slate/70" aria-hidden={i >= stack.length}>
              <span className="text-teal">▹</span> {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6" aria-label="About">
      <SectionHead label="About" title="Engineering, data and curiosity" />
      <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
        <Reveal className="space-y-5 text-base leading-relaxed text-slate">
          <p>
            I&apos;m a software engineer who likes the whole path from raw data to a decision. At <span className="text-ink">TECDIA</span> in Tokyo
            I spent two years building production ERP and integration systems in C#, .NET and SQL Server: automating ETL workflows, tuning queries,
            integrating REST APIs and building reporting layers that turned plant data into KPI insights.
          </p>
          <p>
            At Texas Tech I&apos;m applying AI/ML: NLP research with BERT, reinforcement learning in PyTorch, and profiling cooperative perception
            for autonomous vehicles on edge hardware. I also build and ship full-stack products on my own, like GeoTechBrain and ResumeRocks.
          </p>
          <p>
            I speak English, Japanese (JLPT N2), Hindi and Nepali. I&apos;m looking for a software, backend, data or AI/ML role from January 2027, and I&apos;m open to relocation.
          </p>
          <div className="terminal mt-6">
            <div className="terminal-bar">
              <span style={{ background: "#3a3d44" }} /><span style={{ background: "#3a3d44" }} /><span style={{ background: "#3a3d44" }} />
              <p className="ml-2 text-xs text-slate">ganesh.json</p>
            </div>
            <pre className="overflow-x-auto p-5 text-[13px] text-slate"><code>{`{
  `}<span className="text-teal">&quot;focus&quot;</span>{`: [`}<span className="text-mint">&quot;backend&quot;</span>{`, `}<span className="text-mint">&quot;data&quot;</span>{`, `}<span className="text-mint">&quot;AI/ML&quot;</span>{`],
  `}<span className="text-teal">&quot;experience&quot;</span>{`: `}<span className="text-mint">&quot;2 yrs · TECDIA, Tokyo&quot;</span>{`,
  `}<span className="text-teal">&quot;education&quot;</span>{`: `}<span className="text-mint">&quot;M.S. CS · Texas Tech&quot;</span>{`,
  `}<span className="text-teal">&quot;languages&quot;</span>{`: [`}<span className="text-mint">&quot;English&quot;</span>{`, `}<span className="text-mint">&quot;日本語 (JLPT N2)&quot;</span>{`, `}<span className="text-mint">&quot;हिन्दी&quot;</span>{`, `}<span className="text-mint">&quot;नेपाली&quot;</span>{`],
  `}<span className="text-teal">&quot;available&quot;</span>{`: `}<span className="text-mint">&quot;January 2027 · open to relocation&quot;</span>{`
}`}</code></pre>
          </div>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={i * 90} className="panel spotlight rounded-2xl p-5">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-teal" />
                <h3 className="font-display text-base font-semibold text-ink">{g.title}</h3>
              </div>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {g.items.map((s) => <li key={s} className="pill">{s}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6" aria-label="Experience">
      <SectionHead label="Experience" title="Where I've built things" />
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <ol className="timeline space-y-10 pl-10">
          {experience.map((job, i) => (
            <Reveal as="li" key={job.title} delay={i * 120} className="relative">
              <span className="timeline-dot" style={{ left: "-36px" }} aria-hidden="true" />
              <div className="panel spotlight rounded-2xl p-6">
                <p className="mono text-xs text-teal">{job.period}</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-ink">{job.title}</h3>
                <p className="text-sm text-slate">{job.org}</p>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-2"><span className="text-teal">▹</span><span>{p}</span></li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-1.5">{job.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
              </div>
            </Reveal>
          ))}
        </ol>
        <Reveal delay={150}>
          <figure className="panel overflow-hidden rounded-2xl">
            <img src={journalPhoto} alt="Tecdia Journal page announcing new hires, including Ganesh Adhikari" loading="lazy"
              className="h-[440px] w-full bg-white object-contain" />
            <figcaption className="mono p-4 text-xs text-slate">
              Featured in the Tecdia Journal new-hire announcement
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

function Research() {
  const max = 260;
  return (
    <section id="research" className="mx-auto max-w-6xl px-6" aria-label="Research">
      <SectionHead label="Research" title="Profiling cooperative perception on the vehicle" />
      <Reveal className="glow-border spotlight rounded-[28px] p-6 md:p-10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="meta-pill" style={{ background: "rgba(217,178,106,0.1)", border: "1px solid rgba(217,178,106,0.35)", color: "#e2c48c" }}>
            ● {paper.venue}
          </span>
          <span className="meta-pill" style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.14)", color: "#a0a3ab" }}>
            full paper shared after review
          </span>
        </div>
        <h3 className="mt-5 max-w-4xl font-display text-2xl font-semibold leading-snug text-ink md:text-3xl">
          {paper.title}
        </h3>
        <div className="mt-5 grid gap-4 text-base leading-relaxed text-slate md:grid-cols-2">
          {paper.summary.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3">
          {paper.stats.map((s, i) => (
            <Reveal key={s.big} delay={i * 70} className="panel-inset rounded-2xl p-5">
              <p className="font-display text-2xl font-bold text-ink md:text-3xl">{s.big}</p>
              <p className="mt-1 text-sm leading-snug text-slate">{s.text}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal className="panel-inset rounded-2xl p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="font-display text-lg font-semibold text-ink">Latency on a Jetson AGX Xavier</h4>
              <p className="mono text-xs text-slate">MAXN · 5 agent slots · ms</p>
            </div>
            <div className="relative mt-6 space-y-4">
              {paper.latency.map((row) => (
                <div key={row.name}>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="mono text-slate">{row.name}</span>
                    <span className="mono" style={{ color: row.ms <= 100 ? "#7fcf9f" : "#ececef" }}>{row.ms.toFixed(1)}</span>
                  </div>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ width: `${(row.ms / max) * 100}%`, background: `linear-gradient(90deg, ${row.color}55, ${row.color})` }} />
                    <span className="deadline-line" style={{ left: `${(100 / max) * 100}%` }} aria-hidden="true" />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-5 text-xs text-slate">Dashed line: the 100 ms deadline of a 10 Hz LiDAR. Only the no-sharing baseline makes it.</p>
          </Reveal>

          <Reveal delay={120}>
            <h4 className="font-display text-lg font-semibold text-ink">Key findings</h4>
            <ol className="mt-4 space-y-4">
              {paper.findings.map((f, i) => (
                <li key={f.title} className="flex gap-4">
                  <span className="mono mt-0.5 text-sm text-teal">0{i + 1}</span>
                  <div>
                    <p className="font-semibold text-ink">{f.title}</p>
                    <p className="text-sm leading-relaxed text-slate">{f.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-6 flex flex-wrap gap-1.5">{paper.tools.map((t) => <span key={t} className="tag">{t}</span>)}</div>
          </Reveal>
        </div>
      </Reveal>
    </section>
  );
}

function FeaturedCard({ p, i }) {
  return (
    <Reveal delay={(i % 2) * 120} className="h-full">
      <article className="project-card spotlight group">
        <div className="project-art" aria-hidden={!p.image}>
          {p.image ? (
            <img src={p.image} alt={p.imageAlt ?? `${p.title} screenshot`} loading="lazy"
              className={`absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-[1.04] ${p.fit === "contain" ? "bg-white object-contain p-2" : "object-cover object-top"}`} />
          ) : (
            <>
              <span className="orb" style={{ background: "#8ab4f8", left: "-30px", top: "-60px" }} />
              <span className="absolute inset-0 grid place-items-center font-display text-4xl font-semibold tracking-tight text-white/70 transition-transform duration-500 group-hover:scale-105">
                {p.glyph}
              </span>
            </>
          )}
          <span className="absolute left-3 top-3 rounded-md bg-black/60 px-2 py-0.5 text-[11px] font-medium text-white/85">{p.kicker}</span>
        </div>
        <div className="flex-1">
          <h3 className="font-display text-xl font-semibold text-ink">{p.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate">{p.description}</p>
        </div>
        <div className="flex flex-wrap gap-1.5">{p.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
        <div className="flex flex-wrap gap-2">
          <a href={p.href} target="_blank" rel="noreferrer" className="github-btn">
            <GitHubIcon className="h-3.5 w-3.5" /> Code
          </a>
          {p.live && (
            <a href={p.live} target="_blank" rel="noreferrer" className="github-btn">
              Live site <ArrowIcon className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </article>
    </Reveal>
  );
}

function Projects() {
  const [open, setOpen] = useState(false);
  const [cat, setCat] = useState("All");
  const list = cat === "All" ? moreProjects : moreProjects.filter((p) => p.category === cat);
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6" aria-label="Projects">
      <SectionHead label="Projects" title="Featured work" sub="Live products, AI apps, research and robotics. Each links to its repository; the archive below holds smaller projects." />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featuredProjects.map((p, i) => <FeaturedCard key={p.title} p={p} i={i} />)}
      </div>

      <div className="mt-12 flex items-center gap-4">
        <div className="h-px flex-1 bg-white/10" />
        <button className="expand-btn" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          {open ? "hide archive" : `browse archive (${moreProjects.length})`}
          <span className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}>⌄</span>
        </button>
        <div className="h-px flex-1 bg-white/10" />
      </div>

      {open && (
        <div className="mt-8">
          <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            {CATEGORIES.map((c) => (
              <button key={c} className={`chip ${cat === c ? "is-active" : ""}`} onClick={() => setCat(c)} aria-pressed={cat === c}>
                {c.toLowerCase()}
              </button>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => (
              <a key={p.title} href={p.link} target="_blank" rel="noreferrer" className="project-card spotlight group !gap-3 !p-5">
                <div className="flex items-center justify-between">
                  <span className="mono text-[11px] text-teal">{p.category.toLowerCase()}</span>
                  <GitHubIcon className="h-4 w-4 text-slate group-hover:text-teal" />
                </div>
                <h3 className="font-display text-base font-semibold text-ink">{p.title}</h3>
                <p className="flex-1 text-sm leading-relaxed text-slate">{p.description}</p>
                <div className="flex flex-wrap gap-1.5">{p.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
              </a>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

function Credentials() {
  return (
    <section className="mx-auto max-w-6xl px-6" aria-label="Certifications">
      <Reveal className="panel spotlight grid items-center gap-8 rounded-[28px] p-8 md:grid-cols-[auto_1fr_auto] md:p-10">
        <img src="/credly-badge.png" alt="IBM Data Engineering Essentials digital badge" loading="lazy" className="h-24 w-auto rounded-2xl bg-white object-contain p-1" />
        <div>
          <p className="section-label">Credentials</p>
          <h3 className="mt-3 font-display text-2xl font-semibold text-ink">IBM Data Engineering Professional Certificate</h3>
          <p className="mt-2 text-slate">Plus 16 more across Spark, Hadoop, data warehousing, NoSQL, Linux, BI dashboards and generative AI.</p>
        </div>
        <a href="/certifications.html" className="btn-secondary">View all 17 <ArrowIcon /></a>
      </Reveal>
    </section>
  );
}

function Gallery({ onOpen }) {
  return (
    <section className="mx-auto max-w-6xl px-6" aria-label="Life beyond code">
      <SectionHead label="Beyond the code" title="A few places along the way" />
      <div className="grid auto-rows-[200px] grid-cols-2 gap-4 md:auto-rows-[220px] md:grid-cols-4">
        {gallery.map((g, i) => (
          <Reveal key={g.caption} delay={i * 80} className={g.className}>
            <figure className="gallery-tile h-full" onClick={() => onOpen(g)}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onOpen(g)} tabIndex={0} role="button"
              aria-label={`Open photo: ${g.caption}`}>
              <img src={g.src} alt={g.caption} loading="lazy" />
              <figcaption>{g.caption}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6" aria-label="Contact">
      <Reveal className="glow-border relative overflow-hidden rounded-[32px] px-8 py-16 text-center md:py-20">
        <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-white/5 blur-3xl" />
        <p className="section-label justify-center">Contact</p>
        <h2 className="section-title mx-auto mt-4 max-w-3xl">
          Let&apos;s build something that ships.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-slate">
          Open to software engineer, backend, data and AI/ML roles from January 2027. Open to relocation.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a href={`mailto:${EMAIL}`} className="btn-primary"><MailIcon className="h-4 w-4" /> {EMAIL}</a>
          <a href={LINKEDIN_PROFILE} target="_blank" rel="noreferrer" className="btn-secondary"><LinkedInIcon className="h-4 w-4" /> LinkedIn</a>
          <a href={GITHUB_PROFILE} target="_blank" rel="noreferrer" className="btn-secondary"><GitHubIcon className="h-4 w-4" /> GitHub</a>
        </div>
      </Reveal>
    </section>
  );
}

function useHashScroll() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return undefined;
    let userScrolled = false;
    const stop = () => { userScrolled = true; };
    const go = () => {
      if (!userScrolled) document.getElementById(id)?.scrollIntoView({ behavior: "auto", block: "start" });
    };
    const raf = requestAnimationFrame(go);
    const timer = setTimeout(go, 700);
    window.addEventListener("load", go, { once: true });
    window.addEventListener("wheel", stop, { once: true, passive: true });
    window.addEventListener("touchstart", stop, { once: true, passive: true });
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      window.removeEventListener("load", go);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
    };
  }, []);
}

export default function App() {
  const [photo, setPhoto] = useState(null);
  const closePhoto = useCallback(() => setPhoto(null), []);
  useSpotlight();
  useActiveSection();
  useHashScroll();

  return (
    <div className="relative min-h-screen">
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-teal focus:px-4 focus:py-2 focus:text-black">
        Skip to content
      </a>
      <SiteHeader />
      <main className="flex flex-col gap-28 pb-28 md:gap-36">
        <div>
          <Hero />
          <Stats />
        </div>
        <About />
        <Experience />
        <Research />
        <Projects />
        <Credentials />
        <Gallery onOpen={setPhoto} />
        <Contact />
      </main>
      <SiteFooter />
      <BackToTop />
      <Lightbox item={photo} onClose={closePhoto} />
    </div>
  );
}
