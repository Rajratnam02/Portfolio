"use client";

import SparkleDivider from "@/components/editorial/SparkleDivider";
import Hero from "./Hero";
import About from "./About";
import LeetcodeActivity from "./LeetcodeActivity";
import GithubActivity from "./GithubActivity";
import Contact from "./Contact";

export default function MainHome() {
  return (
    <div className="w-full">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 md:px-16">
        <Hero />
        <SparkleDivider />
        <About />
      </div>

      <div className="paper-grain w-full border-t border-b border-hairline py-[72px] mt-[72px]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 md:px-16 space-y-[72px]">
          <section className="space-y-8">
            <div className="meta-label text-center">[02-N / LEETCODE ACTIVITY]</div>
            <LeetcodeActivity />
          </section>

          <SparkleDivider />

          <section className="space-y-8">
            <div className="meta-label text-center">[03-N / GITHUB CONTRIBUTIONS]</div>
            <GithubActivity />
          </section>

          <SparkleDivider />

          <section className="space-y-8">
            <div className="meta-label text-center">[04-N / CONTACT &amp; LINKS]</div>
            <Contact />
          </section>
        </div>
      </div>
    </div>
  );
}
