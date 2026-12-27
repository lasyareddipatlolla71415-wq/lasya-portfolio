
"use client";

import { useState } from "react";
import {
  BookOpen,
  ArrowUpRight,
  Database,
  MessageCircle,
  ShieldCheck,
  BrainCircuit,
  Network,
  Search,
  Headphones,
  Eye,
  ChevronLeft,
  ChevronRight,
  Scale,
  BarChart3,
  FileText,
} from "lucide-react";

import s from "./research.module.css";

const papers = [
  {
    title: "Ensuring Fairness in Artificial Intelligence",
    subtitle:
      "A Survey on Bias Detection and Mitigation Techniques",
    category: "Conference Paper",
    status: "Accepted for Presentation",
    author: "Patlolla Lasya Reddi · Co-authored Conference Paper",
    description:
      "A survey exploring bias detection, fairness evaluation and mitigation techniques in artificial intelligence, with an emphasis on developing more responsible and equitable AI systems.",
    note: "Accepted for presentation. Publication pending.",
    nodes: [
      "Bias Detection",
      "Fairness Evaluation",
      "Mitigation Techniques",
      "Responsible AI",
    ],
    icons: [Search, Scale, BarChart3, ShieldCheck],
    core: Scale,
    links: [],
  },
  {
    title: "Building Smart Fairness Analyzer",
    subtitle: "Exploring Fairness in AI Systems",
    category: "Technical Article",
    status: "Published Article · MongoDB Feature",
    author: "Patlolla Lasya Reddi · Technical Writing",
    description:
      "A technical article exploring fairness analysis in artificial intelligence and the importance of identifying potential bias in machine learning systems.",
    note: "Featured by MongoDB.",
    nodes: [
      "Fairness Analysis",
      "Bias Identification",
      "Model Evaluation",
      "Responsible AI",
    ],
    icons: [Scale, Search, BarChart3, ShieldCheck],
    core: FileText,
    links: [
      {
        label: "Read Full Article",
        url: "https://lnkd.in/d3ArHKqA",
      },
      {
        label: "MongoDB Feature",
        url: "https://lnkd.in/dvPhbgYC",
      },
      {
        label: "Source Code",
        url: "https://github.com/lasyareddipatlolla71415-wq/sMart-Fairness-Analyzer",
      },
    ],
  },
];

const interests = [
  {
    icon: Headphones,
    title: "AI in Customer Support",
  },
  {
    icon: Eye,
    title: "Computer Vision",
  },
  {
    icon: ShieldCheck,
    title: "Responsible AI",
  },
  {
    icon: Network,
    title: "Generative AI & RAG",
  },
];

export default function Research() {
  const [index, setIndex] = useState(0);

  const paper = papers[index];
  const CoreIcon = paper.core;

  function previousPaper() {
    setIndex(
      (current) =>
        (current - 1 + papers.length) % papers.length
    );
  }

  function nextPaper() {
    setIndex(
      (current) => (current + 1) % papers.length
    );
  }

  return (
    <section className={s.page}>
      <header className={s.hero}>
        <div>
          <p className={s.eyebrow}>
            RESEARCH & PUBLICATIONS
          </p>

          <h1>
            Research & <em>Publications</em>
          </h1>

          <p>
            Exploring, analysing and building intelligent
            solutions through research.
          </p>
        </div>

        <img
          src="/research-books.webp"
          alt="Research and publications books"
        />
      </header>

      <article className={s.panel} key={paper.title}>
        <div className={s.copy}>
          <span className={s.pill}>
            <BookOpen size={19} />
            {paper.category}
          </span>

          <h2>
            <em>{paper.title}:</em> {paper.subtitle}
          </h2>

          <p className={s.status}>
            {paper.status}
          </p>

          <p className={s.author}>
            {paper.author}
          </p>

          <p className={s.description}>
            {paper.description}
          </p>

          <p className={s.note}>
            {paper.note}
          </p>

          {paper.links.length > 0 && (
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
                marginTop: "20px",
              }}
            >
              {paper.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "10px",
                    padding: "12px 20px",
                    border: "1px solid var(--primary)",
                    borderRadius: "30px",
                    color: "var(--primary)",
                    fontSize: "14px",
                    fontWeight: 600,
                  }}
                >
                  {link.label}
                  <ArrowUpRight size={17} />
                </a>
              ))}
            </div>
          )}
        </div>

        <div className={s.diagram}>
          <div className={s.core}>
            <CoreIcon
              size={62}
              strokeWidth={1.2}
            />
          </div>

          {paper.nodes.map((node, i) => {
            const Icon = paper.icons[i];

            return (
              <div key={node} className={s.node}>
                <Icon size={26} />
                {node}
              </div>
            );
          })}
        </div>
      </article>

      <nav
        className={s.nav}
        aria-label="Research selection"
      >
        <button
          onClick={previousPaper}
          aria-label="Previous research"
        >
          <ChevronLeft />
        </button>

        {papers.map((item, i) => (
          <button
            key={item.title}
            className={
              i === index ? s.active : ""
            }
            aria-label={item.title}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          />
        ))}

        <button
          onClick={nextPaper}
          aria-label="Next research"
        >
          <ChevronRight />
        </button>
      </nav>

      <footer className={s.interests}>
        <h2>
          Research <em>Interests</em>
        </h2>

        {interests.map((interest) => {
          const Icon = interest.icon;

          return (
            <div key={interest.title}>
              <Icon size={32} strokeWidth={1.5} />
              <span>{interest.title}</span>
            </div>
          );
        })}
      </footer>
    </section>
  );
}
