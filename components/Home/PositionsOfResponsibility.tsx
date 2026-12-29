"use client";

const POSITIONS = [
  {
    index: "01",
    role: "Training and Placement Cell Coordinator",
    org: "IIIT Ranchi",
    summary:
      "Coordinating campus placement drives, recruiter outreach, and student interview readiness across the institute.",
  },
  {
    index: "02",
    role: "Student Coordinator — Newsletter Team",
    org: "IIIT Ranchi",
    summary:
      "Leading editorial curation, writing, and publishing for the institute newsletter covering campus events and achievements.",
  },
];

export default function PositionsOfResponsibility() {
  return (
    <section id="por" className="max-w-[1440px] mx-auto px-5 sm:px-10 md:px-16 py-6 space-y-10">
      <div className="space-y-3 text-center">
        <div className="meta-label text-press-ink">[LEADERSHIP / IIIT RANCHI]</div>
        <h2 className="display-slab text-[clamp(2.2rem,6vw,4.5rem)]">
          POSITIONS OF
          <br />
          RESPONSIBILITY
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {POSITIONS.map((item) => (
          <article
            key={item.index}
            className="border border-press-ink bg-paper-white rounded-[20px] p-6 sm:p-8 flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="meta-label text-press-ink/70">[{item.index} / {item.org}]</div>
              <h3 className="text-[24px] sm:text-[28px] font-bold tracking-[-0.02em] leading-[1.15] uppercase text-press-ink">
                {item.role}
              </h3>
              <p className="text-[15px] leading-[1.6] text-press-ink/85">
                {item.summary}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
