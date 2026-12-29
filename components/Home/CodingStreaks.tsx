"use client";

const LEETCODE_PROFILE_URL = "https://leetcode.com/u/Rajratnam02";
const GFG_PROFILE_URL = "https://www.geeksforgeeks.org/user/rajratnam02/";

export default function CodingStreaks() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
      <a
        href={LEETCODE_PROFILE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-hairline bg-paper-white rounded-[20px] p-5 sm:p-8 hover:bg-press-ink hover:text-paper-white transition-colors min-w-0"
      >
        <div className="space-y-1.5 min-w-0">
          <div className="meta-label text-press-ink group-hover:text-paper-white/80">
            [DSA / DAILY STREAK]
          </div>
          <div className="text-[24px] sm:text-[32px] font-bold tracking-[-0.02em] leading-none uppercase text-press-ink group-hover:text-paper-white break-words">
            LeetCode
          </div>
          <p className="text-[14px] text-press-ink/90 group-hover:text-paper-white/90">
            Consistent problem-solving &amp; live submission heatmap below.
          </p>
        </div>
        <span className="meta-label border border-hairline bg-press-ink text-paper-white group-hover:bg-paper-white group-hover:text-press-ink rounded-[20px] px-4 py-2 shrink-0 self-start sm:self-center transition-colors">
          [PROFILE ↗]
        </span>
      </a>

      <a
        href={GFG_PROFILE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-hairline bg-paper-white rounded-[20px] p-5 sm:p-8 hover:bg-press-ink hover:text-paper-white transition-colors min-w-0"
      >
        <div className="space-y-1.5 min-w-0">
          <div className="meta-label text-press-ink group-hover:text-paper-white/80">
            [GFG / POTD STREAK]
          </div>
          <div className="text-[24px] sm:text-[32px] font-bold tracking-[-0.02em] leading-none uppercase text-press-ink group-hover:text-paper-white break-words">
            GeeksforGeeks
          </div>
          <p className="text-[14px] text-press-ink/90 group-hover:text-paper-white/90">
            Daily Problem of the Day (POTD) streak &amp; CS fundamentals.
          </p>
        </div>
        <span className="meta-label border border-hairline bg-press-ink text-paper-white group-hover:bg-paper-white group-hover:text-press-ink rounded-[20px] px-4 py-2 shrink-0 self-start sm:self-center transition-colors">
          [PROFILE ↗]
        </span>
      </a>
    </div>
  );
}
