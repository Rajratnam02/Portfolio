"use client";

import type { ReactNode } from "react";

export default function ContactCard({
  link,
  icon,
  name,
}: {
  link: string;
  icon: ReactNode;
  name: string;
}) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2.5 border border-press-ink bg-paper-white text-press-ink rounded-[20px] px-5 py-2.5 text-[15px] font-medium hover:bg-press-ink hover:text-paper-white transition-colors"
    >
      <span className="text-[18px]">{icon}</span>
      <span>{name}</span>
    </a>
  );
}
