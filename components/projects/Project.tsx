"use client";

import ProjectData from "@/data/ProjectData";
import ProjectCard from "./ProjectCard";
import SparkleDivider from "@/components/editorial/SparkleDivider";

export default function Project() {
  return (
    <section className="max-w-[1440px] mx-auto px-5 sm:px-10 md:px-16 pt-8 pb-12 space-y-12">
      <div className="space-y-4 text-center">
        <div className="meta-label">[SELECTED WORKS / 2026]</div>
        <h2 className="display-slab text-[clamp(2.5rem,7vw,5rem)]">
          PROJECTS
        </h2>
      </div>

      <SparkleDivider />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {ProjectData.map((project) => (
          <ProjectCard
            key={project.id}
            src={project.Image}
            title={project.Name}
            tagline={project.Tagline}
            description={project.Description}
            demoLink={project.DemoLink}
            github={project.Github}
            techStack={project.TechStack}
          />
        ))}
      </div>
    </section>
  );
}
