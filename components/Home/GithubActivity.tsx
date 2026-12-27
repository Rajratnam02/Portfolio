"use client";

import { GitHubCalendar } from "react-github-calendar";

const USERNAME = "Rajratnam02";

export default function GithubActivity() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="text-[28px] sm:text-[36px] font-bold tracking-[-0.02em] leading-none uppercase text-press-ink">
          GitHub Activity
        </h3>
        <a
          href={`https://github.com/${USERNAME}`}
          target="_blank"
          rel="noopener noreferrer"
          className="meta-label border border-press-ink bg-paper-white text-press-ink rounded-[20px] px-4 py-2 hover:bg-press-ink hover:text-paper-white transition-colors"
        >
          [VIEW PROFILE ↗]
        </a>
      </div>

      <div className="border border-press-ink bg-paper-white rounded-[20px] p-6 sm:p-8 overflow-x-auto scrollbar-hide">
        <div className="min-w-fit flex justify-center text-press-ink">
          <GitHubCalendar
            username={USERNAME}
            colorScheme="light"
            theme={{
              light: ["#f1f1f1", "#e1e1e1", "#c5c5c5", "#525252", "#121212"],
              dark: ["#f1f1f1", "#e1e1e1", "#c5c5c5", "#525252", "#121212"],
            }}
            blockSize={12}
            blockMargin={4}
            fontSize={12}
          />
        </div>
      </div>
    </div>
  );
}
