
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";

import ThemeToggle from "@/components/ThemeToggle";
import "./Navbar.css";

const navigation = [
  {
    name: "Work",
    href: "/#projects",
    children: [
      { name: "Projects", href: "/#projects" },
      { name: "Technical Skills", href: "/#skills" },
      { name: "Research", href: "/#research" },
    ],
  },
  {
    name: "About",
    href: "/#about",
    children: [],
  },
  {
    name: "Journey",
    href: "/#education",
    children: [
      { name: "Education", href: "/#education" },
      { name: "Certifications", href: "/#certifications" },
      { name: "Achievements", href: "/#achievements" },
    ],
  },
  {
    name: "Contact",
    href: "/#contact",
    children: [],
  },
];

export default function Navbar() {
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    if (pathname !== "/") return;

    const handleScroll = () => {
      const about = document.getElementById("about");

      if (!about) {
        setActiveSection("home");
        return;
      }

      const rect = about.getBoundingClientRect();
      const marker = window.innerHeight * 0.4;

      if (rect.top <= marker && rect.bottom > marker) {
        setActiveSection("about");
      } else {
        setActiveSection("home");
      }
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/#about") {
      return (
        pathname === "/#about" ||
        (pathname === "/" && activeSection === "about")
      );
    }

    return pathname === href;
  };

  const scrollToSection = (
    event: React.MouseEvent<HTMLAnchorElement>,
    section: string
  ) => {
    setMenuOpen(false);

    if (pathname !== "/") return;

    const target = document.getElementById(section);

    if (!target) return;

    event.preventDefault();

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    target.scrollIntoView({
      behavior: reducedMotion ? "instant" : "smooth",
      block: "start",
    });

    window.history.replaceState(
      null,
      "",
      section === "home" ? "/" : `/#${section}`
    );
  };

  return (
    <header
      className="glass-header"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setMenuOpen(false);
        }
      }}
    >
      <nav
        className="glass-navbar"
        aria-label="Main navigation"
      >
        {/* Portfolio Logo */}

        <Link
          href="/"
          className="glass-logo"
          aria-label="Homepage"
          onClick={(event) =>
            scrollToSection(event, "home")
          }
        >
          LR<span>.</span>
        </Link>

        {/* Desktop Navigation */}

        <div className="glass-desktop">
          {navigation.map((item) => {
            const active =
              isActive(item.href) ||
              item.children.some((child) =>
                isActive(child.href)
              );

            return (
              <div
                className="glass-nav-item"
                key={item.name}
              >
                <Link
                  href={item.href}
                  className={`glass-nav-link ${
                    active ? "glass-active" : ""
                  }`}
                  aria-current={
                    isActive(item.href)
                      ? item.name === "About"
                        ? "location"
                        : "page"
                      : undefined
                  }
                  onClick={(event) => {
                    if (item.name === "About") {
                      scrollToSection(event, "about");
                    }
                  }}
                >
                  {item.name}

                  {item.children.length > 0 && (
                    <ChevronDown
                      size={13}
                      strokeWidth={1.6}
                      className="glass-chevron"
                    />
                  )}
                </Link>

                {item.children.length > 0 && (
                  <div className="glass-dropdown-wrapper">
                    <div className="glass-dropdown">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={
                            isActive(child.href)
                              ? "glass-dropdown-active"
                              : ""
                          }
                        >
                          {child.name}
                          <span aria-hidden="true">â†—</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          <div className="glass-separator" />

          <ThemeToggle />
        </div>

        {/* Mobile Controls */}

        <div className="glass-mobile-controls">
          <ThemeToggle />

          <button
            type="button"
            className="glass-menu-button"
            onClick={() =>
              setMenuOpen((previous) => !previous)
            }
            aria-label={
              menuOpen
                ? "Close navigation"
                : "Open navigation"
            }
            aria-expanded={menuOpen}
            aria-controls="glass-mobile-menu"
          >
            {menuOpen ? (
              <X size={25} strokeWidth={1.7} />
            ) : (
              <Menu size={25} strokeWidth={1.7} />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}

        {menuOpen && (
          <div
            id="glass-mobile-menu"
            className="glass-mobile-menu"
          >
            {navigation.map((item) => (
              <div
                key={item.name}
                className="glass-mobile-group"
              >
                <Link
                  href={item.href}
                  className="glass-mobile-link"
                  onClick={(event) => {
                    if (item.name === "About") {
                      scrollToSection(event, "about");
                    } else {
                      setMenuOpen(false);
                    }
                  }}
                >
                  {item.name}
                </Link>

                {item.children
                  .filter(
                    (child) => child.href !== item.href
                  )
                  .map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="glass-mobile-sublink"
                      onClick={() => setMenuOpen(false)}
                    >
                      {child.name}
                    </Link>
                  ))}
              </div>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}

