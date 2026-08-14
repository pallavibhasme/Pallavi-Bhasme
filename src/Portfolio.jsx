import React, { useState, useEffect } from "react";
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ExternalLink,
  ArrowUpRight,
  Terminal,
  Code2,
  Database,
  Cloud,
  Sparkles,
  Moon,
  Sun,
} from "lucide-react";

// Custom CSS for animation + reduced-motion support
const style = document.createElement("style");
style.textContent = `
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(24px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes blink {
    0%, 49% { opacity: 1; }
    50%, 100% { opacity: 0; }
  }
  .animate-fadeInUp { animation: fadeInUp 0.9s ease-out forwards; }
  .cursor-blink { animation: blink 1s step-end infinite; }
  @media (prefers-reduced-motion: reduce) {
    * { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }
  }
`;
document.head.appendChild(style);

// ── Navbar ──────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-neutral-950/80 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-5">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-rose-400 to-cyan-500 rounded-md flex items-center justify-center">
              <span className="text-neutral-950 font-mono font-bold text-sm">
                PB
              </span>
            </div>
            <span className="text-neutral-200 font-mono text-sm hidden sm:block">
              pallavi<span className="text-rose-400">.</span>bhasme
            </span>
          </div>

          <div className="flex items-center gap-8">
            <a
              href="#work"
              className="text-neutral-400 hover:text-rose-400 transition-colors text-sm font-mono hidden md:block"
            >
              work
            </a>
            <a
              href="#about"
              className="text-neutral-400 hover:text-rose-400 transition-colors text-sm font-mono hidden md:block"
            >
              about
            </a>
            <a
              href="#contact"
              className="text-neutral-400 hover:text-rose-400 transition-colors text-sm font-mono hidden md:block"
            >
              contact
            </a>
            <a
              href="#contact"
              className="px-4 py-2 border border-rose-500/40 text-rose-400 text-xs font-mono rounded hover:bg-rose-500/10 transition-colors"
            >
              hire_me()
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}

// ── Hero ──────────────────────────────────────────────
function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [typedText, setTypedText] = useState("");
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = [
    "Java Backend Developer",
    "Spring Boot Engineer",
    "Microservices Developer",
    "REST API Specialist",
  ];

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
    const typingSpeed = isDeleting ? 40 : 90;

    const timer = setTimeout(() => {
      if (!isDeleting && typedText === currentRole) {
        setTimeout(() => setIsDeleting(true), 1800);
      } else if (isDeleting && typedText === "") {
        setIsDeleting(false);
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        setTypedText(
          isDeleting
            ? currentRole.substring(0, typedText.length - 1)
            : currentRole.substring(0, typedText.length + 1)
        );
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, currentRoleIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-neutral-950">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background: `radial-gradient(650px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(244,63,94,0.12), transparent 45%)`,
        }}
      ></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-12 py-32 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full mb-10 font-mono text-xs text-neutral-400">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
          available for opportunities
        </div>

        <h1 className="font-mono text-5xl md:text-7xl font-bold mb-5 tracking-tight text-neutral-100">
          Pallavi Bhasme
        </h1>

        <div className="flex flex-wrap justify-center items-center gap-2 mb-8 text-xl md:text-2xl font-mono">
          <span className="text-cyan-400">&gt;</span>
          <span className="text-neutral-300 min-h-[36px] flex items-center">
            {typedText}
            <span className="inline-block w-2 h-5 bg-rose-400 ml-1 cursor-blink"></span>
          </span>
        </div>

        <p className="text-base md:text-lg text-neutral-500 max-w-2xl mx-auto leading-relaxed">
          Building backend services, REST APIs, and microservices with
          <span className="text-rose-400 font-medium"> Java</span> and
          <span className="text-rose-400 font-medium"> Spring Boot</span> —
          with additional experience across
          <span className="text-cyan-400 font-medium"> Node.js and React</span>.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-12">
          <a
            href="#contact"
            className="group px-7 py-3.5 bg-rose-400 text-neutral-950 rounded-lg font-semibold hover:bg-rose-300 transition-all flex items-center gap-2 shadow-lg shadow-rose-500/10"
          >
            Let's Talk
            <ArrowUpRight
              size={18}
              className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
            />
          </a>
          <a
            href="#work"
            className="px-7 py-3.5 bg-white/5 border border-white/10 text-neutral-200 rounded-lg font-semibold hover:bg-white/10 transition-all"
          >
            View Work
          </a>
        </div>

        <div className="flex justify-center items-center gap-4 mt-10">
          <a
            href="https://github.com/pallavibhasme"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-white/5 border border-white/10 rounded-full hover:border-rose-400/40 hover:text-rose-400 transition-all"
          >
            <Github size={20} className="text-neutral-300" />
          </a>
          <a
            href="https://linkedin.com/in/pallavi-bhasme-653bb8201"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-white/5 border border-white/10 rounded-full hover:border-rose-400/40 hover:text-rose-400 transition-all"
          >
            <Linkedin size={20} className="text-neutral-300" />
          </a>
          <a
            href="mailto:pallavibhasme13@gmail.com"
            className="p-3 bg-white/5 border border-white/10 rounded-full hover:border-rose-400/40 hover:text-rose-400 transition-all"
          >
            <Mail size={20} className="text-neutral-300" />
          </a>
        </div>

        <div className="mt-10 flex flex-wrap justify-center items-center gap-2 text-sm text-neutral-600 font-mono">
          <MapPin size={14} /> Nagpur, Maharashtra
        </div>
      </div>
    </section>
  );
}

