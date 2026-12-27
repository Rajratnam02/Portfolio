"use client";

import type { Dispatch, SetStateAction } from "react";
import type { Section } from "@/components/navbar/Navbar";

const RESUME_URL =
  "https://drive.google.com/file/d/1apg-HStU5ljLls3lXz44gBYU9-irzker/view?usp=sharing";

export default function Hero({
  setIsActive,
}: {
  setIsActive: Dispatch<SetStateAction<Section>>;
}) {
  return (
    <section className="pt-10 pb-8 space-y-10 text-center">
      <div className="meta-label">
        [01-N / PORTFOLIO PRESS KIT — IIIT RANCHI]
      </div>

      <h1 className="display-slab text-[clamp(3.2rem,14vw,13.5rem)] select-none">
        RAJ
        <br />
        RATNAM
      </h1>

      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[15px] sm:text-[17px] font-medium text-press-ink">
        <span>CS &amp; Engineering</span>
        <span className="text-mute-gray">/</span>
        <span>Full-Stack Developer</span>
        <span className="text-mute-gray">/</span>
        <span>Ranchi, India</span>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
        <button
          type="button"
          onClick={() => setIsActive("project")}
          className="font-mono text-[13px] tracking-[0.04em] uppercase border border-press-ink bg-press-ink text-paper-white rounded-[20px] px-6 py-3 hover:bg-paper-white hover:text-press-ink transition-colors"
        >
          [VIEW PROJECTS →]
        </button>
        <a
          href={RESUME_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[13px] tracking-[0.04em] uppercase border border-press-ink bg-paper-white text-press-ink rounded-[20px] px-6 py-3 hover:bg-press-ink hover:text-paper-white transition-colors"
        >
          [DOWNLOAD RESUME ↗]
        </a>
      </div>
    </section>
  );
}
