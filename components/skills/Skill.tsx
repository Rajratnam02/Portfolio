"use client";

import { CoreSkills, ToolGroups } from "@/data/SkillData";
import SparkleDivider from "@/components/editorial/SparkleDivider";

export default function Skill() {
  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-10 md:px-16 py-8 space-y-14 sm:space-y-16">
      {/* SKILLS */}
      <div id="skills" className="space-y-8 sm:space-y-10 scroll-mt-24">
        <div className="space-y-3 text-center">
          <div className="meta-label text-press-ink">[CORE DOMAINS]</div>
          <h2 className="display-slab text-[clamp(2.4rem,8vw,5.5rem)]">
            SKILLS
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-2.5 sm:gap-4">
          {CoreSkills.map((skill) => (
            <div
              key={skill.name}
              className="inline-flex items-center gap-2.5 sm:gap-3 border border-hairline bg-paper-white rounded-[20px] px-4 sm:px-6 py-2.5 sm:py-3.5 text-press-ink max-w-full"
            >
              <span className="text-[18px] sm:text-[24px] shrink-0">
                {skill.icon}
              </span>
              <span className="text-[14px] sm:text-[18px] font-medium tracking-[-0.01em] leading-snug">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <SparkleDivider />

      {/* TOOLS & TECHNOLOGIES */}
      <div id="tools" className="space-y-8 sm:space-y-10 scroll-mt-24">
        <div className="space-y-3 text-center">
          <div className="meta-label text-press-ink">[STACK &amp; INFRASTRUCTURE]</div>
          <h2 className="display-slab text-[clamp(2.2rem,7vw,5rem)]">
            TOOLS &amp;
            <br />
            TECHNOLOGIES
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {ToolGroups.map((group) => (
            <div
              key={group.category}
              className="border border-hairline bg-paper-white rounded-[20px] p-5 sm:p-8 space-y-4 sm:space-y-5 min-w-0"
            >
              <h3 className="meta-label text-[13px] sm:text-[14px] text-press-ink border-b border-foil-gray pb-3">
                [{group.category}]
              </h3>
              <div className="flex flex-wrap gap-2.5 sm:gap-3">
                {group.items.map((tool) => (
                  <div
                    key={tool.name}
                    className={`inline-flex items-center gap-2 sm:gap-2.5 rounded-[20px] px-3 sm:px-4 py-2 sm:py-2.5 text-[13px] sm:text-[16px] font-medium text-press-ink border ${
                      tool.learning
                        ? "border-dashed border-hairline bg-transparent opacity-80"
                        : "border-foil-gray bg-newsprint"
                    }`}
                    title={tool.learning ? "Currently Learning" : tool.name}
                  >
                    <span className="text-[18px] sm:text-[22px] shrink-0">
                      {tool.icon}
                    </span>
                    <span>{tool.name}</span>
                    {tool.learning && (
                      <span className="meta-label text-[10px] sm:text-[11px] opacity-70">
                        *
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="meta-label text-center text-press-ink/70 text-[11px] sm:text-[12px]">
          [* CURRENTLY LEARNING — DOCKER, TENSORFLOW, KERAS]
        </p>
      </div>
    </section>
  );
}
