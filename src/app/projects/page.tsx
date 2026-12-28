"use client";
import {useState} from "react";
import {ArrowRight, ArrowUpRight, Code2, Database, Grid2X2, Monitor, Shield, Trophy, Star, X, Layers} from "lucide-react";
import s from "./projects.module.css";
const projects = [
  {
    "name": "DoIt AI",
    "description": "Live visual guidance for everyday tasks using camera context and step-by-step instructions. In development.",
    "short": "Visual AI guidance \u2014 in development.",
    "tech": [
      "Python",
      "FastAPI",
      "Gemini",
      "OpenCV"
    ],
    "title": "What would you like to do?",
    "subtitle": "Visual AI guidance \u2014 in development.",
    "prompt": "Explore the project",
    "features": [
      "Visual context",
      "Task guidance",
      "Verification"
    ],
    "github": "https://github.com/lasyareddipatlolla71415-wq/DOTAI",
    "category": "AI & ML"
  },
  {
    "name": "ResolveAI",
    "description": "AI-powered IT support that retrieves relevant knowledge and guides users through troubleshooting.",
    "short": "Intelligent IT troubleshooting.",
    "tech": [
      "Python",
      "FastAPI",
      "LangChain",
      "RAG"
    ],
    "title": "Troubleshooting workspace",
    "subtitle": "Intelligent IT troubleshooting.",
    "prompt": "Explore the project",
    "features": [
      "Knowledge retrieval",
      "Guided support",
      "Ticketing"
    ],
    "github": "https://github.com/lasyareddipatlolla71415-wq/ResolveAI",
    "category": "AI & ML"
  },
  {
    "name": "CommitSense",
    "description": "AI-assisted analysis of GitHub workflow failures to help developers understand and resolve build issues.",
    "short": "AI-assisted workflow analysis.",
    "tech": [
      "Next.js",
      "MongoDB",
      "Ollama",
      "GitHub Actions"
    ],
    "title": "Workflow analysis",
    "subtitle": "AI-assisted workflow analysis.",
    "prompt": "Explore the project",
    "features": [
      "Build logs",
      "Failure analysis",
      "Insights"
    ],
    "github": "https://github.com/lasyareddipatlolla71415-wq/CommitSense",
    "category": "Tools & Utilities"
  },
  {
    "name": "EVENTORA",
    "description": "Event management application focused on structured data, event organization and database integration.",
    "short": "Database-driven event management.",
    "tech": [
      "SQL",
      "DBMS",
      "Web Development"
    ],
    "title": "Event workspace",
    "subtitle": "Database-driven event management.",
    "prompt": "Explore the project",
    "features": [
      "Events",
      "Bookings",
      "Management"
    ],
    "github": "https://github.com/sudhikshavalluru/Eventora",
    "category": "Web Development"
  },
  {
    "name": "MediCycle AI",
    "description": "Medicine redistribution project focused on connecting available medicines with potential recipients.",
    "short": "Medicine redistribution platform.",
    "tech": [
      "React",
      "TypeScript",
      "FastAPI",
      "Groq"
    ],
    "title": "Medicine workspace",
    "subtitle": "Medicine redistribution platform.",
    "prompt": "Explore the project",
    "features": [
      "Inventory",
      "Redistribution",
      "Coordination"
    ],
    "github": "",
    "category": "AI & ML"
  },
  {
    "name": "ASSISTLY",
    "description": "Responsive web application developed through frontend coursework, focusing on component-based interfaces and API integration.",
    "short": "Responsive frontend application.",
    "tech": [
      "React",
      "JavaScript",
      "CSS",
      "REST APIs"
    ],
    "title": "Assistly workspace",
    "subtitle": "Responsive frontend application.",
    "prompt": "Explore the project",
    "features": [
      "Responsive UI",
      "Components",
      "API integration"
    ],
    "github": "",
    "category": "Web Development"
  },
  {
    "name": "Real-Time Sudoku Solver",
    "description": "Python-based Sudoku solving project combining puzzle processing and digit recognition.",
    "short": "Computer vision and puzzle solving.",
    "tech": [
      "Python",
      "Computer Vision",
      "Digit Recognition"
    ],
    "title": "Sudoku solver",
    "subtitle": "Computer vision and puzzle solving.",
    "prompt": "Explore the project",
    "features": [
      "Puzzle input",
      "Digit recognition",
      "Solution"
    ],
    "github": "https://github.com/lasyareddipatlolla71415-wq/sudoko",
    "category": "Other Projects"
  },
  {
    "name": "Smart Fairness Analyzer",
    "description": "Responsible AI project exploring bias detection and fairness analysis.",
    "short": "AI fairness and bias analysis.",
    "tech": [
      "Python",
      "Responsible AI",
      "Fairness Analysis"
    ],
    "title": "Fairness workspace",
    "subtitle": "AI fairness and bias analysis.",
    "prompt": "Explore the project",
    "features": [
      "Bias analysis",
      "Fairness",
      "Insights"
    ],
    "github": "https://github.com/lasyareddipatlolla71415-wq/sMart-Fairness-Analyzer",
    "category": "Data Science"
  }
];
const filters = [
  "All Projects",
  "AI & ML",
  "Web Development",
  "Data Science",
  "Tools & Utilities",
  "Other Projects",
];

