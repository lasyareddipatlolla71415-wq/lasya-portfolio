
"use client";

import { motion, useReducedMotion } from "motion/react";

import {
  BookOpen,
  ArrowUpRight,
  ShieldCheck,
  Network,
  Headphones,
  Eye,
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
    author:
      "Patlolla Lasya Reddi · Co-authored Conference Paper",
    description:
      "A survey exploring bias detection, fairness evaluation and mitigation techniques in artificial intelligence, with an emphasis on developing more responsible and equitable AI systems.",
    note: "Publication pending.",
    icon: BookOpen,
    links: [],
  },
  {
    title: "Building Smart Fairness Analyzer",
    subtitle: "Exploring Fairness in AI Systems",
    category: "Technical Article",
    status: "Published Article · MongoDB Feature",
    author:
      "Patlolla Lasya Reddi · Technical Writing",
    description:
      "A technical article exploring fairness analysis in artificial intelligence and the importance of identifying potential bias in machine learning systems.",
    note: "Featured by MongoDB.",
    icon: FileText,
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
  const reduceMotion = useReducedMotion();

  return (
    <section className={s.page}>
      {/* RESEARCH HEADER */}

      <motion.header
        className={s.hero}
        initial={
          reduceMotion
            ? false
            : { opacity: 0, y: 20 }
        }
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: reduceMotion ? 0 : 0.65 }}
      >
        <div className={s.intro}>
          <p className={s.eyebrow}>
            RESEARCH & PUBLICATIONS
            <span />
          </p>

          <h1>
            Research &amp; <em>Publications</em>
          </h1>

          <p className={s.introDescription}>
            Exploring, analysing and building intelligent
            solutions through research.
          </p>
        </div>

        <div className={s.heroImage}>
          <img
            src="/research-books.webp"
            alt="Research and publications books"
          />
        </div>
      </motion.header>

      {/* PUBLICATIONS */}

      <div className={s.publications}>
        {papers.map((paper, index) => {
          const Icon = paper.icon;

          return (
            <motion.article
              key={paper.title}
              className={s.panel}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 25 }
              }
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.15,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.6,
                delay: reduceMotion ? 0 : index * 0.15,
              }}
            >
              <div className={s.panelTop}>
                <span className={s.pill}>
                  <Icon
                    size={17}
                    strokeWidth={1.7}
                  />

                  {paper.category}
                </span>

                <span className={s.number}>
                  0{index + 1}
                </span>
              </div>

              <div className={s.copy}>
                <h2>{paper.title}</h2>

                <h3>{paper.subtitle}</h3>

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
              </div>

              {paper.links.length > 0 && (
                <div className={s.links}>
                  {paper.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label}

                      <ArrowUpRight size={16} />
                    </a>
                  ))}
                </div>
              )}
            </motion.article>
          );
        })}
      </div>

      {/* RESEARCH INTERESTS */}

      <motion.footer
        className={s.interests}
        initial={
          reduceMotion
            ? false
            : { opacity: 0, y: 18 }
        }
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: reduceMotion ? 0 : 0.6 }}
      >
        <h2>
          Research <em>Interests</em>
        </h2>

        <div className={s.interestGrid}>
          {interests.map((interest) => {
            const Icon = interest.icon;

            return (
              <div
                className={s.interest}
                key={interest.title}
              >
                <Icon
                  size={30}
                  strokeWidth={1.5}
                />

                <span>{interest.title}</span>
              </div>
            );
          })}
        </div>
      </motion.footer>
    </section>
  );
}
