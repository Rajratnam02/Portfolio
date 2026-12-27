"use client";

import { useState } from "react";
import Navbar, { type Section } from "@/components/navbar/Navbar";
import MainHome from "@/components/Home/Home";
import Project from "@/components/projects/Project";
import Skill from "@/components/skills/Skill";

export default function HomePage() {
  const [isActive, setIsActive] = useState<Section>("home");

  return (
    <div className="min-h-screen bg-paper-white text-press-ink flex flex-col">
      <Navbar isActive={isActive} setIsActive={setIsActive} />

      <main className="flex-1 w-full">
        {isActive === "home" && <MainHome setIsActive={setIsActive} />}
        {isActive === "project" && <Project />}
        {isActive === "skill" && <Skill />}
      </main>

      <footer className="w-full border-t border-press-ink bg-paper-white px-6 sm:px-10 py-8 mt-[72px]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          <div className="text-[15px] font-medium leading-[1.15]">
            <div>Rajratnam</div>
            <div>Computer Science &amp; Engineering</div>
          </div>
          <div className="meta-label sm:text-center">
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