const filterIcons = [
  Grid2X2,
  Code2,
  Monitor,
  Database,
  Shield,
  Layers,
];

type Project = (typeof projects)[number];

const previewNames = [
  "doit",
  "resolve",
  "commitsense",
  "eventora",
  "medicycle",
  "assistly",
  "sudoku",
  "fairness",
];

function Preview({
  p,
  large = false,
}: {
  p: Project;
  large?: boolean;
}) {
  const name = previewNames[projects.indexOf(p)];

  return (
    <img
      className={`${s.preview} ${large ? s.large : ""}`}
      src={`/project-previews/${name}.webp`}
      alt={`${p.name} conceptual illustration`}
    />
  );
}

export default function ProjectsPage() {
  const [filter, setFilter] = useState("All Projects");
  const [detail, setDetail] = useState<Project | null>(null);

  const visible = projects.filter(
    (p) => filter === "All Projects" || p.category === filter
  );

  return (
    <section className={s.page}>
      <header id="project-gallery" className={s.galleryHeader}>
        <div className={s.eyebrow}>
          MY WORK <span />
        </div>

        <h1>
          Projects &amp; <em>Case Studies.</em>
        </h1>

        <p>
          A collection of projects across artificial intelligence,
          software development and real-world problem solving.
        </p>

        <small>
          Project artwork represents conceptual illustrations.
        </small>
      </header>

      <div className={s.filters} aria-label="Project categories">
        {filters.map((f, i) => {
          const Icon = filterIcons[i];

          return (
            <button
              key={f}
              aria-pressed={filter === f}
              className={filter === f ? s.active : ""}
              onClick={() => setFilter(f)}
            >
              <Icon size={18} />
              {f}
            </button>
          );
        })}
      </div>

      <div className={s.gallery}>
        {visible.map((p) => (
          <article className={s.card} key={p.name}>
            <div className={s.thumb}>
              <Preview p={p} />

              <span className={s.status}>
                {p.name === "DoIt AI"
                  ? "In development"
                  : "Project"}
              </span>
            </div>

            <div className={s.cardBody}>
              <h3>{p.name}</h3>

              <p>{p.description}</p>

              <div className={s.tags}>
                {p.tech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>

              <button
                className={s.details}
                onClick={() => setDetail(p)}
              >
                View Details <ArrowRight size={16} />
              </button>
            </div>
          </article>
        ))}
      </div>

      {detail && (
        <div
          className={s.overlay}
          onClick={() => setDetail(null)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setDetail(null);
          }}
        >
          <section
            className={s.modal}
            role="dialog"
            aria-modal="true"
            aria-label={detail.name}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              autoFocus
              className={s.close}
              aria-label="Close details"
              onClick={() => setDetail(null)}
            >
              <X />
            </button>

            <h2>{detail.name}</h2>

            <Preview p={detail} large />

            <small>Conceptual illustration</small>

            <p>{detail.description}</p>

            <div className={s.tags}>
              {detail.tech.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>

            {detail.github ? (
              <a
                className={s.primary}
                href={detail.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub Repository
                <ArrowUpRight size={18} />
              </a>
            ) : (
              <p>Repository link pending.</p>
            )}
          </section>
        </div>
      )}
    </section>
  );
}