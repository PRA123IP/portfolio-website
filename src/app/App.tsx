import { useState, useEffect, useRef } from "react";
import { motion, useScroll, AnimatePresence } from "motion/react";
import {
  Github, Linkedin, Mail, Phone, MapPin, Download, ExternalLink, ChevronUp,
  Sun, Moon, Menu, X, Code2, Server, Database, Cloud, Cpu, Layers,
  Award, Terminal, ArrowRight, CheckCircle, Send, Briefcase, Star,
  Zap, Shield, GitBranch, Box, Activity, BarChart2, GraduationCap, BookOpen
} from "lucide-react";

type Theme = "dark" | "light";

// ─── Real Resume Data ──────────────────────────────────────────────────────────

const NAV_LINKS = ["Home", "About", "Skills", "Experience", "Projects", "Education", "Contact"];

const SKILLS = [
  {
    category: "Languages",
    icon: Terminal,
    color: "#3b82f6",
    items: ["Java", "JavaScript", "Python", "SQL"],
  },
  {
    category: "Frameworks",
    icon: Server,
    color: "#6366f1",
    items: ["Spring Boot", "Spring MVC", "Spring Security", "Hibernate", "REST APIs", "GraphQL"],
  },
  {
    category: "Messaging & Events",
    icon: Zap,
    color: "#8b5cf6",
    items: ["Apache Kafka", "Event-Driven Architecture"],
  },
  {
    category: "Databases",
    icon: Database,
    color: "#06b6d4",
    items: ["PostgreSQL", "Cassandra", "Elasticsearch", "Redis"],
  },
  {
    category: "Cloud & DevOps",
    icon: Cloud,
    color: "#f59e0b",
    items: ["AWS", "Docker", "Kubernetes", "GitHub Actions", "Jenkins"],
  },
  {
    category: "Tools",
    icon: GitBranch,
    color: "#10b981",
    items: ["Git", "GitHub", "Bitbucket", "Maven", "Gradle", "SonarQube"],
  },
  {
    category: "Monitoring",
    icon: BarChart2,
    color: "#ec4899",
    items: ["Grafana", "Kibana", "Prometheus", "Spring Boot Actuator"],
  },
  {
    category: "Practices & Architecture",
    icon: Cpu,
    color: "#f97316",
    items: ["System Design (HLD/LLD)", "Design Patterns", "OOP", "Agile Scrum", "Microservices", "CQRS", "Saga Pattern"],
  },
  {
    category: "AI Tools",
    icon: BookOpen,
    color: "#a855f7",
    items: ["GitHub Copilot", "ChatGPT"],
  },
];

const EXPERIENCE = [
  {
    title: "Software Engineer II",
    company: "Walmart Global Tech",
    via: "Via TEKSystems",
    period: "05/2025 – Present",
    location: "Bengaluru, India",
    type: "Full-time · Backend",
    domain: "Retail / Supply Chain",
    color: "#0071CE",
    highlights: [
      "Designed and developed high-scale Microservices handling millions of daily transactions using Core Java 21, Spring Boot, Apache Kafka, and GraphQL with OOP and Design Pattern best practices.",
      "Architected Event-Driven Distributed Systems with optimized Kafka partitioning, consumer groups, and offset management — reducing event processing latency by 25% across supply chain modules.",
      "Built a centralized GraphQL Order Management System enabling real-time tracking across 10+ Microservices, backed by Apache Cassandra and Elasticsearch.",
      "Applied Resilience4j circuit breakers and retry mechanisms, reducing cascading failure incidents by 40% in production.",
      "Maintained 80%+ unit test coverage using JUnit, Mockito; enforced SonarQube quality gates through Jenkins/GitHub Actions CI/CD pipelines.",
      "Reduced feature delivery time by 20% using AI/GenAI tools (GitHub Copilot, ChatGPT) for code generation, testing, and documentation.",
      "Mentored junior engineers on Microservices Architecture, System Design (HLD/LLD), and debugging; acted as escalation point for production incidents.",
    ],
  },
  {
    title: "Software Engineer",
    company: "Collabera Digital",
    via: "",
    period: "04/2024 – 05/2025",
    location: "Bengaluru, India",
    type: "Full-time · Backend",
    domain: "Financial Services",
    color: "#6366f1",
    highlights: [
      "Built scalable Microservices for financial data ingestion, validation, and reconciliation on the DELPHI platform using Core Java 17/21, Spring Boot, Apache Kafka, Hibernate, and PostgreSQL.",
      "Reduced API latency by 30% through multi-layer Redis caching, N+1 query fixes, and Hibernate/database query optimization — improving SLA compliance across 5 downstream services.",
      "Increased Apache Kafka throughput by 35% via producer/consumer tuning and message batching, supporting high-volume financial Event-Driven streaming with strict data consistency.",
      "Integrated services with Kong API Gateway for centralized routing, Spring Security authentication, and Rate Limiting; implemented Resilience4j fallback strategies.",
      "Improved CI/CD pipeline using Maven, Jenkins, and GitHub Actions, cutting deployment cycle time by 15%.",
    ],
  },
  {
    title: "Software Engineer",
    company: "Subex Limited",
    via: "",
    period: "01/2023 – 03/2024",
    location: "Bengaluru, India",
    type: "Full-time",
    domain: "Telecom",
    color: "#10b981",
    highlights: [
      "Built scalable telecom settlement Microservices processing 2M+ daily transactions using Core Java, Spring Boot, Hibernate, and RESTful APIs with OOP, Design Patterns, and service discovery.",
      "Increased Apache Kafka async throughput by 40% via partition tuning, message batching, and producer optimization — enabling real-time settlement for high-volume telecom workflows.",
      "Automated partner onboarding, billing disputes, and settlement workflows, reducing manual operational effort by 40% across 3 business units.",
      "Set up real-time observability using Grafana dashboards and Spring Boot Actuator metrics; guided 2 junior engineers on TDD practices and JUnit test coverage.",
    ],
  },
  {
    title: "Software Engineer ",
    company: "medfin",
    via: "",
    period: "11/2022 – 01/2023",
    location: "Bengaluru, India",
    type: "developed",
    domain: "Healthcare",
    color: "#f59e0b",
    highlights: [
      "Developed backend Microservices for a Hospital Management System serving 1,000+ monthly active users using Core Java, Spring Boot, and versioned RESTful APIs with RBAC-based Spring Security.",
      "Followed OOP principles, single responsibility, and modular Design Patterns; achieved 75%+ coverage via JUnit test suites and BDD-style testing.",
    ],
  },
];