// ── About ──────────────────────────────────────────────
function About() {
  const [visibleCards, setVisibleCards] = useState([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.index);
            setVisibleCards((prev) => [...new Set([...prev, index])]);
          }
        });
      },
      { threshold: 0.1 }
    );
    const cards = document.querySelectorAll(".skill-card");
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText("pallavibhasme13@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const skills = [
    { category: "Languages", icon: Sparkles, items: ["Java", "JavaScript", "SQL", "C++"] },
    { category: "Backend", icon: Terminal, items: ["Spring Boot", "Spring Security", "Node.js", "Express.js", "REST APIs", "Microservices", "JWT", "RBAC"] },
    { category: "Frontend", icon: Code2, items: ["React.js", "HTML5", "CSS3", "Tailwind CSS"] },
    { category: "Databases", icon: Database, items: ["MySQL", "MongoDB", "Database Design"] },
    { category: "Cloud & Tools", icon: Cloud, items: ["AWS EC2", "Git", "GitHub", "Postman", "OpenAPI", "IntelliJ IDEA"] },
  ];

  const facts = [
    { icon: MapPin, label: "Based in", value: "Nagpur, Maharashtra" },
    { icon: Terminal, label: "Current role", value: "Full Stack Developer — Backend Focus" },
    { icon: Code2, label: "Specialization", value: "Java & Spring Boot Microservices" },
    { icon: Sparkles, label: "Experience", value: "2 years backend development" },
  ];

  return (
    <section id="about" className="py-28 md:py-32 bg-neutral-950">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-28">
          <h2 className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-4">
            <span className="text-cyan-500">//</span> who I am
          </h2>
          <h3 className="text-4xl md:text-6xl font-bold text-neutral-100 mb-12">
            About Me
          </h3>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-6">
              <p className="text-xl text-neutral-300 leading-relaxed">
                Hi, I'm Pallavi — a{" "}
                <span className="text-rose-400 font-semibold">
                  Java Backend Developer
                </span>{" "}
                with 2 years of experience building backend services, REST
                APIs, and microservices using Java, Spring Boot, and Spring
                Security.
              </p>

              <p className="text-lg text-neutral-400 leading-relaxed">
                I work on business-critical workflows, integrating{" "}
                <span className="text-cyan-400 font-semibold">
                  MySQL and MongoDB
                </span>{" "}
                databases, implementing JWT authentication and Role-Based
                Access Control, and optimizing SQL queries. I also bring
                experience with{" "}
                <span className="text-cyan-400 font-semibold">
                  Node.js, Express.js, and React.js
                </span>{" "}
                from earlier full-stack and freelance work, and have deployed
                projects on{" "}
                <span className="text-cyan-400 font-semibold">AWS</span>.
              </p>

              <p className="text-lg text-neutral-400 leading-relaxed">
                Outside of coding, I enjoy exploring tools and ideas that make
                development smoother. I believe in staying consistent,
                learning continuously, and building software that's easy to
                use and easy to maintain.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <a
                  href="/Pallavi_Bhasme_Java_Backend_Resume.pdf"
                  download="Pallavi_Bhasme_Java_Backend_Resume.pdf"
                  className="group px-7 py-3.5 bg-rose-400 text-neutral-950 rounded-lg font-semibold hover:bg-rose-300 transition-all flex items-center gap-3"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download Resume
                  <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>

                <button
                  onClick={copyEmail}
                  className="relative px-7 py-3.5 bg-white/5 border border-white/10 text-neutral-200 rounded-lg font-semibold hover:bg-white/10 transition-all flex items-center gap-3"
                >
                  <Mail size={18} />
                  {copied ? "Email Copied!" : "Copy Email"}
                  {copied && (
                    <span className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-emerald-500 text-neutral-950 text-xs font-semibold px-3 py-1.5 rounded-md">
                      ✓ Copied
                    </span>
                  )}
                </button>
              </div>
            </div>

            <div className="p-6 bg-neutral-900/50 border border-white/10 rounded-2xl font-mono">
              <div className="flex items-center gap-2 px-2 pb-4 mb-2 border-b border-white/10 text-xs text-neutral-500">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/60"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/60"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/60"></span>
                <span className="ml-2">quick-facts.json</span>
              </div>
              <div className="space-y-3">
                {facts.map((fact, i) => (
                  <div key={i} className="flex items-start gap-3 px-2 py-2">
                    <fact.icon size={16} className="text-cyan-400 mt-0.5 shrink-0" />
                    <div className="text-sm">
                      <span className="text-neutral-500">{fact.label}: </span>
                      <span className="text-neutral-200">{fact.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-28 mb-16">
          <h2 className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-4">
            <span className="text-cyan-500">//</span> expertise
          </h2>
          <h3 className="text-4xl md:text-6xl font-bold text-neutral-100 mb-6">
            Skills & Technologies
          </h3>
          <p className="text-lg text-neutral-400 max-w-3xl leading-relaxed">
            Building business-critical backend services and microservices
            with Java and Spring Boot, backed by full-stack experience from
            database design through to deployment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((skill, index) => (
            <div
              key={index}
              data-index={index}
              className={`skill-card group p-7 bg-neutral-900/50 border border-white/10 rounded-2xl hover:border-rose-400/30 transition-all duration-500 ${
                visibleCards.includes(index)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transition: `all 0.6s ease-out ${index * 0.08}s` }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="p-2.5 bg-gradient-to-br from-rose-400/20 to-cyan-500/20 rounded-lg">
                  <skill.icon size={20} className="text-rose-400" />
                </div>
                <h4 className="text-lg font-bold text-neutral-100">
                  {skill.category}
                </h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {skill.items.map((item, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-md text-neutral-400 text-xs font-mono hover:text-cyan-400 hover:border-cyan-400/30 transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Experience ──────────────────────────────────────────────
function Experience() {
  return (
    <section className="py-28 md:py-32 bg-neutral-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-16">
          <h2 className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-4">
            <span className="text-cyan-500">//</span> journey
          </h2>
          <h3 className="text-4xl md:text-6xl font-bold text-neutral-100">
            Professional Experience
          </h3>
        </div>

        <div className="relative pl-10">
          <div className="absolute left-2 top-2 bottom-2 w-px bg-white/10"></div>

          <div className="space-y-10">
            {/* Current Role */}
            <div className="relative">
              <span className="absolute -left-8 top-8 w-3 h-3 rounded-full bg-rose-400 ring-4 ring-neutral-950"></span>
              <div className="group relative p-8 bg-neutral-900/50 border border-white/10 rounded-2xl hover:border-rose-400/30 transition-all duration-500">
                <div className="absolute top-8 right-8">
                  <span className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-emerald-400 text-xs font-mono">
                    ● current
                  </span>
                </div>

                <div className="mb-6">
                  <h4 className="text-2xl md:text-3xl font-bold text-neutral-100 mb-2">
                    Full Stack Developer — Backend Focus
                  </h4>
                  <p className="text-lg text-rose-400 mb-1 font-medium">Quantumforge LLP</p>
                  <p className="text-neutral-500 text-sm font-mono">Jan 2025 – Present · Pune</p>
                </div>

                <div className="space-y-2.5 text-neutral-400">
                  {[
                    "Own REST API development across the platform — 20+ endpoints shipped for auth, consumer, and vehicle workflows.",
                    "Secured every service with JWT authentication and role-based access control across multiple user roles.",
                    "Keep OpenAPI/Swagger docs current so frontend and QA can integrate without guesswork.",
                    "First responder on backend bugs — debug, patch, and ship fixes through to production.",
                  ].map((line, i) => (
                    <p key={i} className="flex gap-3">
                      <span className="text-cyan-500 mt-1 shrink-0">▹</span>
                      <span>{line}</span>
                    </p>
                  ))}
                </div>

                {/* <ArchitectureDiagram /> */}
              </div>
            </div>

            {/* Previous Role */}
            <div className="relative">
              <span className="absolute -left-8 top-8 w-3 h-3 rounded-full bg-cyan-400 ring-4 ring-neutral-950"></span>
              <div className="group relative p-8 bg-neutral-900/50 border border-white/10 rounded-2xl hover:border-cyan-400/30 transition-all duration-500">
                <div className="mb-6">
                  <h4 className="text-2xl md:text-3xl font-bold text-neutral-100 mb-2">
                    Backend Developer Intern
                  </h4>
                  <p className="text-lg text-cyan-400 mb-1 font-medium">
                    Netbugs Solutions & Services LLP
                  </p>
                  <p className="text-neutral-500 text-sm font-mono">Jul 2024 – Dec 2024 · Remote</p>
                </div>

                <div className="space-y-2.5 text-neutral-400">
                  {[
                    "Built and maintained 30+ REST APIs using Node.js, Express.js, and MySQL for an AI-powered interview preparation platform.",
                    "Implemented JWT authentication, CRUD operations, and RBAC to secure application workflows and manage role-based access.",
                    "Optimized SQL queries and backend logic to improve API response time and overall application performance.",
                    "Integrated REST APIs with frontend workflows and collaborated with developers to deliver backend features.",
                  ].map((line, i) => (
                    <p key={i} className="flex gap-3">
                      <span className="text-cyan-500 mt-1 shrink-0">▹</span>
                      <span>{line}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>

            {/* Education */}
            <div className="relative">
              <span className="absolute -left-8 top-8 w-3 h-3 rounded-full bg-neutral-500 ring-4 ring-neutral-950"></span>
              <div className="p-8 bg-neutral-900/50 border border-white/10 rounded-2xl">
                <h4 className="text-2xl font-bold text-neutral-100 mb-2">
                  Bachelor of Engineering
                </h4>
                <p className="text-lg text-cyan-400 mb-1 font-medium">Information Technology</p>
                <p className="text-neutral-400">Nagpur Institute of Technology</p>
                <p className="text-neutral-500 text-sm font-mono mt-1">Graduated 2023</p>
              </div>
            </div>

            {/* Certifications */}
            <div className="relative">
              <span className="absolute -left-8 top-8 w-3 h-3 rounded-full bg-neutral-500 ring-4 ring-neutral-950"></span>
              <div className="p-8 bg-neutral-900/50 border border-white/10 rounded-2xl">
                <h4 className="text-xl font-bold text-neutral-100 mb-5">Certifications</h4>
                <div className="grid md:grid-cols-2 gap-3">
                  {["MERN Stack Development — CodeHelp", "Object Oriented Thinking in Python — SP Classes"].map((cert, i) => (
                    <div key={i} className="flex items-center gap-3 p-4 bg-white/5 rounded-lg border border-white/5">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full shrink-0"></span>
                      <span className="text-neutral-300 text-sm">{cert}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Architecture diagram: shows how the goods-transport platform is wired ──
// function ArchitectureDiagram() {
//   const nodes = [
//     { label: "Client App", sub: "Web / Mobile", accent: "border-white/10 text-neutral-300" },
//     { label: "Auth Service", sub: "JWT · RBAC", accent: "border-rose-400/30 text-rose-300" },
//     { label: "Core Services", sub: "Consumer · Vehicle", accent: "border-cyan-400/30 text-cyan-300" },
//     { label: "MySQL", sub: "Data layer", accent: "border-emerald-400/30 text-emerald-300" },
//   ];

//   return (
//     <div className="mt-8 pt-8 border-t border-white/10">
//       <p className="font-mono text-xs text-neutral-500 mb-5">
//         <span className="text-cyan-500">//</span> how a request flows through the platform
//       </p>
//       <div className="flex flex-col md:flex-row items-stretch justify-between gap-2">
//         {nodes.map((node, i) => (
//           <React.Fragment key={i}>
//             <div className={`flex-1 px-4 py-3 rounded-lg bg-neutral-950/60 border ${node.accent} text-center`}>
//               <p className="font-mono text-sm font-semibold">{node.label}</p>
//               <p className="font-mono text-[11px] text-neutral-500 mt-1">{node.sub}</p>
//             </div>
//             {i < nodes.length - 1 && (
//               <div className="flex items-center justify-center text-neutral-600 shrink-0 py-1 md:py-0">
//                 <span className="hidden md:inline text-lg">→</span>
//                 <span className="md:hidden text-lg">↓</span>
//               </div>
//             )}
//           </React.Fragment>
//         ))}
//       </div>
//     </div>
//   );
// }

// ── Projects ──────────────────────────────────────────────
function Projects() {
  const [visibleProjects, setVisibleProjects] = useState([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.index);
            setVisibleProjects((prev) => [...new Set([...prev, index])]);
          }
        });
      },
      { threshold: 0.1 }
    );
    const projectCards = document.querySelectorAll(".project-card");
    projectCards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      title: "StudyNotion",
      category: "MERN EdTech Platform",
      tech: ["Node.js", "Express.js", "MongoDB", "React.js"],
      problem: "Students needed one place to discover, buy, and track courses — instructors needed a way to manage them.",
      approach: "Built REST APIs for course CRUD, enrollment, and progress tracking, layered with JWT auth across three roles: student, instructor, and admin.",
      result: "A working EdTech platform end-to-end, from database schema through to the React frontend.",
      link: "https://github.com/pallavibhasme/StudyNotion_",
      accent: "amber",
    },
    {
      title: "IT Precision",
      category: "Client Portfolio Website",
      tech: ["React.js", "AWS", "SSL/HTTPS"],
      problem: "A client needed a fast, professional web presence without ongoing infrastructure headaches.",
      approach: "Built the site in React with reusable components, then deployed it on AWS and configured SSL/HTTPS from scratch.",
      result: "A production site running on client-managed infrastructure with proper certificate-based security.",
      accent: "teal",
    },
  ];

  return (
    <section id="work" className="py-28 md:py-32 bg-neutral-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-16">
          <h2 className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-4">
            <span className="text-cyan-500">//</span> portfolio
          </h2>
          <h3 className="text-4xl md:text-6xl font-bold text-neutral-100 mb-6">
            Featured Projects
          </h3>
          <p className="text-lg text-neutral-400 max-w-3xl">
            A showcase of recent work spanning full-stack development, cloud
            deployment, and modern web technologies.
          </p>
        </div>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <div
              key={index}
              data-index={index}
              className={`project-card group relative p-8 md:p-10 bg-neutral-900/50 border border-white/10 rounded-2xl hover:border-white/20 transition-all duration-500 ${
                visibleProjects.includes(index)
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-8"
              }`}
              style={{ transition: `all 0.7s ease-out ${index * 0.15}s` }}
            >
              <div className="flex flex-wrap justify-between items-start gap-4 mb-5">
                <div>
                  <h4 className={`text-2xl md:text-3xl font-bold mb-1 ${project.accent === "amber" ? "text-rose-400" : "text-cyan-400"}`}>
                    {project.title}
                  </h4>
                  <p className="text-neutral-500 uppercase tracking-wider text-xs font-mono">
                    {project.category}
                  </p>
                </div>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link flex items-center gap-2 px-5 py-2.5 bg-white/5 border border-white/10 text-neutral-200 rounded-lg hover:bg-white/10 transition-all text-sm font-medium"
                  >
                    View Code
                    <ExternalLink size={16} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                  </a>
                )}
              </div>

              <div className="flex flex-wrap gap-2 mb-7">
                {project.tech.map((tech, i) => (
                  <span key={i} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-md text-neutral-400 text-xs font-mono">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  { label: "Problem", text: project.problem, color: "text-rose-400" },
                  { label: "Approach", text: project.approach, color: "text-cyan-400" },
                  { label: "Result", text: project.result, color: "text-emerald-400" },
                ].map((block, i) => (
                  <div key={i} className="bg-neutral-950/50 border border-white/5 rounded-lg p-4">
                    <p className={`font-mono text-[11px] uppercase tracking-widest mb-2 ${block.color}`}>
                      {block.label}
                    </p>
                    <p className="text-neutral-400 text-sm leading-relaxed">{block.text}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Contact ──────────────────────────────────────────────
function Contact() {
  const [email, setEmail] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const fullEmail = "pallavibhasme13@gmail.com";

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isTyping) {
            setIsTyping(true);
            let index = 0;
            const timer = setInterval(() => {
              if (index <= fullEmail.length) {
                setEmail(fullEmail.substring(0, index));
                index++;
              } else {
                clearInterval(timer);
              }
            }, 40);
          }
        });
      },
      { threshold: 0.5 }
    );
    const contactSection = document.getElementById("contact");
    if (contactSection) observer.observe(contactSection);
    return () => observer.disconnect();
  }, [isTyping]);

  return (
    <section id="contact" className="py-28 md:py-32 bg-neutral-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-4">
            <span className="text-cyan-500">//</span> get in touch
          </h2>
          <h3 className="text-4xl md:text-6xl font-bold text-neutral-100 mb-8">
            Let's Build Something
            <br />
            <span className="text-rose-400">Reliable.</span>
          </h3>

          <p className="text-lg text-neutral-400 mb-10 leading-relaxed">
            Always open to backend and full-stack roles, or a quick chat about
            APIs and system design. Reach out at{" "}
            <span className="text-cyan-400 font-mono">
              {email}
              <span className="inline-block w-2 h-4 bg-cyan-400 ml-1 cursor-blink"></span>
            </span>
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-14">
            <a
              href="mailto:pallavibhasme13@gmail.com"
              className="group px-8 py-4 bg-rose-400 text-neutral-950 rounded-lg font-semibold hover:bg-rose-300 transition-all flex items-center gap-3"
            >
              Start a Conversation
              <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-10">
            <a href="mailto:pallavibhasme13@gmail.com" className="p-6 bg-neutral-900/50 border border-white/10 rounded-xl hover:border-rose-400/30 transition-all">
              <Mail size={24} className="text-rose-400 mb-3 mx-auto" />
              <h4 className="text-neutral-100 font-semibold mb-1 text-sm">Email</h4>
              <p className="text-neutral-500 text-xs">pallavibhasme13@gmail.com</p>
            </a>
            <a href="https://github.com/pallavibhasme" target="_blank" rel="noopener noreferrer" className="p-6 bg-neutral-900/50 border border-white/10 rounded-xl hover:border-cyan-400/30 transition-all">
              <Github size={24} className="text-cyan-400 mb-3 mx-auto" />
              <h4 className="text-neutral-100 font-semibold mb-1 text-sm">GitHub</h4>
              <p className="text-neutral-500 text-xs">@pallavibhasme</p>
            </a>
            <a href="https://linkedin.com/in/pallavi-bhasme-653bb8201" target="_blank" rel="noopener noreferrer" className="p-6 bg-neutral-900/50 border border-white/10 rounded-xl hover:border-rose-400/30 transition-all">
              <Linkedin size={24} className="text-rose-400 mb-3 mx-auto" />
              <h4 className="text-neutral-100 font-semibold mb-1 text-sm">LinkedIn</h4>
              <p className="text-neutral-500 text-xs">Pallavi Bhasme</p>
            </a>
          </div>

          <p className="text-neutral-600 text-sm font-mono">
            Nagpur, Maharashtra, India · +91 9637841265
          </p>
        </div>
      </div>
    </section>
  );
}

// ── Footer ──────────────────────────────────────────────
function Footer() {
  return (
    <footer className="py-10 bg-neutral-950 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-rose-400 to-cyan-500 rounded-md flex items-center justify-center">
              <span className="text-neutral-950 font-mono font-bold text-sm">PB</span>
            </div>
            <div>
              <p className="text-neutral-200 font-semibold text-sm">Pallavi Bhasme</p>
              <p className="text-neutral-500 text-xs font-mono">Java Backend Developer</p>
            </div>
          </div>

          <div className="flex gap-3">
            <a href="https://github.com/pallavibhasme" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
              <Github size={18} className="text-neutral-400" />
            </a>
            <a href="https://linkedin.com/in/pallavi-bhasme-653bb8201" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
              <Linkedin size={18} className="text-neutral-400" />
            </a>
            <a href="mailto:pallavibhasme13@gmail.com" className="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
              <Mail size={18} className="text-neutral-400" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 text-center text-neutral-600 text-xs font-mono">
          © {new Date().getFullYear()} Pallavi Bhasme · built with care
        </div>
      </div>
    </footer>
  );
}

// ── Main App ──────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen bg-neutral-950">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}
