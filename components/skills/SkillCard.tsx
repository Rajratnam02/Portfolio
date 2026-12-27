import type { ReactNode } from "react";

export default function SkillCard({
  name,
  icon,
}: {
  name: string;
  icon: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 border border-press-ink bg-paper-white rounded-[20px] p-6 text-press-ink">
      <span className="text-[28px]">{icon}</span>
      <span className="meta-label text-center">{name}</span>
    </div>
  );
}
