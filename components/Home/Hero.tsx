"use client";

const RESUME_URL =
  "https://drive.google.com/file/d/1apg-HStU5ljLls3lXz44gBYU9-irzker/view?usp=sharing";

export default function Hero() {
  return (
    <section id="top" className="pt-6 sm:pt-8 pb-6 space-y-6 sm:space-y-8 text-center">
      <div className="meta-label text-[11px] sm:text-[13px] text-press-ink px-2">
        [01-N / PORTFOLIO PRESS KIT — IIIT RANCHI]
      </div>

      <h1 className="display-slab text-[clamp(3rem,14vw,12.5rem)] select-none">
        RAJ
        <br />
        RATNAM
      </h1>

      <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-y-1 gap-x-5 text-[15px] sm:text-[17px] font-medium text-press-ink">
        <span>CS &amp; Engineering</span>
        <span className="hidden sm:inline text-mute-gray">/</span>
        <span>Full-Stack Developer</span>
        <span className="hidden sm:inline text-mute-gray">/</span>
        <span>Ranchi, India</span>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2 px-4 sm:px-0">
        <a
          href="#projects"
          className="w-full sm:w-auto meta-label border border-hairline bg-press-ink text-paper-white rounded-[20px] px-6 py-3 hover:bg-paper-white hover:text-press-ink transition-colors"
        >
          [VIEW PROJECTS →]
        </a>
        <a
          href={RESUME_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto meta-label border border-hairline bg-paper-white text-press-ink rounded-[20px] px-6 py-3 hover:bg-press-ink hover:text-paper-white transition-colors"
        >
          [DOWNLOAD RESUME ↗]
        </a>
      </div>
    </section>
  );
}
