"use client";

import SkillData from "@/data/SkillData";
import SkillCard from "./SkillCard";
import SparkleDivider from "@/components/editorial/SparkleDivider";

export default function Skill() {
  return (
    <section className="max-w-[1440px] mx-auto px-5 sm:px-10 md:px-16 pt-8 pb-12 space-y-12">
      <div className="space-y-4 text-center">
        <div className="meta-label">[TOOLS &amp; STACK]</div>
        <h2 className="display-slab text-[clamp(2.5rem,7vw,5rem)]">SKILLS</h2>
      </div>

      <SparkleDivider />

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
        {SkillData.map((skill) => (
          <SkillCard key={skill.name} name={skill.name} icon={skill.icon} />
        ))}
      </div>
    </section>
  );
}
