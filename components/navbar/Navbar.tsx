"use client";

import React from "react";
import type { Dispatch, SetStateAction } from "react";

export type Section = "home" | "project" | "skill";

interface NavbarProps {
  isActive: Section;
  setIsActive: Dispatch<SetStateAction<Section>>;
}

const RESUME_URL =
  "https://drive.google.com/file/d/1apg-HStU5ljLls3lXz44gBYU9-irzker/view?usp=sharing";

export default function Navbar({ isActive, setIsActive }: NavbarProps) {
  const items: { id: Section; label: string }[] = [
    { id: "home", label: "HOME" },
    { id: "project", label: "PROJECTS" },
    { id: "skill", label: "SKILLS" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full px-5 sm:px-10 pt-5 pb-3 pointer-events-none">
      <div className="max-w-[1440px] mx-auto flex items-start justify-between gap-4">
        <button
          type="button"
          onClick={() => setIsActive("home")}
          className="pointer-events-auto text-left text-[15px] font-medium leading-[1.15] tracking-[-0.01em] text-press-ink bg-paper-white/90 px-2 py-1"
        >
          <div>Raj Ratnam</div>
          <div>Full-Stack Dev</div>
          <div>IIIT Ranchi</div>
        </button>

        <nav
          aria-label="Primary"
          className="pointer-events-auto flex items-center bg-paper-white border border-press-ink rounded-[40px] px-3 sm:px-5 py-2 gap-1 sm:gap-2"
        >
          {items.map((item, idx) => (
            <React.Fragment key={item.id}>
              {idx > 0 && (
                <span className="h-4 w-px bg-foil-gray" aria-hidden="true" />
              )}
              <button
                type="button"
                onClick={() => setIsActive(item.id)}
                className={`px-3 sm:px-4 py-1.5 rounded-[28px] text-[13px] sm:text-[15px] font-medium tracking-[-0.01em] transition-colors ${
                  isActive === item.id
                    ? "bg-newsprint text-press-ink border border-press-ink"
                    : "text-press-ink hover:bg-newsprint"
                }`}
              >
                {item.label}
              </button>
            </React.Fragment>
          ))}
        </nav>

        <a
          href={RESUME_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto hidden md:inline-flex items-center meta-label border border-press-ink rounded-[20px] px-4 py-2 bg-paper-white hover:bg-press-ink hover:text-paper-white transition-colors"
        >
          [RESUME ↗]
        </a>
      </div>
    </header>
  );
}
