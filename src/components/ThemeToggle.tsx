
"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label="Switch colour theme"
      title="Switch colour theme"
      onClick={() =>
        setTheme(
          resolvedTheme === "dark" ? "light" : "dark"
        )
      }
    >
      <Sun
        size={17}
        strokeWidth={1.8}
        className="toggle-sun"
      />

      <Moon
        size={16}
        strokeWidth={1.8}
        className="toggle-moon"
      />

      <span className="toggle-knob" />
    </button>
  );
}
