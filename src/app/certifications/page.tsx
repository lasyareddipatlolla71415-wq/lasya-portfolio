
"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  X,
  Award,
} from "lucide-react";

import s from "./certifications.module.css";

const base = "/Certificates/";

const imageUrl = (filename: string) =>
  base + encodeURIComponent(filename);

const credentials = [
  [
    "MongoDB Certified Associate Developer",
    "MongoDB",
    "Database",
    "11 Dec 2025",
    "MongoDB Developer.webp",
  ],
  [
    "MongoDB Certified DBA",
    "MongoDB",
    "Database",
    "7 Apr 2026",
    "Mongodb dba.jpg",
  ],
  [
    "Certified Advanced Automation Professional",
    "Automation Anywhere",
    "Automation",
    "30 Dec 2025 · Expires 30 Dec 2027",
    "Automation ANywhere.webp",
  ],
  [
    "Building Agentic AI Applications with Large Language Models",
    "NVIDIA",
    "Generative AI",
    "22 Feb 2026",
    "Nvidia Agentic ai.webp",
  ],
  [
    "Building LLM Applications With Prompt Engineering",
    "NVIDIA",
    "Generative AI",
    "23 Dec 2025",
    "Nvidia prompt engeenering.webp",
  ],
  [
    "Building RAG Agents with LLMs",
    "NVIDIA",
    "Generative AI",
    "30 Dec 2025",
    "nvidia Rag Agents.webp",
  ],
  [
    "Linguaskill General — B2 · Score 164",
    "Cambridge English",
    "Language",
    "May 2025",
    "cambridge.jpg",
  ],
  [
    "AI Skills Fest 2026 — Digital Badge",
    "Microsoft",
    "Digital Badge",
    "2026",
    "aiSkillfest.jpg",
  ],
];

const achievements: {
  title: string;
  tag: string;
  description: string;
  photos: string[];
  links?: {
    label: string;
    url: string;
  }[];
}[] = [
  {
    title: "Smart Fairness Analyzer",
    tag: "Published Technical Blog",
    description:
      "Published a technical article on Smart Fairness Analyzer, featured by MongoDB, exploring AI fairness, bias detection and responsible AI.",
    photos: ["blog.png"],
    links: [
      {
        label: "Read Article",
        url: "https://lnkd.in/d3ArHKqA",
      },
      {
        label: "MongoDB Feature",
        url: "https://lnkd.in/dvPhbgYC",
      },
    ],
  },
  {
    title: "Being Zero MERN Hackathon",
    tag: "Winner",
    description:
      "Recognized as a winner of the MERN stack bootcamp and hackathon.",
    photos: ["Mern stack.jpg"],
  },
  {
    title: "Smart India Hackathon 2025",
    tag: "Internal selection",
    description:
      "Student Innovation · MedTech / BioTech / HealthTech · SIH25131.",
    photos: ["smart india hackerthon.jpg"],
  },
  {
    title: "TCS CodeVita Season 13",
    tag: "Global rank 11,637",
    description:
      "Earned a global ranking in the competitive programming contest.",
    photos: ["TCS CODVIATA.jpg"],
  },
  {
    title: "Red Hat Student Ambassador",
    tag: "Leadership",
    description:
      "Contributed to a campus workshop on Linux and OpenShift.",
    photos: ["rehat.jpg"],
  },
  {
    title: "IMPACTECH-2026",
    tag: "Volunteering",
    description:
      "Volunteered at the 24-hour Agentic AI hackathon at KLH.",
    photos: ["Impact Tech.jpg"],
  },
  {
    title: "OpenSourceX 2025",
    tag: "Participation",
    description:
      "Participated in the hackathon on 13–14 September 2025.",
    photos: ["open soucex hackerthon.jpg"],
  },
  {
    title: "Automation & Generative AI Hackathon",
    tag: "Participation",
    description:
      "24-hour hackathon at KLH, 18–19 October 2025.",
    photos: [
      "Automation gen ai hackerthon certifiacte.jpg",
    ],
  },
  {
    title: "Bharatiya Antariksh Hackathon 2025",
    tag: "Acknowledgement",
    description:
      "Submitted an idea for AI-driven satellite imagery analysis.",
    photos: ["Bharatiya Hackerthon.webp"],
  },
];

const filters = [
  "All",
  "Database",
  "Generative AI",
  "Automation",
  "Language",
  "Digital Badge",
];

