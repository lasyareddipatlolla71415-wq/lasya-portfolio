
"use client";

import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  Database,
  Network,
  Binary,
  Boxes,
  Workflow,
  Search,
  Server,
  Monitor,
  Braces,
  Code2,
} from "lucide-react";

import styles from "./skills.module.css";

type Tech = [string, string?];

type Skill = {
  name: string;
  heading: string;
  accent: string;
  description: string;
  tech: Tech[];
  experience: string[];
};

/* ADDITIONAL BRAND LOGOS */

const customLogos: Record<string, string> = {
  LangChain:
    "https://cdn.simpleicons.org/langchain/1C3C3C",

  Ollama:
    "https://cdn.simpleicons.org/ollama",

  n8n:
    "https://cdn.simpleicons.org/n8n/EA4B71",
};

/* TECHNICAL SKILLS DATA */

const skills: Skill[] = [
  {
    name: "Programming Languages",
    heading: "Programming",
    accent: "Languages",
    description:
      "Writing structured, maintainable code for software and AI applications.",

    tech: [
      ["Python", "python"],
      ["Java", "java"],
      ["C", "c"],
      ["JavaScript", "javascript"],
      ["TypeScript", "typescript"],
      ["SQL"],
    ],

    experience: [
      "Applied Python in AI applications and backend development.",
      "Used Java and C to practise programming and problem-solving fundamentals.",
      "Built interactive web applications using JavaScript and TypeScript.",
    ],
  },

  {
    name: "AI / ML & Generative AI",
    heading: "AI / ML &",
    accent: "Generative AI",
    description:
      "Building intelligent, data-driven solutions using machine learning and modern generative AI models.",

    tech: [
      ["Python", "python"],
      ["scikit-learn", "scikitlearn"],
      ["PyTorch", "pytorch"],
      ["OpenCV", "opencv"],
      ["LangChain"],
      ["FAISS"],
      ["Ollama"],
    ],

    experience: [
      "Explored retrieval-augmented generation and LLM-powered support applications.",
      "Worked with computer vision and satellite imagery for change detection.",
      "Experimented with machine learning, prompt engineering and AI tool calling.",
    ],
  },

  {
    name: "Frontend Development",
    heading: "Frontend",
    accent: "Development",
    description:
      "Creating responsive interfaces that combine usability, performance and visual design.",

    tech: [
      ["React", "react"],
      ["Next.js", "nextjs"],
      ["TypeScript", "typescript"],
      ["Tailwind CSS", "tailwindcss"],
      ["Vite", "vitejs"],
      ["HTML", "html5"],
      ["CSS", "css3"],
    ],

    experience: [
      "Led a seven-member frontend development team at Pavdhan Technologies.",
      "Worked on dashboards, event interfaces and responsive web experiences.",
      "Built component-based applications using React and Next.js.",
    ],
  },

  {
    name: "Backend Development",
    heading: "Backend",
    accent: "Development",
    description:
      "Connecting user interfaces to application logic, APIs and data services.",

    tech: [
      ["FastAPI", "fastapi"],
      ["Node.js", "nodejs"],
      ["Spring Boot", "spring"],
      ["REST APIs"],
    ],

    experience: [
      "Developed FastAPI services for AI-powered applications.",
      "Worked with authentication, API integration and backend workflows.",
      "Explored Java-based backend development using Spring Boot.",
    ],
  },

  {
    name: "Databases",
    heading: "Data &",
    accent: "Databases",
    description:
      "Designing structured and flexible data systems for application requirements.",

    tech: [
      ["MongoDB", "mongodb"],
      ["MySQL", "mysql"],
      ["Supabase", "supabase"],
      ["Vector Search"],
    ],

    experience: [
      "Designed relational schemas and SQL queries for EVENTORA.",
      "Explored MongoDB and vector retrieval for intelligent applications.",
      "Worked with database integration in full-stack projects.",
    ],
  },

  {
    name: "Tools & Platforms",
    heading: "Tools &",
    accent: "Platforms",
    description:
      "Using modern development tools to collaborate, automate and deploy software.",

    tech: [
      ["Git", "git"],
      ["GitHub", "github"],
      ["GitHub Actions", "githubactions"],
      ["Vercel", "vercel"],
      ["Render", "render"],
      ["n8n"],
      ["Ollama"],
    ],

    experience: [
      "Contributed to open-source projects including freeCodeCamp.",
      "Used Git and GitHub for version control and collaboration.",
      "Explored workflow automation and web application deployment.",
    ],
  },

  {
    name: "CS Fundamentals",
    heading: "Computer Science",
    accent: "Fundamentals",
    description:
      "Developing a strong foundation in the principles behind reliable software systems.",

    tech: [
      ["DSA"],
      ["OOP"],
      ["DBMS"],
      ["Operating Systems"],
      ["Networks"],
    ],

    experience: [
      "Practised data structures, algorithms and object-oriented programming.",
      "Applied database concepts in academic projects.",
      "Studied operating systems and computer networks through coursework.",
    ],
  },
];

