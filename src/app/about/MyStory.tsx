
"use client";

import { motion, useReducedMotion } from "motion/react";
import styles from "./MyStory.module.css";

export default function MyStory() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="my-story" className={styles.story}>

      {/* TOP RIGHT WIREFRAME */}

      <div className={styles.topWave} aria-hidden="true">
        <svg viewBox="0 0 750 300" fill="none">
          <defs>
            <linearGradient id="storyTopGradient">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
              <stop offset="50%" stopColor="currentColor" stopOpacity="0.9" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.25" />
            </linearGradient>
          </defs>

          {Array.from({ length: 32 }, (_, i) => (
            <path
              key={i}
              d={`M-30 ${220 + i * 1.5}
                  C180 ${120 - i * 4},
                  330 ${-90 + i * 6},
                  460 ${100 + i * 2}
                  S620 ${280 - i * 5},
                  790 ${20 + i * 7}`}
              stroke="url(#storyTopGradient)"
              strokeWidth="0.9"
            />
          ))}
        </svg>
      </div>

      {/* BOTTOM WIREFRAME RIBBON */}

      <div className={styles.bottomWave} aria-hidden="true">
        <svg viewBox="0 0 1400 500" fill="none">
          <defs>
            <linearGradient id="storyBottomGradient">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.65" />
              <stop offset="30%" stopColor="currentColor" stopOpacity="0.95" />
              <stop offset="65%" stopColor="currentColor" stopOpacity="0.65" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>

          {Array.from({ length: 48 }, (_, i) => (
            <path
              key={i}
              d={`M-80 ${-50 + i * 10}
                  C100 ${400 - i * 3},
                  200 ${-50 + i * 6},
                  390 ${140 + i * 2}
                  S550 ${410 - i * 5},
                  730 ${250 + i * 2}
                  S880 ${140 + i * 4},
                  1040 ${370 - i * 1.5}
                  S1240 ${220 + i * 3},
                  1450 ${350 + i * 2}`}
              stroke="url(#storyBottomGradient)"
              strokeWidth="0.95"
            />
          ))}
        </svg>
      </div>

      {/* MAIN CONTENT */}

      <div className={styles.storyLayout}>

        {/* LEFT SIDE */}

        <motion.div
          className={styles.leftContent}
          initial={
            reducedMotion
              ? false
              : { opacity: 0, x: -25 }
          }
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <div className={styles.eyebrow}>
            <span>My Story</span>
            <span className={styles.eyebrowLine} />
          </div>

          <div className={styles.headingComposition}>

            <div className={styles.orbit} aria-hidden="true">
              <svg viewBox="0 0 800 400" fill="none">
                <defs>
                  <linearGradient id="storyOrbitGradient">
                    <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
                    <stop offset="65%" stopColor="currentColor" />
                    <stop offset="100%" stopColor="currentColor" stopOpacity="0.1" />
                  </linearGradient>
                </defs>

                <path
                  d="M460 75
                     C760 -25, 860 125, 660 265
                     C580 325, 460 350, 410 350"
                  stroke="url(#storyOrbitGradient)"
                  strokeWidth="2"
                />

                <g transform="translate(615 48)">
                  <circle r="13" stroke="currentColor" strokeWidth="0.8" />
                  <rect
                    x="-5"
                    y="-5"
                    width="10"
                    height="10"
                    transform="rotate(45)"
                    fill="currentColor"
                  />
                </g>
              </svg>
            </div>

            <h2 className={styles.heading}>
              <span>A Journey</span>
              <em>Driven by Curiosity</em>
            </h2>

          </div>
        </motion.div>

        {/* RIGHT SIDE */}

        <motion.div
          className={styles.rightContent}
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.9,
            delay: reducedMotion ? 0 : 0.15,
            ease: "easeOut",
          }}
        >
          <p>
            My journey began with{" "}
            <em>learning programming fundamentals</em>{" "}
            and gradually evolved into building full-stack
            applications, exploring artificial intelligence,
            and contributing to open source.
          </p>

          <p>
            From leading a seven-member frontend
            development team to developing{" "}
            <em>AI-powered applications</em>{" "}
            and participating in hackathons, I discovered
            the value of turning ideas into practical solutions.
          </p>

          <p>
            Co-authoring a conference paper accepted for
            presentation has further strengthened{" "}
            <em>my interest in research</em>{" "}
            and shaped how I approach technology and
            problem-solving.
          </p>

          <p>
            I see every project as an opportunity to{" "}
            <em>explore, experiment, and grow</em>{" "}
            beyond the classroom.
          </p>
        </motion.div>

      </div>

      {/* SCROLL INDICATOR */}

      <div className={styles.scrollIndicator} aria-hidden="true">
        <span>Scroll for more</span>

        <motion.svg
          width="32"
          height="22"
          viewBox="0 0 32 22"
          fill="none"
          animate={
            reducedMotion
              ? { y: 0 }
              : { y: [0, 6, 0] }
          }
          transition={{
            duration: 2,
            repeat: reducedMotion ? 0 : Infinity,
            ease: "easeInOut",
          }}
        >
          <path
            d="M3 4 L16 17 L29 4"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.svg>
      </div>

    </section>
  );
}
