
"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import styles from "./about.module.css";



const focusAreas = [
  {
    title: "Generative AI",
    description: "LLMs · RAG · AI Agents · Prompt Engineering",
  },
  {
    title: "Software Development",
    description: "Frontend · Backend · Full Stack Development",
  },
  {
    title: "Systems & Databases",
    description: "Database Design · APIs · System Architecture",
  },
  {
    title: "Research & Innovation",
    description: "Responsible AI · Research · Real-world Solutions",
  },
];

function FocusSymbol({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={styles.focusSymbol}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      aria-hidden="true"
    >
      {index === 0 && (
        <>
          {Array.from({ length: 12 }, (_, i) => (
            <ellipse
              key={i}
              cx="50"
              cy="50"
              rx="34"
              ry="12"
              transform={`rotate(${i * 15} 50 50)`}
              opacity="0.7"
            />
          ))}
          <circle cx="50" cy="50" r="3" fill="currentColor" />
        </>
      )}

      {index === 1 &&
        Array.from({ length: 4 }, (_, i) => (
          <rect
            key={i}
            x={23 + i * 5}
            y={23 + i * 5}
            width={54 - i * 10}
            height={54 - i * 10}
            rx="3"
            transform={`rotate(${15 + i * 13} 50 50)`}
          />
        ))}

      {index === 2 && (
        <>
          {Array.from({ length: 3 }, (_, i) => (
            <path
              key={i}
              d={`M50 ${15 + i * 19}
                  L83 ${32 + i * 19}
                  L50 ${49 + i * 19}
                  L17 ${32 + i * 19} Z`}
            />
          ))}
          <path
            d="M17 32 V70 M83 32 V70 M50 49 V87"
            strokeDasharray="2 4"
          />
        </>
      )}

      {index === 3 && (
        <>
          {Array.from({ length: 4 }, (_, i) => (
            <ellipse
              key={i}
              cx="50"
              cy="50"
              rx="37"
              ry="16"
              transform={`rotate(${i * 45} 50 50)`}
            />
          ))}
          <path
            d="M50 36 Q52 48 64 50
               Q52 52 50 64
               Q48 52 36 50
               Q48 48 50 36Z"
            fill="currentColor"
          />
        </>
      )}
    </svg>
  );
}

