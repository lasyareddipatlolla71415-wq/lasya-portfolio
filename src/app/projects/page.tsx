"use client";
import {useState} from "react";
import {ArrowRight, ArrowUpRight, Code2, Database, Grid2X2, Monitor, Shield, X, Layers} from "lucide-react";
import s from "./projects.module.css";

const projects = [
  {
    "name": "DoIt AI",
    "description": "Live visual guidance for everyday tasks using camera context and step-by-step instructions. In development.",
    "tech": ["Python", "FastAPI", "Gemini", "OpenCV"],
    "github": "https://github.com/lasyareddipatlolla71415-wq/DOTAI",
    "category": "AI & ML",
    "preview": "commitsense"
  },
  {
    "name": "ResolveAI",
    "description": "AI-powered IT support that retrieves relevant knowledge and guides users through troubleshooting.",
    "tech": ["Python", "FastAPI", "LangChain", "RAG"],
    "github": "https://github.com/lasyareddipatlolla71415-wq/ResolveAI",
    "category": "AI & ML",
    "preview": "doit"
  },
  {
    "name": "CommitSense",
    "description": "AI-assisted analysis of GitHub workflow failures to help developers understand and resolve build issues.",
    "tech": ["Next.js", "MongoDB", "Ollama", "GitHub Actions"],
    "github": "https://github.com/lasyareddipatlolla71415-wq/CommitSense",
    "category": "Tools & Utilities",
    "preview": "assistly"
  },
  {
    "name": "Real-Time Sudoku Solver",
    "description": "Python-based Sudoku solving project combining puzzle processing and digit recognition.",
    "tech": ["Python", "Computer Vision", "Digit Recognition"],
    "github": "https://github.com/lasyareddipatlolla71415-wq/sudoko",
    "category": "Other Projects",
    "preview": "sudoku"
  },
  {
    "name": "Smart Fairness Analyzer",
    "description": "Responsible AI project exploring bias detection and fairness analysis.",
    "tech": ["Python", "Responsible AI", "Fairness Analysis"],
    "github": "https://github.com/lasyareddipatlolla71415-wq/sMart-Fairness-Analyzer",
    "category": "Data Science",
    "preview": "featured"
  },
];

const filters = [
  "All Projects",
  "AI & ML",
  "Data Science",
  "Tools & Utilities",
  "Other Projects",
];

const filterIcons = [Grid2X2, Code2, Database, Shield, Layers];

type Project = (typeof projects)[number];

function Preview({ p, large = false }: { p: Project; large?: boolean }) {
  return (
    <img
      className={`${s.preview} ${large ? s.large : ""}`}
      src={`/project-previews/${p.preview}.webp`}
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
          MY WORK
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={s.eyebrowStar}>
            <path d="M12 2 L13.5 9.5 L21 12 L13.5 14.5 L12 22 L10.5 14.5 L3 12 L10.5 9.5 Z" />
          </svg>
        </div>

        <h1>
          Projects &amp; <em>Case Studies.</em>
        </h1>

        <p>
          A collection of projects across artificial intelligence,
          software development and real-world problem solving.
        </p>

        <small>Project artwork represents conceptual illustrations.</small>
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
                {p.name === "DoIt AI" ? "In development" : "Project"}
              </span>
            </div>

            <div className={s.cardBody}>
              <div className={s.cardMeta}>
                <span className={s.categoryBadge}>{p.category}</span>
              </div>
              <h3>{p.name}</h3>
              <p>{p.description}</p>

              <div className={s.tags}>
                {p.tech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>

              <button className={s.details} onClick={() => setDetail(p)}>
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
          onKeyDown={(e) => { if (e.key === "Escape") setDetail(null); }}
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
              <span className={s.pendingBtn}>Repository coming soon</span>
            )}
          </section>
        </div>
      )}
    </section>
  );
}
