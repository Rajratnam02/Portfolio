"use client";

import Image from "next/image";

interface ProjectCardProps {
  src: string;
  title: string;
  tagline: string;
  description: string;
  demoLink: string;
  github: string;
  techStack: string[];
}

export default function ProjectCard({
  src,
  title,
  tagline,
  description,
  demoLink,
  github,
  techStack,
}: ProjectCardProps) {
  return (
    <article className="flex flex-col border border-press-ink bg-paper-white rounded-[20px] overflow-hidden">
      <div className="relative w-full h-52 border-b border-press-ink bg-newsprint">
        <Image
          src={src}
          alt={title}
          fill
          className="object-cover grayscale"
        />
      </div>

      <div className="flex flex-col flex-1 p-6 sm:p-8 space-y-4">
        <div className="space-y-1">
          <h3 className="text-[28px] font-bold tracking-[-0.02em] leading-[1.1] uppercase">
            {title}
          </h3>
          <p className="meta-label text-press-ink/80">{tagline}</p>
        </div>

        <p className="text-[15px] leading-[1.5] text-press-ink flex-1">
          {description}
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="meta-label text-[11px] border border-foil-gray rounded-[20px] px-2.5 py-1 bg-newsprint"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3 pt-4 border-t border-foil-gray">
          <a
            href={demoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[13px] tracking-[0.04em] uppercase border border-press-ink bg-press-ink text-paper-white rounded-[20px] px-4 py-2 hover:bg-paper-white hover:text-press-ink transition-colors"
          >
            [LIVE ↗]
          </a>
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[13px] tracking-[0.04em] uppercase border border-press-ink bg-paper-white text-press-ink rounded-[20px] px-4 py-2 hover:bg-press-ink hover:text-paper-white transition-colors"
          >
            [SOURCE ↗]
          </a>
        </div>
      </div>
    </article>
  );
}
