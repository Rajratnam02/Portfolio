export default function About() {
  return (
    <section className="py-6 flex flex-col items-center text-center space-y-6">
      <div className="meta-label">[01-N / INTRODUCTION]</div>
      <p className="max-w-[720px] text-[17px] leading-[1.6] text-press-ink">
        I&apos;m <strong>Rajratnam</strong>, a Computer Science &amp;
        Engineering undergraduate at the Indian Institute of Information
        Technology, Ranchi. I design and build full-stack web applications,
        real-time collaborative tools, and scalable backend systems with a focus
        on{" "}
        <span
          className="inline-block border border-press-ink rounded-[20px] px-3 py-0.5 text-[16px]"
          style={{ fontFamily: "var(--font-rock-salt)" }}
        >
          clarity
        </span>{" "}
        and speed.
      </p>
    </section>
  );
}