/* CUSTOM CONCEPT ICONS */

function ConceptIcon({ name }: { name: string }) {
  const iconProps = {
    size: 48,
    strokeWidth: 1.6,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "SQL":
      return (
        <Database {...iconProps} color="#4479A1" />
      );

    case "FAISS":
      return (
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
        >
          <g stroke="#0866FF" strokeWidth="1.8">
            <path d="M8 12L23 6L38 14L40 32L24 42L8 32Z" />
            <path d="M8 12L24 23L38 14M24 23V42M8 32L24 23L40 32" />
          </g>

          {[
            [8, 12],
            [23, 6],
            [38, 14],
            [40, 32],
            [24, 42],
            [8, 32],
            [24, 23],
          ].map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="3"
              fill="#0866FF"
            />
          ))}
        </svg>
      );

    case "REST APIs":
      return (
        <Workflow {...iconProps} color="#009688" />
      );

    case "Vector Search":
      return (
        <Search {...iconProps} color="#00A35C" />
      );

    case "DSA":
      return (
        <Binary {...iconProps} color="#6366F1" />
      );

    case "OOP":
      return (
        <Boxes {...iconProps} color="#D97706" />
      );

    case "DBMS":
      return (
        <Server {...iconProps} color="#2563EB" />
      );

    case "Operating Systems":
      return (
        <Monitor {...iconProps} color="#64748B" />
      );

    case "Networks":
      return (
        <Network {...iconProps} color="#0891B2" />
      );

    case "LangChain":
      return (
        <Workflow {...iconProps} color="#1C806C" />
      );

    case "Ollama":
      return (
        <Braces {...iconProps} color="currentColor" />
      );

    case "n8n":
      return (
        <Workflow {...iconProps} color="#EA4B71" />
      );

    default:
      return (
        <Code2 {...iconProps} color="currentColor" />
      );
  }
}

/* TECHNOLOGY LOGO COMPONENT */

function Technology({ tech }: { tech: Tech }) {
  const [failed, setFailed] = useState(false);

  const name = tech[0];
  const slug = tech[1];

  const logo =
    customLogos[name] ||
    (slug
      ? `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${slug}/${slug}-original.svg`
      : null);

  return (
    <div className={styles.technology}>
      {logo && !failed ? (
        <img
          src={logo}
          alt=""
          width={48}
          height={48}
          style={{
            objectFit: "contain",
          }}
          onError={() => setFailed(true)}
        />
      ) : (
        <ConceptIcon name={name} />
      )}

      <span>{name}</span>
    </div>
  );
}

/* MAIN SKILLS PAGE */

