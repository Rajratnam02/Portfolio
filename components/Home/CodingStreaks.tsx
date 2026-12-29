"use client";

const LEETCODE_PROFILE_URL = "https://leetcode.com/u/Rajratnam02";
const GFG_PROFILE_URL = "https://www.geeksforgeeks.org/user/rajratnam02/";

export default function CodingStreaks() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <a
        href={LEETCODE_PROFILE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between gap-4 border-2 border-press-ink bg-paper-white rounded-[20px] p-6 sm:p-8 hover:bg-press-ink hover:text-paper-white transition-colors"
      >
        <div className="space-y-1.5">
          <div className="meta-label text-press-ink group-hover:text-paper-white/80">
            [DSA / DAILY STREAK]
          </div>
          <div className="text-[28px] sm:text-[32px] font-bold tracking-[-0.02em] leading-none uppercase text-press-ink group-hover:text-paper-white">
            LeetCode
          </div>
          <p className="text-[14px] text-press-ink/90 group-hover:text-paper-white/90">
            Consistent problem-solving &amp; live submission heatmap below.
          </p>
        </div>
        <span className="meta-label border border-press-ink bg-press-ink text-paper-white group-hover:bg-paper-white group-hover:text-press-ink rounded-[20px] px-4 py-2 shrink-0 transition-colors">
          [PROFILE ↗]
        </span>
      </a>

      <a
        href={GFG_PROFILE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between gap-4 border-2 border-press-ink bg-paper-white rounded-[20px] p-6 sm:p-8 hover:bg-press-ink hover:text-paper-white transition-colors"
      >
        <div className="space-y-1.5">
          <div className="meta-label text-press-ink group-hover:text-paper-white/80">
            [GFG / POTD STREAK]
          </div>
          <div className="text-[28px] sm:text-[32px] font-bold tracking-[-0.02em] leading-none uppercase text-press-ink group-hover:text-paper-white">
            GeeksforGeeks
          </div>
          <p className="text-[14px] text-press-ink/90 group-hover:text-paper-white/90">
            Daily Problem of the Day (POTD) streak &amp; CS fundamentals.
          </p>
        </div>
        <span className="meta-label border border-press-ink bg-press-ink text-paper-white group-hover:bg-paper-white group-hover:text-press-ink rounded-[20px] px-4 py-2 shrink-0 transition-colors">
          [PROFILE ↗]
        </span>
      </a>
    </div>
  );
}
