"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./WhatDrivesMe.module.css";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import { X, ArrowUpRight } from "lucide-react";

const interests = [
  {
    title: "Generative AI",
    description:
      "Building intelligent applications that understand, reason and respond.",
    skills: [
      "LLMs",
      "RAG",
      "LangChain",
      "FAISS",
      "AI Agents",
      "Prompt Engineering",
    ],
    projects: ["ResolveAI", "DoIt AI"],
  },
  {
    title: "Software Development",
    description:
      "Transforming ideas into responsive and functional software applications.",
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "FastAPI",
      "Spring Boot",
      "REST APIs",
    ],
    projects: ["ASSISTLY", "EVENTORA"],
  },
  {
    title: "Systems & Databases",
    description:
      "Building reliable data-driven systems and backend architectures.",
    skills: [
      "MongoDB",
      "MySQL",
      "Supabase",
      "Database Design",
      "Vector Search",
    ],
    projects: ["CommitSense", "EVENTORA"],
  },
  {
    title: "Research & Innovation",
    description:
      "Exploring responsible AI and emerging technologies through research.",
    skills: [
      "AI Fairness",
      "Bias Detection",
      "Responsible AI",
      "Research",
    ],
    projects: [
      "AI Fairness Conference Paper — Accepted for presentation",
    ],
  },
];

