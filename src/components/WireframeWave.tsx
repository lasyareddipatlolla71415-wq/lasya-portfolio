
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Cpu, Code2, Layers, Rocket } from "lucide-react";

type Point = {
  x: number;
  y: number;
};

type Anchor = {
  u: number;
  v: number;
};

const WIDTH = 1000;
const HEIGHT = 620;

const labels = [
  {
    title: "AI / ML",
    href: "/#skills",
    icon: Cpu,
    x: 17,
    y: 12,
    anchor: { u: 0.32, v: -1 },
  },
  {
    title: "Software Development",
    href: "/#skills",
    icon: Code2,
    x: 57,
    y: 6,
    anchor: { u: 0.76, v: 1 },
  },
  {
    title: "Research",
    href: "/#research",
    icon: Layers,
    x: 26,
    y: 86,
    anchor: { u: 0.29, v: 1 },
  },
  {
    title: "Innovation",
    href: "/#projects",
    icon: Rocket,
    x: 73,
    y: 85,
    anchor: { u: 0.67, v: -1 },
  },
];

export default function WireframeWave() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const pointer = useRef({ x: 0, y: 0 });
  const activeLabel = useRef(-1);

  const [hovered, setHovered] = useState(-1);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;

    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let animationId = 0;
    let smoothX = 0;
    let smoothY = 0;
    let scaleX = 1;
    let scaleY = 1;

    let color = "128, 0, 32";

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const startTime = performance.now();

    function updateTheme() {
      color = document.documentElement.classList.contains("dark")
        ? "192, 192, 192"
        : "128, 0, 32";
    }

    function resize() {
      if (!canvas || !container) return;

      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));

      scaleX = canvas.width / WIDTH;
      scaleY = canvas.height / HEIGHT;
    }

    function surface(
      u: number,
      v: number,
      time: number
    ): Point {
      const envelope = Math.sin(Math.PI * u);

      const twist =
        u * Math.PI * 3.2 -
        0.95 +
        Math.sin(time * 0.55 + u * 4) * 0.12;

      const centerX = 35 + u * 965;

      const centerY =
        425 -
        u * 235 +
        Math.sin(u * Math.PI * 3.1 + 0.5) * 42;

      const ribbonWidth =
        65 +
        100 * Math.pow(envelope, 0.7);

      const wave =
        Math.sin(u * 8 - time * 0.65) *
        10 *
        envelope;

      const bendX = smoothX * 18 * envelope;
      const bendY = smoothY * 23 * envelope;

      return {
        x:
          centerX +
          v * ribbonWidth * 0.38 * Math.sin(twist) +
          bendX,

        y:
          centerY +
          v * ribbonWidth * Math.cos(twist) +
          wave +
          bendY +
          12 * v * v * Math.sin(u * 7),
      };
    }

    function drawLine(
      points: Point[],
      opacity: number,
      lineWidth: number
    ) {
      if (!ctx || points.length === 0) return;

      ctx.beginPath();

      points.forEach((point, index) => {
        if (index === 0) {
          ctx.moveTo(point.x, point.y);
        } else {
          ctx.lineTo(point.x, point.y);
        }
      });

      ctx.strokeStyle = `rgba(${color}, ${opacity})`;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }

    function drawConnector(
      index: number,
      anchor: Anchor,
      time: number
    ) {
      if (!ctx) return;

      const label = labels[index];
      const point = surface(anchor.u, anchor.v, time);
      const isActive = activeLabel.current === index;

      const startX = (label.x / 100) * WIDTH;
      const startY = (label.y / 100) * HEIGHT + 36;

      const elbowX = point.x - 34;

      ctx.beginPath();
      ctx.moveTo(startX, startY);

      ctx.quadraticCurveTo(
        startX + 8,
        startY + 8,
        startX + 22,
        startY + 8
      );

      ctx.lineTo(elbowX, startY + 8);

      ctx.quadraticCurveTo(
        elbowX + 18,
        startY + 8,
        point.x,
        point.y
      );

      ctx.strokeStyle = `rgba(${color}, ${isActive ? 0.95 : 0.58})`;
      ctx.lineWidth = isActive ? 1.8 : 1;
      ctx.stroke();

      if (isActive) {
        ctx.beginPath();
        ctx.arc(point.x, point.y, 12, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color}, 0.10)`;
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(
        point.x,
        point.y,
        isActive ? 6.5 : 5,
        0,
        Math.PI * 2
      );

      ctx.fillStyle = `rgba(${color}, 1)`;
      ctx.fill();
    }

    function render(now: number) {
      if (!ctx || !canvas) return;

      const reducedMotion = motionPreference.matches;

      const time = reducedMotion
        ? 0
        : (now - startTime) / 1000;

      smoothX +=
        ((reducedMotion ? 0 : pointer.current.x) - smoothX) * 0.055;

      smoothY +=
        ((reducedMotion ? 0 : pointer.current.y) - smoothY) * 0.055;

      ctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);
      ctx.clearRect(0, 0, WIDTH, HEIGHT);

      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Longitudinal silk strands

      const strands = 30;
      const samples = 180;

      for (let i = 0; i <= strands; i++) {
        const v = (i / strands) * 2 - 1;
        const points: Point[] = [];

        for (let j = 0; j <= samples; j++) {
          points.push(surface(j / samples, v, time));
        }

        const edge = i === 0 || i === strands;

        drawLine(
          points,
          edge ? 0.85 : 0.34 + Math.abs(v) * 0.13,
          edge ? 1.8 : 0.95
        );
      }

      // Transverse mesh strands

      const crossLines = 76;

      for (let i = 0; i <= crossLines; i++) {
        const u = i / crossLines;
        const points: Point[] = [];

        for (let j = 0; j <= 32; j++) {
          points.push(surface(u, (j / 32) * 2 - 1, time));
        }

        drawLine(points, 0.32, 0.85);
      }

      // Subtle regional highlight

      const selected = activeLabel.current;

      if (selected >= 0) {
        const anchor = labels[selected].anchor;

        for (let i = 0; i < 9; i++) {
          const u = Math.min(
            1,
            Math.max(0, anchor.u + (i - 4) * 0.012)
          );

          const points: Point[] = [];

          for (let j = 0; j <= 32; j++) {
            points.push(surface(u, (j / 32) * 2 - 1, time));
          }

          drawLine(points, 0.65, 1.15);
        }
      }

      // Connectors follow the moving ribbon

      labels.forEach((label, index) => {
        drawConnector(index, label.anchor, time);
      });

      animationId = requestAnimationFrame(render);
    }

    updateTheme();
    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const themeObserver = new MutationObserver(updateTheme);

    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      themeObserver.disconnect();
    };
  }, []);

  function selectLabel(index: number) {
    activeLabel.current = index;
    setHovered(index);
  }

  return (
    <div
      ref={containerRef}
      className="live-ribbon"
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();

        pointer.current = {
          x: ((event.clientX - rect.left) / rect.width) * 2 - 1,
          y: ((event.clientY - rect.top) / rect.height) * 2 - 1,
        };
      }}
      onPointerLeave={() => {
        pointer.current = { x: 0, y: 0 };
        selectLabel(-1);
      }}
    >
      <canvas
        ref={canvasRef}
        className="live-ribbon-canvas"
        aria-hidden="true"
      />

      {labels.map((label, index) => {
        const Icon = label.icon;

        return (
          <Link
            key={label.title}
            href={label.href}
            className={`live-ribbon-label ${
              hovered === index ? "is-highlighted" : ""
            }`}
            style={{
              left: `${label.x}%`,
              top: `${label.y}%`,
            }}
            onPointerEnter={() => selectLabel(index)}
            onPointerLeave={() => selectLabel(-1)}
            onFocus={() => selectLabel(index)}
            onBlur={() => selectLabel(-1)}
          >
            <Icon size={29} strokeWidth={1.6} />

            <span>
              {index === 1 ? (
                <>
                  Software
                  <br />
                  Development
                </>
              ) : (
                label.title
              )}
            </span>
          </Link>
        );
      })}
    </div>
  );
}

