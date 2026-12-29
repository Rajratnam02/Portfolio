"use client";

import React, { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const RESUME_URL =
  "https://drive.google.com/file/d/1apg-HStU5ljLls3lXz44gBYU9-irzker/view?usp=sharing";

const NAV_ITEMS = [
  { id: "about", label: "ABOUT" },
  { id: "projects", label: "PROJECTS" },
  { id: "skills", label: "SKILLS" },
  { id: "tools", label: "TOOLS" },
  { id: "por", label: "POR" },
  { id: "contact", label: "CONTACT" },
];

export default function Navbar() {
  const [activeId, setActiveId] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;

    const navbarOffset = 92;
    const top = el.getBoundingClientRect().top + window.scrollY - navbarOffset;
    window.scrollTo({ top, behavior: "smooth" });
    setActiveId(id);
    setMenuOpen(false);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full px-4 sm:px-10 pt-3 sm:pt-4 pb-2 pointer-events-none">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-2 sm:gap-3">
        {/* Brand */}
        <a
          href="#top"
          onClick={(e) => scrollToSection(e, "top")}
          className="pointer-events-auto text-left text-[14px] sm:text-[15px] font-medium leading-[1.15] tracking-[-0.01em] text-press-ink bg-paper-white/90 backdrop-blur-md border border-hairline rounded-[20px] px-3.5 py-2 transition-colors hover:bg-newsprint whitespace-nowrap shrink-0"
        >
          <div>Rajratnam</div>
          <div className="hidden sm:block text-[12px] text-mute-gray font-normal">
            IIIT Ranchi
          </div>
        </a>

        {/* Desktop floating pill */}
        <nav
          aria-label="Primary"
          className="pointer-events-auto hidden md:flex items-center bg-paper-white/90 backdrop-blur-md border border-hairline rounded-[40px] px-3 py-1.5 gap-1"
        >
          {NAV_ITEMS.map((item, idx) => {
            const isActive = activeId === item.id;
            return (
              <React.Fragment key={item.id}>
                {idx > 0 && (
                  <span
                    className="h-3.5 w-px bg-foil-gray shrink-0"
                    aria-hidden="true"
                  />
                )}
                <a
                  href={`#${item.id}`}
                  onClick={(e) => scrollToSection(e, item.id)}
                  className={`px-3.5 py-1.5 rounded-[28px] text-[13px] font-medium tracking-[0.02em] transition-colors whitespace-nowrap ${
                    isActive
                      ? "bg-press-ink text-paper-white"
                      : "text-press-ink/80 hover:text-press-ink hover:bg-newsprint"
                  }`}
                >
                  {item.label}
                </a>
              </React.Fragment>
            );
          })}
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-2 shrink-0">
          <ThemeToggle />
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto hidden md:inline-flex items-center meta-label border border-hairline rounded-[20px] px-4 py-2 bg-paper-white/90 backdrop-blur-md text-press-ink hover:bg-press-ink hover:text-paper-white transition-colors"
          >
            RESUME ↗
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="pointer-events-auto md:hidden inline-flex items-center justify-center w-9 h-9 border border-hairline rounded-full bg-paper-white/90 backdrop-blur-md text-press-ink hover:bg-press-ink hover:text-paper-white transition-colors shrink-0"
          >
            {menuOpen ? (
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <nav
          aria-label="Mobile"
          className="pointer-events-auto md:hidden mt-2 border border-hairline bg-paper-white/95 backdrop-blur-md rounded-[20px] p-3 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => scrollToSection(e, item.id)}
                className={`meta-label text-[13px] px-4 py-2.5 rounded-[14px] transition-colors ${
                  isActive
                    ? "bg-press-ink text-paper-white"
                    : "text-press-ink hover:bg-newsprint"
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="meta-label text-[13px] px-4 py-2.5 rounded-[14px] border-t border-foil-gray mt-1 pt-3 text-press-ink hover:bg-newsprint transition-colors"
          >
            [RESUME ↗]
          </a>
        </nav>
      )}
    </header>
  );
}