export default function SkillsPage() {
  const [selected, setSelected] = useState(1);
  const reduced = useReducedMotion();

  const skill = skills[selected];

  return (
    <>
    <section className={styles.page}>

      {/* BACKGROUND WIREFRAME */}

      <svg
        className={styles.wave}
        viewBox="0 0 800 420"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="skillFade">
            <stop
              stopColor="currentColor"
              stopOpacity="0"
            />

            <stop
              offset=".45"
              stopColor="currentColor"
            />

            <stop
              offset="1"
              stopColor="currentColor"
              stopOpacity=".5"
            />
          </linearGradient>
        </defs>

        {Array.from({ length: 38 }, (_, i) => (
          <path
            key={i}
            d={`M-30 ${270 + i * 2}
                C160 ${310 - i * 6},
                210 ${-30 + i * 6},
                360 ${140 + i * 2}
                S560 ${420 - i * 9},
                830 ${20 + i * 9}`}
            stroke="url(#skillFade)"
            strokeWidth=".9"
          />
        ))}
      </svg>

      {/* PAGE HEADER */}

      <header className={styles.header}>
        <div className={styles.eyebrow}>
          Technical Skills
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={styles.eyebrowStar}>
            <path d="M12 2 L13.5 9.5 L21 12 L13.5 14.5 L12 22 L10.5 14.5 L3 12 L10.5 9.5 Z" />
          </svg>
        </div>

        <h1>
          My Technical <em>Skillset</em>
        </h1>

        <p>
          A practical mix of development, AI and systems
          skills, shaped through coursework, projects
          and hackathons.
        </p>
      </header>

      <div className={styles.layout}>

        {/* LEFT CATEGORY NAVIGATION */}

        <nav
          className={styles.categories}
          aria-label="Skill categories"
        >
          {skills.map((s, i) => (
            <button
              key={s.name}
              type="button"
              aria-pressed={selected === i}
              className={`${styles.category} ${
                selected === i ? styles.selected : ""
              }`}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") {
                  setSelected(i);
                }
              }}
              onFocus={() => setSelected(i)}
              onClick={() => setSelected(i)}
            >
              <span>
                {String(i + 1).padStart(2, "0")}
              </span>

              <strong>{s.name}</strong>
            </button>
          ))}
        </nav>

        {/* RIGHT SKILL DETAILS */}

        <div className={styles.details}>
          <div className={styles.eyebrow}>
            {String(selected + 1).padStart(2, "0")} / {String(skills.length).padStart(2, "0")}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={styles.eyebrowStar}>
              <path d="M12 2 L13.5 9.5 L21 12 L13.5 14.5 L12 22 L10.5 14.5 L3 12 L10.5 9.5 Z" />
            </svg>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selected}
              initial={
                reduced
                  ? false
                  : { opacity: 0, y: 8 }
              }
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: reduced ? 0 : 0.16,
              }}
            >
              <h2>
                {skill.heading}{" "}
                <em>{skill.accent}</em>
              </h2>

              <p className={styles.description}>
                {skill.description}
              </p>

              {/* TECHNOLOGY LOGOS */}

              <div className={styles.eyebrow}>
                Technologies I Use
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={styles.eyebrowStar}>
                  <path d="M12 2 L13.5 9.5 L21 12 L13.5 14.5 L12 22 L10.5 14.5 L3 12 L10.5 9.5 Z" />
                </svg>
              </div>

              <div className={styles.technologies}>
                {skill.tech.map((tech) => (
                  <Technology
                    key={tech[0]}
                    tech={tech}
                  />
                ))}
              </div>

              {/* PRACTICAL EXPERIENCE */}

              <div className={styles.eyebrow}>
                Practical Experience
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={styles.eyebrowStar}>
                  <path d="M12 2 L13.5 9.5 L21 12 L13.5 14.5 L12 22 L10.5 14.5 L3 12 L10.5 9.5 Z" />
                </svg>
              </div>

              <ul className={styles.experience}>
                {skill.experience.map((experience) => (
                  <li key={experience}>
                    {experience}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>

    </>
  );
}
