
"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Download,
  Mail,
} from "lucide-react";

import WireframeWave from "@/components/WireframeWave";

import AboutPage from "./about/page";
import SkillsPage from "./skills/page";
import ProjectsPage from "./projects/page";
import EducationPage from "./education/page";
import CertificationsPage from "./certifications/page";
import ResearchPage from "./research/page";
import ContactPage from "./contact/page";

function GithubIcon() {
  return (
    <svg
      width="25"
      height="25"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.23 1.84 1.23 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1.01-.32 3.3 1.23A11.5 11.5 0 0 1 12 6.8c1.02 0 2.04.14 3 .4 2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.17.76.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.62-5.49 5.93.43.37.82 1.1.82 2.22v3.3c0 .32.22.69.83.57A12 12 0 0 0 24 12C24 5.37 18.63 0 12 0Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg
      width="25"
      height="25"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M3 8h4v13H3V8zm2-6a2.3 2.3 0 1 0 0 4.6A2.3 2.3 0 0 0 5 2zm5 6h3.8v1.8h.1C14.4 8.8 15.7 8 17.5 8 21.3 8 22 10.5 22 13.8V21h-4v-6.4c0-1.5 0-3.4-2.1-3.4s-2.4 1.6-2.4 3.3V21H10V8z" />
    </svg>
  );
}

const sections = [
  { number: "01", title: "Home", href: "#home" },
  { number: "02", title: "About", href: "#about" },
  { number: "03", title: "Work", href: "#projects" },
  { number: "04", title: "Contact", href: "#contact" },
];

/* HOME SECTION */

function HomeIntro() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="reference-home portfolio-section"
    >
      {/* Decorative background */}

      <svg
        className="reference-background"
        viewBox="0 0 1648 842"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        >
          <path d="M604 -86 Q720 80 925 0" />
          <path d="M1648 32 Q1550 85 1545 200" />
          <path d="M0 718 Q82 756 118 842" />
          <path d="M1090 842 Q1150 680 1320 605" />
        </g>
      </svg>

      {/* Section indicators */}

      <aside
        className="reference-section-nav"
        aria-label="Section navigation"
      >
        {sections.map((section, index) => (
          <Link
            key={section.number}
            href={section.href}
            title={section.title}
            aria-label={section.title}
            className={`reference-number ${
              index === 0 ? "current" : ""
            }`}
          >
            {section.number}
          </Link>
        ))}
      </aside>

      {/* Main introduction */}

      <motion.div
        className="reference-intro"
        initial={
          reducedMotion
            ? false
            : { opacity: 0, y: 16 }
        }
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.85,
          ease: "easeOut",
        }}
      >
        <div className="reference-eyebrow">
          <span>Hello, I&apos;m</span>
          <span className="reference-eyebrow-line" />
        </div>

        <h1 className="reference-name">
          <span>Patlolla</span>

          <span className="reference-name-accent">
            Lasya Reddi
          </span>
        </h1>

        <h2 className="reference-profession">
          Computer Science Undergraduate

          <span className="reference-profession-divider">
            {" | "}
          </span>

          AI &amp; Software Development
        </h2>

        <p className="reference-description">
          I&apos;m a third-year Computer Science undergraduate
          at KL University, building web and AI applications
          with Next.js, TypeScript, Python and FastAPI.
          I previously led frontend development at Pavdhan
          Technologies and contribute to open source,
          including freeCodeCamp.
        </p>

        {/* Main action buttons */}

        <div className="reference-actions">
          <a
            href="#projects"
            className="reference-button reference-primary"
          >
            Explore my work

            <ArrowRight
              size={24}
              strokeWidth={1.6}
            />
          </a>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="reference-button reference-secondary"
          >
            <Download
              size={25}
              strokeWidth={1.6}
            />

            Resume
          </a>
        </div>

        {/* Social links */}

        <div className="reference-socials">
          <a
            href="https://github.com/lasyareddipatlolla71415-wq"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
          >
            <GithubIcon />
          </a>

          <span />

          <a
            href="https://www.linkedin.com/in/patlolla-lasya-reddi-44a0a734a/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <LinkedinIcon />
          </a>

          <span />

          <a
            href="mailto:lasyareddipatlolla71415@gmail.com"
            aria-label="Email"
            title="Email"
          >
            <Mail
              size={26}
              strokeWidth={1.7}
            />
          </a>

          <span />

          <a
            href="#contact"
            aria-label="Contact"
            title="Contact"
          >
            <ArrowUpRight
              size={26}
              strokeWidth={1.7}
            />
          </a>
        </div>
      </motion.div>

      {/* Interactive artwork */}

      <motion.div
        className="reference-artwork"
        initial={
          reducedMotion
            ? false
            : { opacity: 0 }
        }
        animate={{ opacity: 1 }}
        transition={{
          duration: 1.4,
          ease: "easeOut",
        }}
      >
        <WireframeWave />
      </motion.div>

      {/* Scroll to About */}

      <a
        href="#about"
        className="reference-scroll"
      >
        <span>Scroll to explore</span>

        <motion.div
          animate={
            reducedMotion
              ? undefined
              : { y: [0, 4, 0] }
          }
          transition={{
            duration: 2.8,
            repeat: reducedMotion ? 0 : Infinity,
            ease: "easeInOut",
          }}
        >
          <ChevronDown
            size={34}
            strokeWidth={1.4}
          />
        </motion.div>
      </a>
    </section>
  );
}

/* COMPLETE CONTINUOUS SCROLLING PORTFOLIO */

export default function Home() {

  /* Always start at Home when opening the root URL */

  useEffect(() => {
    const previousRestoration =
      window.history.scrollRestoration;

    window.history.scrollRestoration = "manual";

    let frame: number | undefined;

    if (!window.location.hash) {
      frame = window.requestAnimationFrame(() => {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: "instant",
        });
      });
    }

    return () => {
      if (frame !== undefined) {
        window.cancelAnimationFrame(frame);
      }

      window.history.scrollRestoration =
        previousRestoration;
    };
  }, []);

  return (
    <>
      {/* 01 — HOME */}

      <HomeIntro />

      {/* 02 — ABOUT ME */}

      <div
        id="about"
        className="portfolio-section"
      >
        <AboutPage />
      </div>

      {/* 03 — TECHNICAL SKILLS */}

      <div
        id="skills"
        className="portfolio-section"
      >
        <SkillsPage />
      </div>

      {/* 04 — PROJECTS */}

      <div
        id="projects"
        className="portfolio-section"
      >
        <ProjectsPage />
      </div>

      {/* 05 — EDUCATION */}

      <div
        id="education"
        className="portfolio-section"
      >
        <EducationPage />
      </div>

      {/* 06 — CERTIFICATIONS & ACHIEVEMENTS */}

      <div
        id="certifications"
        className="portfolio-section"
      >
        <CertificationsPage />
      </div>

      {/* 07 — RESEARCH & PUBLICATIONS */}

      <div
        id="research"
        className="portfolio-section"
      >
        <ResearchPage />
      </div>

      {/* 08 — CONTACT & RESUME */}

      <div
        id="contact"
        className="portfolio-section"
      >
        <ContactPage />
      </div>
    </>
  );
}