function InterestSymbol({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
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
              opacity="0.75"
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

/* ANIMATED 3D MATHEMATICAL RIBBON */

function Ribbon() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let frame = 0;
    let width = 0;
    let height = 0;
    let visible = true;
    let color = "#800020";

    const rotation = { x: 0, y: 0 };

    function resize() {
      if (!canvas || !ctx) return;

      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function updateColor() {
      color =
        getComputedStyle(document.documentElement)
          .getPropertyValue("--primary")
          .trim() || "#800020";
    }

    function draw(time: number) {
      if (!ctx) return;

      ctx.clearRect(0, 0, width, height);

      const t = reducedMotion ? 0 : time * 0.00035;

      rotation.x += (pointer.current.y - rotation.x) * 0.045;
      rotation.y += (pointer.current.x - rotation.y) * 0.045;

      const scale = Math.min(width / 5.4, height / 3.4);

      function point(u: number, v: number) {
        const twist = 1.5 * u + t;
        const radius = 1.75 + 0.16 * Math.cos(3 * u + t);

        let x = (radius + v * Math.cos(twist)) * Math.cos(u);
        let y = (radius + v * Math.cos(twist)) * Math.sin(u);
        let z = v * Math.sin(twist) + 0.18 * Math.sin(2 * u);

        const ax = 0.78 + rotation.x * 0.2;
        const ay = 0.12 + rotation.y * 0.25;

        const y1 = y * Math.cos(ax) - z * Math.sin(ax);
        const z1 = y * Math.sin(ax) + z * Math.cos(ax);

        y = y1;
        z = z1;

        const x1 = x * Math.cos(ay) + z * Math.sin(ay);
        const z2 = -x * Math.sin(ay) + z * Math.cos(ay);

        x = x1;
        z = z2;

        const tilt = -0.17;

        const px = x * Math.cos(tilt) - y * Math.sin(tilt);
        const py = x * Math.sin(tilt) + y * Math.cos(tilt);

        const perspective = 6 / (6 - z);

        return {
          x: width / 2 + px * scale * perspective,
          y: height / 2 + py * scale * perspective,
          z,
        };
      }

      ctx.strokeStyle = color;
      ctx.lineWidth = 0.8;

      /* LONGITUDINAL THREADS */

      for (let i = 0; i <= 30; i++) {
        const v = -0.72 + (i / 30) * 1.44;

        ctx.beginPath();
        ctx.globalAlpha = 0.26 + 0.3 * (i / 30);

        for (let j = 0; j <= 360; j++) {
          const u = (j / 360) * Math.PI * 2;
          const p = point(u, v);

          if (j === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }

        ctx.stroke();
      }

      /* CROSS THREADS */

      for (let i = 0; i < 100; i++) {
        const u = (i / 100) * Math.PI * 2;

        ctx.beginPath();
        ctx.globalAlpha = 0.24;

        for (let j = 0; j <= 24; j++) {
          const v = -0.72 + (j / 24) * 1.44;
          const p = point(u, v);

          if (j === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }

        ctx.stroke();
      }

      ctx.globalAlpha = 1;
    }

    function animate(time: number) {
      if (visible) draw(time);

      frame = requestAnimationFrame(animate);
    }

    const observer = new ResizeObserver(() => {
      resize();
      if (reducedMotion) draw(0);
    });

    observer.observe(canvas);

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      }
    );

    visibilityObserver.observe(canvas);

    const themeObserver = new MutationObserver(() => {
      updateColor();
      if (reducedMotion) draw(0);
    });

    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    resize();
    updateColor();

    if (reducedMotion) {
      draw(0);
    } else {
      frame = requestAnimationFrame(animate);
    }

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      visibilityObserver.disconnect();
      themeObserver.disconnect();
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className={styles.ribbonCanvas}
      aria-hidden="true"
      onPointerMove={(event) => {
        if (reducedMotion) return;

        const rect = event.currentTarget.getBoundingClientRect();

        pointer.current = {
          x: ((event.clientX - rect.left) / rect.width - 0.5) * 2,
          y: ((event.clientY - rect.top) / rect.height - 0.5) * 2,
        };
      }}
      onPointerLeave={() => {
        pointer.current = { x: 0, y: 0 };
      }}
    />
  );
}

/* DECORATIVE BACKGROUND WAVES */

function CornerWaves() {
  return (
    <div className={styles.cornerWaves} aria-hidden="true">
      <svg
        className={styles.topRightWave}
        viewBox="0 0 500 300"
        fill="none"
      >
        {Array.from({ length: 30 }, (_, i) => (
          <path
            key={i}
            d={`M-20 ${20 + i * 2}
                C140 ${210 - i * 4},
                230 ${260 + i * 2},
                530 ${-30 + i * 8}`}
          />
        ))}
      </svg>

      <svg
        className={styles.bottomLeftWave}
        viewBox="0 0 650 350"
        fill="none"
      >
        {Array.from({ length: 36 }, (_, i) => (
          <path
            key={i}
            d={`M-40 ${100 + i * 4}
                C180 ${-90 + i * 6},
                300 ${180 - i * 3},
                690 ${340 + i * 2}`}
          />
        ))}
      </svg>

      <svg
        className={styles.bottomRightWave}
        viewBox="0 0 650 350"
        fill="none"
      >
        {Array.from({ length: 36 }, (_, i) => (
          <path
            key={i}
            d={`M-30 ${330 - i * 2}
                C250 ${100 + i * 5},
                350 ${280 - i * 4},
                690 ${20 + i * 5}`}
          />
        ))}
      </svg>
    </div>
  );
}

/* MAIN SECTION */

export default function WhatDrivesMe() {
  const [active, setActive] = useState<number | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  useEffect(() => {
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, []);
  const reducedMotion = useReducedMotion();

  return (
    <section id="what-drives-me" className={styles.section}>
      <CornerWaves />

      <motion.div
        className={styles.header}
        initial={reducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className={styles.eyebrow}>
          <span />
          About Me
          <span />
        </div>

        <h2 className={styles.heading}>
          WHAT <em>DRIVES ME</em>
        </h2>

        <p className={styles.subtitle}>
          My Technical Interests
        </p>
      </motion.div>

      <div className={styles.orbitalStage}>

        {/* OUTER ORBIT */}

        <svg
          className={styles.outerOrbit}
          viewBox="0 0 1000 360"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="drivesOrbitGradient">
              <stop offset="0%" stopColor="currentColor" />
              <stop offset="50%" stopColor="currentColor" stopOpacity="0.12" />
              <stop offset="100%" stopColor="currentColor" />
            </linearGradient>
          </defs>

          <ellipse
            cx="500"
            cy="180"
            rx="480"
            ry="160"
            fill="none"
            stroke="url(#drivesOrbitGradient)"
            strokeWidth="1.5"
          />
        </svg>

        {/* CENTRAL RIBBON */}

        <div className={styles.ribbonContainer}>
          <div className={styles.ribbonShadow} />
          <Ribbon />
          <AnimatePresence>
            {selected !== null && (
              <motion.div
                key={selected}
                className={styles.explorerPanel}
                initial={reducedMotion ? false : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: reducedMotion ? 1 : 0.9 }}
                transition={{ duration: reducedMotion ? 0 : 0.3 }}
                role="region"
                aria-label={interests[selected].title}
              >
                <div className={styles.explorerTop}>
                  <span>0{selected + 1} / TECHNICAL INTERESTS</span>
                  <button type="button" className={styles.explorerClose}
                    onClick={() => setSelected(null)} aria-label="Close interest details">
                    <X size={20} />
                  </button>
                </div>
                <h3>{interests[selected].title}</h3>
                <p>{interests[selected].description}</p>
                <div className={styles.explorerDivider} />
                <h4>Technologies I Work With</h4>
                <div className={styles.explorerSkills}>
                  {interests[selected].skills.map(skill => <span key={skill}>{skill}</span>)}
                </div>
                <h4>Related Projects &amp; Research</h4>
                <div className={styles.explorerProjects}>
                  {interests[selected].projects.map(project => (
                    <div key={project}><ArrowUpRight size={16} /><span>{project}</span></div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* INTERACTIVE INTERESTS */}

        {interests.map((interest, index) => (
          <motion.button
            key={interest.title}
            type="button"
            className={`${styles.interest} ${
              styles[`interest${index}`]
            } ${active === index ? styles.active : ""}`}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse" || event.pointerType === "pen") {
                setActive(index);
                setSelected(index);
              }
            }}
            onPointerLeave={(event) => {
              setActive(null);
              if (event.pointerType === "mouse" || event.pointerType === "pen") setSelected(null);
            }}
            onFocus={() => { setActive(index); setSelected(index); }}
            onBlur={() => { setActive(null); setSelected(null); }}
            onClick={() => setSelected(index)}
            aria-expanded={selected === index}
            whileHover={reducedMotion ? undefined : { scale: 1.035 }}
            aria-label={`${interest.title}: ${interest.description}`}
          >
            <span className={styles.interestLabel}>
              {interest.title}
            </span>

            <span className={styles.symbolCircle}>
              <InterestSymbol index={index} />
            </span>

            <span className={styles.connectionDot} />
          </motion.button>
        ))}
      </div>

      <div className={styles.interestDescription} aria-live="polite">
        {active !== null
          ? interests[active].description
          : "\u00A0"}
      </div>

      {/* THE ROAD AHEAD */}

      <motion.div
        className={styles.roadAhead}
        initial={reducedMotion ? false : { opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className={styles.roadLabel}>
          <span />
          The Road Ahead
          <span />
        </div>

        <blockquote className={styles.quote}>
          To build intelligent, scalable and impactful solutions
          that bridge research, technology and real-world needs.
        </blockquote>
      </motion.div>

      <div className={styles.scrollIndicator} aria-hidden="true">
        <span>Scroll to explore</span>

        <motion.svg
          width="30"
          height="20"
          viewBox="0 0 30 20"
          fill="none"
          animate={reducedMotion ? { y: 0 } : { y: [0, 5, 0] }}
          transition={{
            duration: 2,
            repeat: reducedMotion ? 0 : Infinity,
          }}
        >
          <path
            d="M3 3 L15 15 L27 3"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </motion.svg>
      </div>
    </section>
  );
}