const PROJECTS = [
  {
    id: 1,
    title: "Order Management System",
    company: "Walmart Global Tech",
    period: "05/2025 – 04/2026",
    category: "Microservices",
    description:
      "Scalable microservices-based OMS for an e-commerce platform managing end-to-end order processing, inventory management, payment processing, shipment tracking, and customer notifications — serving millions of daily transactions.",
    tech: ["Java 21", "Spring Boot", "Apache Kafka", "GraphQL", "Cassandra", "Elasticsearch", "Docker", "Kubernetes"],
    features: [
      "Real-time tracking across 10+ microservices",
      "GraphQL API gateway layer",
      "Event-driven order lifecycle",
      "Inventory & payment processing",
      "Shipment tracking & notifications",
      "25% latency reduction achieved",
    ],
    color: "#0071CE",
    icon: Layers,
    github: "#",
  },
  {
    id: 2,
    title: "DELPHi — Financial Integration Hub",
    company: "Collabera Digital",
    period: "03/2024 – 05/2025",
    category: "Backend",
    description:
      "Integration hub that processes financial bank files — handling file integration, data validation, transformation, and ensuring accurate and secure transfer of banking data across systems with strict SLA requirements.",
    tech: ["Java 17/21", "Spring Boot", "Apache Kafka", "PostgreSQL", "Redis", "Kong API Gateway", "Resilience4j"],
    features: [
      "Financial file ingestion & validation",
      "Data transformation pipeline",
      "30% API latency reduction",
      "35% Kafka throughput increase",
      "Kong API Gateway integration",
      "Spring Security + Rate Limiting",
    ],
    color: "#6366f1",
    icon: Database,
    github: "#",
  },
  {
    id: 3,
    title: "Telecom Settlement Engine",
    company: "Subex Limited",
    period: "01/2023 – 03/2024",
    category: "Microservices",
    description:
      "High-throughput telecom settlement microservices processing 2M+ daily transactions with real-time Kafka streaming, automated billing dispute workflows, and full Grafana observability.",
    tech: ["Java", "Spring Boot", "Apache Kafka", "Hibernate", "REST APIs", "Grafana", "Prometheus"],
    features: [
      "2M+ daily transactions",
      "40% Kafka throughput increase",
      "Partner onboarding automation",
      "Billing dispute workflows",
      "Grafana + Actuator monitoring",
      "40% ops effort reduction",
    ],
    color: "#10b981",
    icon: Activity,
    github: "#",
  },
  {
    id: 4,
    title: "Hospital Management System",
    company: "Medfin",
    period: "2022 – 2023",
    category: "Backend",
    description:
      "Backend microservices for a hospital management system serving 1,000+ monthly active users with RBAC-based authentication, modular design patterns, and high unit test coverage.",
    tech: ["Java", "Spring Boot", "Spring Security", "REST APIs", "JUnit", "BDD"],
    features: [
      "1,000+ monthly active users",
      "RBAC-based Spring Security",
      "Versioned RESTful APIs",
      "75%+ test coverage",
      "BDD-style testing",
      "Modular design patterns",
    ],
    color: "#f59e0b",
    icon: Server,
    github: "#",
  },
];

const EDUCATION = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "The Oxford College of Engineering, Bengaluru",
    location: "Bengaluru, India",
    period: "Jan 2020 – Jan 2022",
    icon: GraduationCap,
    color: "#6366f1",
  },
  {
    degree: "Bachelor of Science (B.Sc.)",
    institution: "Midnapore College, West Bengal",
    location: "West Bengal, India",
    period: "Jan 2017 – Jan 2020",
    icon: BookOpen,
    color: "#3b82f6",
  },
];

const STATS = [
  { value: 4, suffix: "+", label: "Years Experience" },
  { value: 25, suffix: "%", label: "Latency Reduced" },
  { value: 40, suffix: "%", label: "Fewer Failures" },
  { value: 80, suffix: "%+", label: "Test Coverage" },
];

const DOMAINS = ["Retail", "Financial Services", "Telecom", "Healthcare"];

const TYPING_ROLES = [
  "Software Engineer II",
  "Java Backend Engineer",
  "Microservices Architect",
  "Kafka & Event Systems Expert",
  "Spring Boot Specialist",
];

// ─── Hooks ────────────────────────────────────────────────────────────────────

