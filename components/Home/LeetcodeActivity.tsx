"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { ActivityCalendar } from "react-activity-calendar";

interface LeetCodeActivityItem {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface LeetCodeData {
  activity: LeetCodeActivityItem[];
  stats: {
    totalSolved: number;
    easySolved: number;
    mediumSolved: number;
    hardSolved: number;
    ranking: number;
  };
}

const USERNAME = "Rajratnam02";

export default function LeetcodeActivity() {
  const [data, setData] = useState<LeetCodeData | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    axios
      .get<LeetCodeData>("/api/leetcode")
      .then((res) => setData(res.data))
      .catch(() => setError(true));
  }, []);

  if (error) {
    return (
      <div className="border-2 border-press-ink bg-paper-white rounded-[20px] p-8 text-center meta-label text-press-ink">
        [UNABLE TO LOAD LEETCODE ACTIVITY]
      </div>
    );
  }

  if (!data) {
    return (
      <div className="border-2 border-press-ink bg-paper-white rounded-[20px] p-8 text-center meta-label text-press-ink">
        [LOADING LEETCODE ACTIVITY...]
      </div>
    );
  }

  const statItems = [
    { label: "PROBLEMS SOLVED", value: data.stats.totalSolved },
    { label: "EASY", value: data.stats.easySolved },
    { label: "MEDIUM", value: data.stats.mediumSolved },
    { label: "HARD", value: data.stats.hardSolved },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="text-[28px] sm:text-[36px] font-bold tracking-[-0.02em] leading-none uppercase text-press-ink">
          LeetCode Activity
        </h3>
        <a
          href={`https://leetcode.com/u/${USERNAME}`}
          target="_blank"
          rel="noopener noreferrer"
          className="meta-label border border-press-ink bg-paper-white text-press-ink rounded-[20px] px-4 py-2 hover:bg-press-ink hover:text-paper-white transition-colors"
        >
          [VIEW PROFILE ↗]
        </a>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statItems.map((item) => (
          <div
            key={item.label}
            className="border-2 border-press-ink bg-paper-white rounded-[20px] p-6"
          >
            <div className="text-[36px] sm:text-[42px] font-bold tracking-[-0.03em] leading-none text-press-ink">
              {item.value}
            </div>
            <div className="meta-label mt-2 text-press-ink">
              {item.label}
            </div>
          </div>
        ))}
      </div>

      <div className="border-2 border-press-ink bg-paper-white rounded-[20px] p-6 sm:p-8 overflow-x-auto scrollbar-hide">
        <div className="flex items-center justify-between gap-4 mb-6">
          <span className="meta-label text-press-ink">SUBMISSION ACTIVITY</span>
        </div>
        <div className="min-w-fit flex justify-center text-press-ink">
          <ActivityCalendar
            data={data.activity}
            colorScheme="light"
            theme={{
              light: ["#e5e5e5", "#a3a3a3", "#666666", "#333333", "#121212"],
              dark: ["#e5e5e5", "#a3a3a3", "#666666", "#333333", "#121212"],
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