export default function CertificationsPage() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(0);
  const [preview, setPreview] = useState<string | null>(
    null
  );

  const visible = credentials.filter(
    (c) => filter === "All" || c[2] === filter
  );

  const current = visible[selected] || visible[0];

  return (
    <div
      className={s.page}
      onKeyDown={(e) => {
        if (e.key === "Escape") setPreview(null);
      }}
    >
      {/* CERTIFICATIONS SECTION */}

      <section className={s.section}>
        <header className={s.hero}>
          <div>
            <p className={s.eyebrow}>
              CERTIFICATIONS
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={s.eyebrowStar}>
                <path d="M12 2 L13.5 9.5 L21 12 L13.5 14.5 L12 22 L10.5 14.5 L3 12 L10.5 9.5 Z" />
              </svg>
            </p>

            <h1>
              Certifications & <em>Achievements</em>
            </h1>

            <p>
              Recognitions and meaningful experiences
              that reflect my learning, skills and growth.
            </p>
          </div>

          <Award
            size={90}
            strokeWidth={0.8}
            className={s.heroIcon}
          />
        </header>

        <div className={s.heading}>
          <h2>Certifications.</h2>

          <p>
            Credentials that reflect my technical learning.
          </p>
        </div>

        {/* CATEGORY FILTERS */}

        <div className={s.filters}>
          {filters.map((f) => (
            <button
              key={f}
              aria-pressed={filter === f}
              className={filter === f ? s.active : ""}
              onClick={() => {
                setFilter(f);
                setSelected(0);
              }}
            >
              {f} (
              {f === "All"
                ? credentials.length
                : credentials.filter((c) => c[2] === f)
                    .length}
              )
            </button>
          ))}
        </div>

        {/* CERTIFICATE CARDS */}

        <div className={s.layout}>
          <div className={s.cards}>
            {visible.map((c, i) => (
              <button
                key={c[4]}
                className={`${s.card} ${
                  i === selected ? s.chosen : ""
                }`}
                aria-pressed={i === selected}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") {
                    setSelected(i);
                  }
                }}
                onFocus={() => setSelected(i)}
                onClick={() => setSelected(i)}
              >
                <div className={s.brand}>
                  {c[1]}
                </div>

                <h3>{c[0]}</h3>

                <span>{c[2]}</span>

                <small>{c[3]}</small>

                <span className={s.cardLink}>
                  Preview certificate
                  <ArrowRight size={15} />
                </span>
              </button>
            ))}
          </div>

          {/* CERTIFICATE PREVIEW */}

          <aside className={s.preview}>
            <h3>Credential preview</h3>

            <button
              className={s.imageButton}
              onClick={() => setPreview(current[4])}
            >
              <img
                key={current[4]}
                src={imageUrl(current[4])}
                alt={current[0]}
              />
            </button>

            <p>{current[0]}</p>

            <div className={s.controls}>
              <button
                aria-label="Previous credential"
                onClick={() =>
                  setSelected(
                    (selected + visible.length - 1) %
                      visible.length
                  )
                }
              >
                <ArrowLeft size={19} />
              </button>

              <span>
                {selected + 1} / {visible.length}
              </span>

              <button
                aria-label="Next credential"
                onClick={() =>
                  setSelected(
                    (selected + 1) % visible.length
                  )
                }
              >
                <ArrowRight size={19} />
              </button>

              <button
                className={s.primary}
                onClick={() => setPreview(current[4])}
              >
                View full image
                <ArrowUpRight size={16} />
              </button>
            </div>
          </aside>
        </div>
      </section>

      {/* ACHIEVEMENTS SECTION */}

      <section
        id="achievements"
        className={s.section}
      >
        <p className={s.eyebrow}>
          BEYOND THE CLASSROOM
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={s.eyebrowStar}>
            <path d="M12 2 L13.5 9.5 L21 12 L13.5 14.5 L12 22 L10.5 14.5 L3 12 L10.5 9.5 Z" />
          </svg>
        </p>

        <div className={s.heading}>
          <h2>
            Achievements & <em>Leadership.</em>
          </h2>

          <p>
            Competitions, community and meaningful
            experiences.
          </p>
        </div>

        <div className={s.achievementGrid}>
          {achievements.map((a, i) => (
            <article
              className={s.achievement}
              key={a.title}
            >
              {a.photos.length > 0 ? (
                <button
                  className={s.eventImage}
                  onClick={() =>
                    setPreview(a.photos[0])
                  }
                >
                  <img
                    src={imageUrl(a.photos[0])}
                    alt={a.title}
                  />
                </button>
              ) : (
                <div className={s.textArt}>
                  <span>
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <span>{a.tag}</span>
                </div>
              )}

              <div className={s.eventBody}>
                <span className={s.tag}>
                  {a.tag}
                </span>

                <h3>{a.title}</h3>

                <p>{a.description}</p>

                {a.photos.map((p, j) => (
                  <button
                    className={s.link}
                    key={p}
                    onClick={() => setPreview(p)}
                  >
                    View{" "}
                    {a.photos.length > 1
                      ? `image ${j + 1}`
                      : "image"}

                    <ArrowUpRight size={14} />
                  </button>
                ))}

                {a.links?.map((l) => (
                  <a
                    className={s.link}
                    key={l.url}
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {l.label}
                    <ArrowUpRight size={14} />
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FULL IMAGE PREVIEW */}

      {preview && (
        <div
          className={s.overlay}
          role="dialog"
          aria-modal="true"
          aria-label="Full image preview"
          onClick={() => setPreview(null)}
        >
          <button
            autoFocus
            className={s.close}
            aria-label="Close preview"
            onClick={() => setPreview(null)}
          >
            <X />
          </button>

          <img
            onClick={(e) => e.stopPropagation()}
            key={preview}
            src={imageUrl(preview)}
            alt="Full credential or event image"
          />
        </div>
      )}
    </div>
  );
}