function useTypingEffect(words: string[], speed = 65, pause = 2200) {
  const [displayed, setDisplayed] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    let timer: ReturnType<typeof setTimeout>;

    if (!deleting && charIdx <= current.length) {
      timer = setTimeout(() => {
        setDisplayed(current.slice(0, charIdx));
        setCharIdx((i) => i + 1);
      }, speed);
    } else if (!deleting && charIdx > current.length) {
      timer = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx >= 0) {
      timer = setTimeout(() => {
        setDisplayed(current.slice(0, charIdx));
        setCharIdx((i) => i - 1);
      }, speed / 2);
    } else {
      setDeleting(false);
      setWordIdx((i) => (i + 1) % words.length);
    }
    return () => clearTimeout(timer);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return displayed;
}

function useCountUp(target: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const start = Date.now();
        const tick = () => {
          const p = Math.min((Date.now() - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setCount(Math.round(eased * target));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target, duration]);
  return { count, ref };
}

// ─── Micro-components ─────────────────────────────────────────────────────────

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-0.5 z-[100] origin-left"
      style={{ scaleX: scrollYProgress, background: "linear-gradient(90deg, #3b82f6, #6366f1, #8b5cf6)" }}
    />
  );
}

function FadeIn({
  children, delay = 0, direction = "up", className = "",
}: {
  children: React.ReactNode; delay?: number; direction?: "up" | "left" | "right" | "scale"; className?: string;
}) {
  const map: Record<string, { initial: object; animate: object }> = {
    up: { initial: { y: 50, opacity: 0 }, animate: { y: 0, opacity: 1 } },
    left: { initial: { x: -50, opacity: 0 }, animate: { x: 0, opacity: 1 } },
    right: { initial: { x: 50, opacity: 0 }, animate: { x: 0, opacity: 1 } },
    scale: { initial: { scale: 0.9, opacity: 0 }, animate: { scale: 1, opacity: 1 } },
  };
  const v = map[direction];
  return (
    <motion.div
      initial={v.initial}
      whileInView={v.animate}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionTag({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/8 mb-3">
      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse block" />
      <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">{children}</span>
    </div>
  );
}

function SectionTitle({ main, accent }: { main: string; accent: string }) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="text-4xl md:text-5xl font-black text-white leading-tight mb-4"
    >
      {main}{" "}
      <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">{accent}</span>
    </motion.h2>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState("All");
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [formSent, setFormSent] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const isDark = theme === "dark";
  const bg = isDark ? "#080d1a" : "#f8fafc";
  const sectionAlt = isDark ? "#0a1020" : "#ffffff";
  const cardBg = isDark ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.9)";
  const textPrimary = isDark ? "#e2e8f0" : "#0f172a";
  const textMuted = isDark ? "#94a3b8" : "#64748b";
  const border = isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";
  const navBg = isDark ? "rgba(8,13,26,0.9)" : "rgba(248,250,252,0.9)";

  const typedRole = useTypingEffect(TYPING_ROLES);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 500);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  };

  const validateForm = () => {
    const e: Record<string, string> = {};
    if (!formData.name.trim()) e.name = "Name is required";
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Valid email required";
    if (!formData.subject.trim()) e.subject = "Subject is required";
    if (formData.message.trim().length < 10) e.message = "Message must be at least 10 characters";
    setFormErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) setFormSent(true);
  };

  const projCategories = ["All", ...Array.from(new Set(PROJECTS.map((p) => p.category)))];
  const filtered = projectFilter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === projectFilter);

  const inputCls = `w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 ${
    isDark
      ? "bg-white/5 border border-white/10 text-white placeholder:text-white/25 focus:border-blue-500/60 focus:bg-white/8"
      : "bg-black/4 border border-black/10 text-slate-800 placeholder:text-slate-400 focus:border-blue-500/60"
  }`;

  return (
    <div style={{ background: bg, color: textPrimary, fontFamily: "Inter, sans-serif" }} className="min-h-screen transition-colors duration-300">
      <ScrollProgress />

      {/* ══════════════════════ NAVBAR ══════════════════════ */}
      <motion.nav
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0.5 left-0 right-0 z-50"
        style={{ background: navBg, backdropFilter: "blur(20px)", borderBottom: `1px solid ${border}` }}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <button onClick={() => scrollTo("home")} className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
              <Code2 size={14} className="text-white" />
            </div>
            <span className="font-bold text-sm" style={{ color: textPrimary }}>
              Pradip<span className="text-blue-400">Giri</span>
            </span>
          </button>

          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                className="text-sm relative group transition-colors duration-200"
                style={{ color: textMuted }}
              >
                <span className="group-hover:text-white transition-colors">{link}</span>
                <span className="absolute -bottom-1 left-0 h-px w-0 group-hover:w-full bg-blue-400 transition-all duration-200" />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: cardBg, border: `1px solid ${border}` }}
            >
              {isDark ? <Sun size={14} className="text-yellow-400" /> : <Moon size={14} className="text-slate-500" />}
            </motion.button>
            <motion.a
              href="#"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="hidden md:flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600"
            >
         <a
           href="https://drive.google.com/file/d/1p26cqLelefAORuzl9eNA0ms7QoKhzqqw/view?usp=sharing"
           target="_blank"
           rel="noopener noreferrer"
           className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600"
         >
           <Download size={12} />
           Resume
         </a>
            </motion.a>
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden" style={{ color: textMuted }}>
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden px-6 py-4 space-y-1"
              style={{ borderTop: `1px solid ${border}` }}
            >
              {NAV_LINKS.map((link, i) => (
                <motion.button
                  key={link}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => scrollTo(link)}
                  className="block w-full text-left py-2.5 text-sm"
                  style={{ color: textMuted }}
                >
                  {link}
                </motion.button>
              ))}
             <a
               href="https://drive.google.com/file/d/1p26cqLelefAORuzl9eNA0ms7QoKhzqqw/view?usp=sharing"
               target="_blank"
               rel="noopener noreferrer"
               className="flex items-center gap-1.5 mt-3 px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 w-fit hover:from-blue-700 hover:to-indigo-700 transition-all"
             >
               <Download size={12} />
               Download Resume
             </a>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* ══════════════════════ HERO ══════════════════════ */}
      <section id="home" className="min-h-screen flex items-center relative overflow-hidden pt-16">
        <div className="absolute inset-0" style={{ background: isDark ? "#080d1a" : "#f0f4ff" }} />
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(ellipse 80% 50% at 15% 40%, ${isDark ? "rgba(59,130,246,0.13)" : "rgba(59,130,246,0.07)"}, transparent),
            radial-gradient(ellipse 55% 45% at 85% 65%, ${isDark ? "rgba(99,102,241,0.09)" : "rgba(99,102,241,0.05)"}, transparent)`
        }} />
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(rgba(59,130,246,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.8) 1px, transparent 1px)`,
          backgroundSize: "60px 60px"
        }} />

        <div className="relative max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
          {/* Left */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/8 mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse block" />
              <span className="text-xs font-mono text-blue-400">Open to Remote · Hybrid · On-site</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-sm font-mono mb-2"
              style={{ color: "#60a5fa" }}
            >
              Hi, I'm
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl md:text-7xl font-black leading-none mb-4"
              style={{ color: textPrimary }}
            >
              Pradip Giri
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-xl md:text-2xl font-semibold mb-2 flex items-center gap-1 min-h-[2rem]"
              style={{ color: "#60a5fa" }}
            >
              {typedRole}
              <span className="w-0.5 h-6 bg-blue-400 animate-pulse ml-0.5 rounded-full" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="text-xs font-mono mb-5 flex items-center gap-1.5"
              style={{ color: textMuted }}
            >
              <span className="px-2 py-0.5 rounded-md border border-blue-500/20 text-blue-400" style={{ background: "rgba(59,130,246,0.08)" }}>
                Software Engineer II
              </span>
              @ Walmart Global Tech · 4 Years Experience
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-base leading-relaxed mb-6 max-w-lg"
              style={{ color: textMuted }}
            >
              Building high-scale microservices and distributed systems using <span style={{ color: "#93c5fd", fontWeight: 600 }}>Java 17/21, Spring Boot, and Apache Kafka</span>.
              Delivered 25% latency reduction and 40% fewer cascading failures in production across retail, financial services, telecom, and healthcare domains.
            </motion.p>

            {/* Domain tags */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
              className="flex flex-wrap gap-2 mb-7"
            >
              {DOMAINS.map((d) => (
                <span key={d} className="text-xs px-2.5 py-1 rounded-full" style={{ background: "rgba(59,130,246,0.1)", color: "#93c5fd", border: "1px solid rgba(59,130,246,0.2)" }}>
                  {d}
                </span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-3 mb-8"
            >
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: "0 0 28px rgba(59,130,246,0.4)" }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollTo("contact")}
                className="px-6 py-3 rounded-xl font-bold text-white text-sm bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center gap-2"
              >
                Hire Me <ArrowRight size={14} />
              </motion.button>
              <motion.a
                href="#"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2"
                style={{ background: cardBg, border: `1px solid ${border}`, color: textPrimary }}
              >
  <a
    href="https://drive.google.com/uc?export=download&id=1p26cqLelefAORuzl9eNA0ms7QoKhzqqw"
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-2 mt-3 px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 w-fit"
  >
    <Download size={15} />
    <span>Download Resume</span>
  </a>
              </motion.a>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollTo("projects")}
                className="px-6 py-3 rounded-xl font-bold text-sm border"
                style={{ borderColor: "rgba(59,130,246,0.35)", color: "#60a5fa" }}
              >
                View Projects
              </motion.button>
            </motion.div>

            {/* Social */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex gap-3"
            >
              {[
                { icon: Linkedin,label: "LinkedIn",value: "linkedin.com/in/pradip-giri-4a7512208",color: "#0077B5",href: "https://www.linkedin.com/in/pradip-giri-4a7512208/" },
                {   icon: Github,label: "GitHub",value: "github.com/PRA123IP",color: isDark ? "#e2e8f0" : "#0f172a",href: "https://github.com/PRA123IP" },
                { icon: Mail, href: "mailto:pr.pradipgiri25@gmail.com", label: "Email", color: "#ef4444" },
                { icon: Phone, href: "tel:+918207077697", label: "Phone", color: "#10b981" },
              ].map(({ icon: Icon, href, label, color }) => (
                <motion.a
                  key={label}
                  href={href}
                  whileHover={{ scale: 1.2, y: -2 }}
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: cardBg, border: `1px solid ${border}` }}
                  title={label}
                >
                  <Icon size={16} style={{ color }} />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Right: floating profile card */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <div
                className="rounded-3xl p-8 relative overflow-hidden"
                style={{ background: isDark ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.85)", border: `1px solid ${border}`, backdropFilter: "blur(20px)" }}
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

                {/* Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-2xl font-black text-white shadow-lg shadow-blue-500/30">
                    PG
                  </div>
                  <div>
                    <p className="font-bold" style={{ color: textPrimary }}>Pradip Giri</p>
                    <p className="text-sm text-blue-400 font-medium">Software Engineer II</p>
                    <p className="text-xs mt-0.5" style={{ color: textMuted }}>@ Walmart Global Tech</p>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 block" />
                      <span className="text-xs text-green-400">Available for opportunities</span>
                    </div>
                  </div>
                </div>

                {/* Contact quick info */}
                <div className="space-y-2 mb-5">
                  {[
                    { icon: MapPin, text: "Bengaluru, India", color: "#f59e0b" },
                    { icon: Mail, text: "pr.pradipgiri25@gmail.com", color: "#ef4444" },
                    { icon: Phone, text: "+91 8207077697", color: "#10b981" },
                  ].map(({ icon: Icon, text, color }) => (
                    <div key={text} className="flex items-center gap-2">
                      <Icon size={12} style={{ color }} />
                      <span className="text-xs font-mono" style={{ color: textMuted }}>{text}</span>
                    </div>
                  ))}
                </div>

                {/* Core tech */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {["Java 21", "Spring Boot", "Kafka", "GraphQL", "PostgreSQL", "Redis", "Docker", "AWS"].map((t) => (
                    <span key={t} className="px-2 py-1 rounded-lg text-xs font-mono font-semibold" style={{ background: isDark ? "rgba(59,130,246,0.12)" : "rgba(59,130,246,0.08)", color: "#60a5fa", border: "1px solid rgba(59,130,246,0.2)" }}>
                      {t}
                    </span>
                  ))}
                </div>

                {/* Mini metrics */}
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { v: "4+", l: "Years" },
                    { v: "25%", l: "Latency↓" },
                    { v: "2M+", l: "Txns/Day" },
                  ].map((s) => (
                    <div key={s.l} className="text-center p-2.5 rounded-xl" style={{ background: isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)" }}>
                      <p className="font-black text-base text-blue-400">{s.v}</p>
                      <p className="text-xs" style={{ color: textMuted }}>{s.l}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ x: [0, 8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -top-4 -right-4 px-3 py-2 rounded-xl text-xs font-bold text-white flex items-center gap-1.5"
                style={{ background: "linear-gradient(135deg, #3b82f6, #6366f1)", boxShadow: "0 8px 20px rgba(59,130,246,0.4)" }}
              >
                <Briefcase size={10} /> SWE II · Walmart
              </motion.div>
              <motion.div
                animate={{ x: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -bottom-4 -left-4 px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
                style={{ background: isDark ? "rgba(16,185,129,0.15)" : "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)", color: "#34d399" }}
              >
                <CheckCircle size={10} /> Open to Hire
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════ ABOUT ══════════════════════ */}
      <section id="about" className="py-28" style={{ background: sectionAlt }}>
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn><SectionTag>About Me</SectionTag></FadeIn>
          <SectionTitle main="Senior Java" accent="Backend Engineer" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mt-10">
            <FadeIn direction="left">
              <div className="space-y-4 text-base leading-relaxed" style={{ color: textMuted }}>
                <p>
                  I'm a <span style={{ color: "#60a5fa", fontWeight: 600 }}>Senior Java Backend Engineer</span> with <strong style={{ color: textPrimary }}>4+ years</strong> of experience building high-scale microservices and distributed systems using <span style={{ color: textPrimary, fontWeight: 500 }}>Java 17/21, Spring Boot, and Apache Kafka</span>.
                </p>
                <p>
                  Currently a <span style={{ color: "#60a5fa", fontWeight: 600 }}>Software Engineer II at Walmart Global Tech</span>, I've delivered measurable impact — including a <strong style={{ color: textPrimary }}>25% reduction in event processing latency</strong> and <strong style={{ color: textPrimary }}>40% fewer cascading failures</strong> in production distributed systems.
                </p>
                <p>
                  I've built solutions across <span style={{ color: textPrimary, fontWeight: 500 }}>Retail, Financial Services, Telecom, and Healthcare</span> domains. My stack spans event-driven architecture, system design (HLD/LLD), GraphQL APIs, Resilience4j, Redis, Cassandra, Elasticsearch, AWS, Docker, and Kubernetes.
                </p>
                <p>
                  I'm passionate about writing <span style={{ color: "#60a5fa", fontWeight: 600 }}>clean, testable code</span>, designing fault-tolerant systems, and mentoring junior engineers. Based in <strong style={{ color: textPrimary }}>Hyderabad, India</strong>, open to <span style={{ color: "#60a5fa", fontWeight: 600 }}>Remote, Hybrid, and On-site</span> opportunities globally.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 mt-6">
                {["Clean Code", "System Design (HLD/LLD)", "Event-Driven", "High Availability", "Fault Tolerance", "TDD", "Agile Scrum", "Mentorship"].map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full text-xs font-semibold" style={{ background: "rgba(59,130,246,0.1)", color: "#60a5fa", border: "1px solid rgba(59,130,246,0.2)" }}>
                    {tag}
                  </span>
                ))}
              </div>
            </FadeIn>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((s, i) => {
                const { count, ref } = useCountUp(s.value);
                return (
                  <FadeIn key={s.label} delay={i * 0.1} direction="scale">
                    <motion.div
                      ref={ref}
                      whileHover={{ y: -6, scale: 1.02 }}
                      className="relative rounded-2xl p-6 overflow-hidden group"
                      style={{ background: cardBg, border: `1px solid ${border}` }}
                    >
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: "radial-gradient(circle at 30% 30%, rgba(59,130,246,0.08), transparent 70%)" }} />
                      <p className="text-4xl font-black text-blue-400">{count}{s.suffix}</p>
                      <p className="text-sm mt-1" style={{ color: textMuted }}>{s.label}</p>
                    </motion.div>
                  </FadeIn>
                );
              })}
            </div>
          </div>

          {/* Quick info */}
          <FadeIn className="mt-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: MapPin, label: "Location", value: "Hyderabad, India" },
                { icon: Briefcase, label: "Current Role", value: "SWE II · Walmart" },
                { icon: Code2, label: "Experience", value: "4+ Years" },
                { icon: Star, label: "Domains", value: "Retail · Fintech · Telecom · HC" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-3 p-4 rounded-xl" style={{ background: cardBg, border: `1px solid ${border}` }}>
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0">
                    <Icon size={14} className="text-blue-400" />
                  </div>
                  <div>
                    <p className="text-xs" style={{ color: textMuted }}>{label}</p>
                    <p className="text-sm font-semibold" style={{ color: textPrimary }}>{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ══════════════════════ SKILLS ══════════════════════ */}
      <section id="skills" className="py-28" style={{ background: bg }}>
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn><SectionTag>Technical Skills</SectionTag></FadeIn>
          <SectionTitle main="Complete" accent="Tech Stack" />
          <FadeIn>
            <p className="text-base mb-12 max-w-xl" style={{ color: textMuted }}>
              Hands-on across the full backend stack — from language runtime to cloud infrastructure and observability.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {SKILLS.map((group, gi) => (
              <FadeIn key={group.category} delay={gi * 0.07}>
                <motion.div
                  whileHover={{ y: -6, scale: 1.01 }}
                  className="relative rounded-2xl p-6 overflow-hidden group h-full"
                  style={{ background: cardBg, border: `1px solid ${border}` }}
                >
                  <div className="absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${group.color}60, transparent)` }} />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: `radial-gradient(circle at 20% 20%, ${group.color}10, transparent 60%)` }} />
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${group.color}18`, border: `1px solid ${group.color}30` }}>
                      <group.icon size={17} style={{ color: group.color }} />
                    </div>
                    <span className="font-bold text-sm" style={{ color: textPrimary }}>{group.category}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill, si) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: gi * 0.05 + si * 0.025 }}
                        whileHover={{ scale: 1.08, y: -1 }}
                        className="px-3 py-1.5 rounded-lg text-xs font-mono font-semibold cursor-default transition-colors"
                        style={{ background: isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)", color: textMuted, border: `1px solid ${border}` }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════ EXPERIENCE ══════════════════════ */}
      <section id="experience" className="py-28" style={{ background: sectionAlt }}>
        <div className="max-w-5xl mx-auto px-6">
          <FadeIn><SectionTag>Work Experience</SectionTag></FadeIn>
          <SectionTitle main="Career" accent="Timeline" />
          <FadeIn>
            <p className="text-base mb-12 max-w-xl" style={{ color: textMuted }}>
              4+ years across Retail, Financial Services, Telecom, and Healthcare — from intern to Software Engineer II at Walmart Global Tech.
            </p>
          </FadeIn>

          <div className="relative">
            <div className="absolute left-5 md:left-8 top-0 bottom-0 w-px" style={{ background: `linear-gradient(180deg, #3b82f6, rgba(59,130,246,0.05))` }} />

            <div className="space-y-8">
              {EXPERIENCE.map((exp, i) => (
                <FadeIn key={exp.company} delay={i * 0.1} direction="left">
                  <div className="relative flex gap-6 md:gap-10">
                    {/* Timeline dot */}
                    <div className="relative z-10 shrink-0">
                      <motion.div
                        whileHover={{ scale: 1.25 }}
                        className="w-10 h-10 md:w-16 md:h-16 rounded-full flex items-center justify-center shadow-lg"
                        style={{ background: `linear-gradient(135deg, ${exp.color}, ${exp.color}99)`, boxShadow: `0 0 18px ${exp.color}50` }}
                      >
                        <Briefcase size={15} className="text-white" />
                      </motion.div>
                    </div>

                    {/* Card */}
                    <motion.div
                      whileHover={{ x: 4 }}
                      className="flex-1 rounded-2xl p-6 md:p-8 relative overflow-hidden group"
                      style={{ background: cardBg, border: `1px solid ${border}` }}
                    >
                      <div className="absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${exp.color}60, transparent)` }} />
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: `radial-gradient(circle at 0% 0%, ${exp.color}08, transparent 60%)` }} />

                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 mb-5">
                        <div>
                          <h3 className="text-lg font-bold" style={{ color: textPrimary }}>{exp.title}</h3>
                          <p className="font-semibold" style={{ color: exp.color }}>
                            {exp.company}
                            {exp.via && <span className="text-xs font-normal ml-1" style={{ color: textMuted }}>{exp.via}</span>}
                          </p>
                          <div className="flex flex-wrap items-center gap-2 mt-1">
                            <span className="text-xs flex items-center gap-1" style={{ color: textMuted }}>
                              <MapPin size={10} /> {exp.location}
                            </span>
                            <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)", color: textMuted }}>
                              {exp.domain}
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-col items-start md:items-end gap-1 shrink-0">
                          <span className="px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap" style={{ background: `${exp.color}18`, color: exp.color, border: `1px solid ${exp.color}30` }}>
                            {exp.period}
                          </span>
                          <span className="text-xs" style={{ color: textMuted }}>{exp.type}</span>
                        </div>
                      </div>

                      <ul className="space-y-2">
                        {exp.highlights.map((h) => (
                          <li key={h} className="flex gap-2.5 text-sm" style={{ color: textMuted }}>
                            <CheckCircle size={13} className="mt-0.5 shrink-0" style={{ color: exp.color }} />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════ PROJECTS ══════════════════════ */}
      <section id="projects" className="py-28" style={{ background: bg }}>
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn><SectionTag>Work Projects</SectionTag></FadeIn>
          <SectionTitle main="Featured" accent="Projects" />
          <FadeIn>
            <p className="text-base mb-10 max-w-xl" style={{ color: textMuted }}>
              Real projects from production environments — built and shipped at scale.
            </p>
          </FadeIn>

          {/* Filter */}
          <FadeIn className="flex flex-wrap gap-2 mb-10">
            {projCategories.map((cat) => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setProjectFilter(cat)}
                className="px-4 py-2 rounded-full text-sm font-semibold transition-all"
                style={{
                  background: projectFilter === cat ? "linear-gradient(135deg, #3b82f6, #6366f1)" : cardBg,
                  color: projectFilter === cat ? "white" : textMuted,
                  border: `1px solid ${projectFilter === cat ? "transparent" : border}`,
                }}
              >
                {cat}
              </motion.button>
            ))}
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  whileHover={{ y: -8 }}
                  className="relative rounded-2xl p-7 overflow-hidden group"
                  style={{ background: cardBg, border: `1px solid ${border}` }}
                >
                  <div className="absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${project.color}80, transparent)` }} />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: `radial-gradient(circle at 20% 20%, ${project.color}10, transparent 60%)` }} />

                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: `${project.color}18`, border: `1px solid ${project.color}30` }}>
                        <project.icon size={19} style={{ color: project.color }} />
                      </div>
                      <div>
                        <h3 className="font-bold text-sm leading-tight" style={{ color: textPrimary }}>{project.title}</h3>
                        <p className="text-xs mt-0.5" style={{ color: project.color }}>{project.company}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-xs px-2 py-0.5 rounded-full font-mono" style={{ background: `${project.color}15`, color: project.color }}>
                        {project.category}
                      </span>
                      <span className="text-xs" style={{ color: textMuted }}>{project.period}</span>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed mb-4" style={{ color: textMuted }}>{project.description}</p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.features.map((f) => (
                      <span key={f} className="text-xs px-2 py-0.5 rounded-md flex items-center gap-1" style={{ color: textMuted, background: isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)", border: `1px solid ${border}` }}>
                        <CheckCircle size={8} style={{ color: project.color }} /> {f}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-4" style={{ borderTop: `1px solid ${border}` }}>
                    {project.tech.map((t) => (
                      <span key={t} className="text-xs font-mono px-2 py-1 rounded-lg font-semibold" style={{ background: `${project.color}12`, color: project.color, border: `1px solid ${project.color}25` }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ══════════════════════ EDUCATION ══════════════════════ */}
      <section id="education" className="py-28" style={{ background: sectionAlt }}>
        <div className="max-w-5xl mx-auto px-6">
          <FadeIn><SectionTag>Education</SectionTag></FadeIn>
          <SectionTitle main="Academic" accent="Background" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            {EDUCATION.map((edu, i) => (
              <FadeIn key={edu.degree} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.01 }}
                  className="relative rounded-2xl p-7 overflow-hidden group"
                  style={{ background: cardBg, border: `1px solid ${border}` }}
                >
                  <div className="absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${edu.color}70, transparent)` }} />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: `radial-gradient(circle at 30% 30%, ${edu.color}10, transparent 60%)` }} />

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${edu.color}15`, border: `1px solid ${edu.color}30` }}>
                      <edu.icon size={22} style={{ color: edu.color }} />
                    </div>
                    <div>
                      <h3 className="font-bold leading-snug" style={{ color: textPrimary }}>{edu.degree}</h3>
                      <p className="text-sm mt-1 font-medium" style={{ color: edu.color }}>{edu.institution}</p>
                      <div className="flex flex-wrap items-center gap-3 mt-2">
                        <span className="text-xs flex items-center gap-1" style={{ color: textMuted }}>
                          <MapPin size={10} /> {edu.location}
                        </span>
                        <span className="text-xs font-mono px-2 py-0.5 rounded-full" style={{ background: `${edu.color}15`, color: edu.color, border: `1px solid ${edu.color}25` }}>
                          {edu.period}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════ CONTACT ══════════════════════ */}
      <section id="contact" className="py-28" style={{ background: bg }}>
        <div className="max-w-6xl mx-auto px-6">
          <FadeIn><SectionTag>Get In Touch</SectionTag></FadeIn>
          <SectionTitle main="Let's" accent="Connect" />
          <FadeIn>
            <p className="text-base mb-12 max-w-xl" style={{ color: textMuted }}>
              Open to backend engineering roles, consulting engagements, and architecture discussions. I typically respond within 24 hours.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Form */}
            <FadeIn className="lg:col-span-3" direction="left">
              <div className="relative rounded-2xl p-8 overflow-hidden" style={{ background: cardBg, border: `1px solid ${border}` }}>
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />
                {formSent ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-16 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                      className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5"
                      style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.3)" }}
                    >
                      <CheckCircle size={36} className="text-blue-400" />
                    </motion.div>
                    <h3 className="text-xl font-bold mb-2" style={{ color: textPrimary }}>Message Sent!</h3>
                    <p style={{ color: textMuted }}>Thanks! I'll reply to pr.pradipgiri25@gmail.com within 24 hours.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <h3 className="text-lg font-bold mb-5" style={{ color: textPrimary }}>Send a Message</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs mb-1.5" style={{ color: textMuted }}>Full Name *</label>
                        <input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="John Smith" className={inputCls} />
                        {formErrors.name && <p className="text-xs text-red-400 mt-1">{formErrors.name}</p>}
                      </div>
                      <div>
                        <label className="block text-xs mb-1.5" style={{ color: textMuted }}>Email *</label>
                        <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="john@company.com" className={inputCls} />
                        {formErrors.email && <p className="text-xs text-red-400 mt-1">{formErrors.email}</p>}
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs mb-1.5" style={{ color: textMuted }}>Subject *</label>
                      <input value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} placeholder="Job Opportunity / Project Inquiry / Collaboration" className={inputCls} />
                      {formErrors.subject && <p className="text-xs text-red-400 mt-1">{formErrors.subject}</p>}
                    </div>
                    <div>
                      <label className="block text-xs mb-1.5" style={{ color: textMuted }}>Message *</label>
                      <textarea rows={5} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} placeholder="Tell me about the role or project you have in mind..." className={inputCls + " resize-none"} />
                      {formErrors.message && <p className="text-xs text-red-400 mt-1">{formErrors.message}</p>}
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.02, boxShadow: "0 0 24px rgba(59,130,246,0.4)" }}
                      whileTap={{ scale: 0.97 }}
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-blue-600 to-indigo-600"
                    >
                      Send Message <Send size={14} />
                    </motion.button>
                  </form>
                )}
              </div>
            </FadeIn>

            {/* Contact info */}
            <FadeIn className="lg:col-span-2" direction="right">
              <div className="space-y-3">
                {[
                  { icon: Mail, label: "Email", value: "pr.pradipgiri25@gmail.com", color: "#ef4444", href: "mailto:pr.pradipgiri25@gmail.com" },
                  { icon: Phone, label: "Phone", value: "+91 8207077697", color: "#10b981", href: "tel:+917872215668" },
                  {  icon: Linkedin,label: "LinkedIn",
                     value: "linkedin.com/in/pradip-giri-4a7512208",
                     color: "#0077B5",
                     href: "https://www.linkedin.com/in/pradip-giri-4a7512208/" },
                  { icon: Github, label: "GitHub", value: "https://github.com/PRA123IP", color: isDark ? "#e2e8f0" : "#0f172a", href: "#" },
                  { icon: MapPin, label: "Location", value: "Bengaluru, India", color: "#f59e0b", href: "#" },
                ].map(({ icon: Icon, label, value, color, href }) => (
                  <motion.a
                    key={label}
                    href={href}
                    whileHover={{ x: 6, scale: 1.01 }}
                    className="flex items-center gap-4 p-4 rounded-xl transition-all"
                    style={{ background: cardBg, border: `1px solid ${border}` }}
                  >
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${color}15`, border: `1px solid ${color}25` }}>
                      <Icon size={15} style={{ color }} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs" style={{ color: textMuted }}>{label}</p>
                      <p className="text-sm font-semibold truncate" style={{ color: textPrimary }}>{value}</p>
                    </div>
                  </motion.a>
                ))}

                <motion.a
                  href="#"
                  whileHover={{ scale: 1.02, boxShadow: "0 0 22px rgba(59,130,246,0.35)" }}
                  className="flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-sm text-white w-full mt-3 bg-gradient-to-r from-blue-600 to-indigo-600"
                >
<a
  href="https://drive.google.com/uc?export=download&id=1p26cqLelefAORuzl9eNA0ms7QoKhzqqw"
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center gap-2 mt-3 px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 w-fit"
>
  <Download size={15} />
  <span>Download Resume</span>
</a>
                </motion.a>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ══════════════════════ FOOTER ══════════════════════ */}
      <footer className="py-8" style={{ background: isDark ? "#060b17" : "#f1f5f9", borderTop: `1px solid ${border}` }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                <Code2 size={12} className="text-white" />
              </div>
              <span className="font-bold text-sm" style={{ color: textPrimary }}>Pradip Giri</span>
            </div>
            <p className="text-xs text-center" style={{ color: textMuted }}>
              © 2026 Pradip Giri · Built with{" "}
              <span className="text-blue-400">React, Tailwind CSS & Framer Motion</span>
            </p>
      <div className="flex gap-3">
        {socialLinks.map((item, i) => {
          const Icon = item.icon;

          return (
            <motion.a
              key={i}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, y: -2 }}
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{
                background: cardBg,
                border: `1px solid ${border}`,
              }}
            >
              <Icon size={13} style={{ color: textMuted }} />
            </motion.a>
          );
        })}
      </div>
          </div>
        </div>
      </footer>


      {/* ══════════════════════ SCROLL TO TOP ══════════════════════ */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            whileHover={{ scale: 1.15, boxShadow: "0 0 18px rgba(59,130,246,0.5)" }}
            whileTap={{ scale: 0.9 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-8 right-8 w-11 h-11 rounded-xl flex items-center justify-center z-50 text-white"
            style={{ background: "linear-gradient(135deg, #3b82f6, #6366f1)", boxShadow: "0 4px 20px rgba(59,130,246,0.3)" }}
          >
            <ChevronUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
const socialLinks = [
  {
    icon: Github,
    href: "https://github.com/PRA123IP",
  },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/pradip-giri-4a7512208/",
  },
  {
    icon: Mail,
    href: "mailto:pr.pradipgiri25@gmail.com",
  },
];