function BackgroundWaves() {
  return (
    <div className={styles.backgroundWaves} aria-hidden="true">
      <svg
        className={styles.waveTop}
        viewBox="0 0 650 350"
        fill="none"
      >
        {Array.from({ length: 28 }, (_, i) => (
          <path
            key={i}
            d={`M-30 ${180 + i * 4}
                C150 ${-100 + i * 8},
                390 ${60 + i * 3},
                680 ${220 - i * 3}`}
          />
        ))}
      </svg>

      <svg
        className={styles.waveBottomLeft}
        viewBox="0 0 500 250"
        fill="none"
      >
        {Array.from({ length: 24 }, (_, i) => (
          <path
            key={i}
            d={`M-30 ${60 + i * 5}
                C100 ${240 - i * 3},
                250 ${40 + i * 5},
                530 ${230 + i * 2}`}
          />
        ))}
      </svg>

      <svg
        className={styles.waveBottomRight}
        viewBox="0 0 550 250"
        fill="none"
      >
        {Array.from({ length: 25 }, (_, i) => (
          <path
            key={i}
            d={`M-20 ${250 - i * 3}
                C180 ${-20 + i * 4},
                350 ${150 + i * 3},
                580 ${30 + i * 5}`}
          />
        ))}
      </svg>
    </div>
  );
}
function AboutIntro() {

  const reducedMotion = useReducedMotion();
  const [activeFocus, setActiveFocus] = useState(-1);
  const [orbit, setOrbit] = useState({ x: 0, y: 0 });

  return (
    <section className={styles.aboutPage}>
      <BackgroundWaves />

      <div className={styles.aboutLayout}>

        {/* LEFT — ORIGINAL PORTRAIT */}

        <motion.div
          className={styles.portraitSection}
          initial={
            reducedMotion ? false : { opacity: 0, x: -18 }
          }
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          onPointerMove={(event) => {
            if (reducedMotion) return;

            const rect =
              event.currentTarget.getBoundingClientRect();

            setOrbit({
              x: ((event.clientX - rect.left) / rect.width - 0.5) * 16,
              y: ((event.clientY - rect.top) / rect.height - 0.5) * 12,
            });
          }}
          onPointerLeave={() => setOrbit({ x: 0, y: 0 })}
        >
          <div className={styles.portraitComposition}>

            <div className={styles.burgundyArch} />

            <div className={styles.orbitBack}>
              <svg viewBox="0 0 600 650">
                <ellipse
                  cx="300"
                  cy="420"
                  rx="280"
                  ry="67"
                  transform="rotate(-17 300 420)"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                />
              </svg>
            </div>

            <div className={styles.portraitOutline}>
              <div className={styles.portraitFrame}>
                <Image
                  src="/about-portrait.jpg"
                  alt="Portrait of Patlolla Lasya Reddi"
                  fill
                  priority
                  sizes="(max-width: 767px) 80vw, 35vw"
                  className={styles.portraitImage}
                />
              </div>
            </div>

            <motion.div
              className={styles.orbitFront}
              animate={{ x: orbit.x, y: orbit.y }}
              transition={{
                type: "spring",
                stiffness: 65,
                damping: 20,
              }}
            >
              <svg viewBox="0 0 600 650">
                <path
                  d="M32 501
                     C40 537, 167 523, 319 478
                     C470 433, 591 362, 568 339"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>

            <div className={styles.orbitAccent}>
              <span />
            </div>

          </div>
        </motion.div>

        {/* RIGHT — ABOUT CONTENT */}

        <motion.div
          className={styles.aboutContent}
          initial={
            reducedMotion ? false : { opacity: 0, y: 18 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.85,
            delay: reducedMotion ? 0 : 0.15,
            ease: "easeOut",
          }}
        >
          <div className={styles.eyebrow}>
            <span>About Me</span>
          </div>

          <h1 className={styles.heading}>
            Hi, I&apos;m <em>Lasya</em>
          </h1>

          <h2 className={styles.profession}>
            Computer Science Undergraduate
            <br />
            AI &amp; Software Development
          </h2>

          <div className={styles.introduction}>
            <p>I&apos;m Patlolla Lasya Reddi, a third-year Computer Science undergraduate at KL University, specializing in Generative AI. My journey in technology began with programming fundamentals and gradually evolved into full-stack development, artificial intelligence, and open-source contributions.</p>
            <p>I enjoy building intelligent and practical software solutions that address real-world challenges. My experience includes leading a seven-member frontend development team at Pavdhan Technologies, developing AI-powered applications, participating in hackathons, and contributing to open-source projects, including freeCodeCamp. Co-authoring a conference paper accepted for presentation has also strengthened my interest in research and responsible AI.</p>
            <p>I am particularly interested in exploring how software engineering, artificial intelligence, and research can work together to create meaningful solutions. I approach every project as an opportunity to learn, experiment, and grow as a developer.</p>
          </div>

          {/* FOCUS AREAS */}

          <div className={styles.focusSection}>
            <div className={styles.focusHeading}>
              <h3>What Drives Me</h3>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={styles.focusStar}>
                <path d="M12 2 L13.5 9.5 L21 12 L13.5 14.5 L12 22 L10.5 14.5 L3 12 L10.5 9.5 Z" />
              </svg>
            </div>

            <div className={styles.focusGrid}>
              {focusAreas.map((area, index) => (
                <button
                  key={area.title}
                  type="button"
                  className={`${styles.focusItem} ${
                    activeFocus === index
                      ? styles.focusActive
                      : ""
                  }`}
                  onPointerEnter={(event) => { if (event.pointerType === "mouse") setActiveFocus(index); }}
                  onPointerLeave={(event) => { if (event.pointerType === "mouse") setActiveFocus(-1); }}
                  onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) setActiveFocus(index); }}
                  onBlur={() => setActiveFocus(-1)}
                  onClick={() => {
                    setActiveFocus(
                      activeFocus === index ? -1 : index
                    );
                  }}
                  aria-label={`${area.title}: ${area.description}`}
                >
                  <FocusSymbol index={index} />
                  <span>{area.title}</span>
                </button>
              ))}
            </div>

            <div
              className={styles.focusDescription}
              aria-live="polite"
            >
              {activeFocus >= 0
                ? focusAreas[activeFocus].description
                : "\u00A0"}
            </div>
          </div>

          {/* PERSONAL QUOTE */}

          <motion.blockquote
            className={styles.quote}
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 0.8,
              delay: reducedMotion ? 0 : 0.5,
            }}
          >
            <span className={styles.quoteStart}>“</span>

            <p>
              To build intelligent, scalable solutions that connect research, technology and real-world needs.
            </p>

            <span className={styles.quoteEnd}>”</span>
          </motion.blockquote>

        </motion.div>
      </div>
    </section>
  );
}


export default function AboutPage() {
  return <AboutIntro />;
}
