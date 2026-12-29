"use client";

import Navbar from "@/components/navbar/Navbar";
import SparkleDivider from "@/components/editorial/SparkleDivider";
import Hero from "@/components/Home/Hero";
import About from "@/components/Home/About";
import CodingStreaks from "@/components/Home/CodingStreaks";
import LeetcodeActivity from "@/components/Home/LeetcodeActivity";
import GithubActivity from "@/components/Home/GithubActivity";
import Project from "@/components/projects/Project";
import Skill from "@/components/skills/Skill";
import PositionsOfResponsibility from "@/components/Home/PositionsOfResponsibility";
import Contact from "@/components/Home/Contact";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-paper-white text-press-ink flex flex-col">
      <Navbar />

      <main className="flex-1 w-full">
        {/* HERO */}
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 md:px-16">
          <Hero />
        </div>

        <SparkleDivider />

        {/* ABOUT + LEETCODE & GFG STREAK */}
        <section id="about" className="w-full space-y-12">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 md:px-16">
            <About />
          </div>

          <div className="paper-grain w-full border-t border-b border-press-ink py-14">
            <div className="max-w-[1440px] mx-auto px-5 sm:px-10 md:px-16 space-y-12">
              <CodingStreaks />
              <LeetcodeActivity />
              <SparkleDivider />
              <GithubActivity />
            </div>
          </div>
        </section>

        <SparkleDivider />

        {/* PROJECTS */}
        <div id="projects">
          <Project />
        </div>

        <SparkleDivider />

        {/* SKILLS */}
        <div id="skills">
          <Skill />
        </div>

        <SparkleDivider />

        {/* POSITIONS OF RESPONSIBILITY */}
        <PositionsOfResponsibility />

        <SparkleDivider />

        {/* CONTACT */}
        <section
          id="contact"
          className="paper-grain w-full border-t border-press-ink py-16"
        >
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 md:px-16 space-y-8 text-center">
            <div className="meta-label text-press-ink">[GET IN TOUCH]</div>
            <h2 className="display-slab text-[clamp(2.4rem,6vw,4.5rem)]">
              CONTACT
            </h2>
            <Contact />
          </div>
        </section>
      </main>

      <footer className="w-full border-t border-press-ink bg-paper-white px-6 sm:px-10 py-8">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          <div className="text-[15px] font-medium leading-[1.15]">
            <div>Raj Ratnam</div>
            <div>Computer Science &amp; Engineering</div>
          </div>
          <div className="meta-label sm:text-center text-press-ink">
            [PORTFOLIO / EDITION 2026]
          </div>
          <div className="text-[15px] font-medium sm:text-right">
            © Ranchi, India
          </div>
        </div>
      </footer>
    </div>
  );
}
