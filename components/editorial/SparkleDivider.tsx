import React from "react";

export default function SparkleDivider() {
  return (
    <div
      className="flex items-center justify-center gap-12 sm:gap-[72px] py-10"
      aria-hidden="true"
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <svg
          key={i}
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-press-ink shrink-0"
        >
          <path
            d="M12 0C12.8 7.6 16.4 11.2 24 12C16.4 12.8 12.8 16.4 12 24C11.2 16.4 7.6 12.8 0 12C7.6 11.2 11.2 7.6 12 0Z"
            fill="currentColor"
          />
        </svg>
      ))}
    </div>
  );
}
