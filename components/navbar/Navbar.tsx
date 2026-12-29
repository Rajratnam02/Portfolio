"use client";

import React, { useEffect, useState } from "react";

const RESUME_URL =
  "https://drive.google.com/file/d/1apg-HStU5ljLls3lXz44gBYU9-irzker/view?usp=sharing";

const NAV_ITEMS = [
  { id: "about", label: "ABOUT" },
  { id: "projects", label: "PROJECTS" },
  { id: "skills", label: "SKILLS" },
  { id: "por", label: "POR" },
  { id: "contact", label: "CONTACT" },
];

export default function Navbar() {
  const [activeId, setActiveId] = useState<string>("");

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;

    const navbarOffset = 92;
    const top = el.getBoundingClientRect().top + window.scrollY - navbarOffset;
    window.scrollTo({ top, behavior: "smooth" });
    setActiveId(id);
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
    <header className="sticky top-0 z-50 w-full px-4 sm:px-10 pt-4 pb-3 pointer-events-none">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-3">
        <a
          href="#top"
          onClick={(e) => scrollToSection(e, "top")}
          className="pointer-events-auto text-left text-[14px] sm:text-[15px] font-medium leading-[1.15] tracking-[-0.01em] text-press-ink bg-paper-white/95 border border-transparent px-2 py-1"
        >
          <div>Raj Ratnam</div>
          <div className="hidden sm:block">Full-Stack Dev</div>
          <div className="hidden sm:block">IIIT Ranchi</div>
        </a>

        <nav
          aria-label="Primary"
          className="pointer-events-auto flex items-center bg-paper-white border border-press-ink rounded-[40px] px-2 sm:px-4 py-1.5 gap-0.5 sm:gap-1 overflow-x-auto scrollbar-hide"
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
                  className={`px-2.5 sm:px-3.5 py-1.5 rounded-[28px] text-[12px] sm:text-[14px] font-medium tracking-[-0.01em] transition-colors whitespace-nowrap ${
                    isActive
                      ? "bg-newsprint text-press-ink border border-press-ink"
                      : "text-press-ink border border-transparent hover:bg-newsprint"
                  }`}
                >
                  {item.label}
                </a>
              </React.Fragment>
            );
          })}
        </nav>

        <a
          href={RESUME_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto hidden md:inline-flex items-center meta-label border border-press-ink rounded-[20px] px-4 py-2 bg-paper-white text-press-ink hover:bg-press-ink hover:text-paper-white transition-colors"
        >
          [RESUME ↗]
        </a>
      </div>
    </header>
  );
}
