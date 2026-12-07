"use client";
import React from "react";
import Link from "next/link";
import { FiArrowRight, FiCheckCircle, FiZap, FiTerminal } from "react-icons/fi";
import { useAuth } from "@clerk/nextjs";

const highlights = [
  "Sub-millisecond search",
  "15+ languages supported",
  "Cloud sync included",
  "Free",
];

const HeroSection = () => {
  const { userId } = useAuth();

  return (
    <section className="relative pt-32 pb-8 sm:pt-40 sm:pb-12 text-center px-4 max-w-5xl mx-auto overflow-hidden">
      {/* Background ambient radial gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-r from-violet-600/20 via-cyan-500/15 to-indigo-600/20 blur-[100px] -z-10 pointer-events-none rounded-full" />

      {/* Top announcement badge */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-violet-200/80 dark:border-violet-900/60 bg-white/70 dark:bg-violet-950/30 text-violet-700 dark:text-violet-300 backdrop-blur-md text-xs sm:text-sm font-medium mb-8 shadow-sm">
        <span className="flex h-2 w-2 rounded-full bg-violet-500 animate-ping" />
        <span className="font-semibold text-violet-600 dark:text-violet-400">
          SnipSaver 2.0 is live
        </span>
        <span className="text-slate-300 dark:text-slate-700">•</span>
        <span className="text-slate-600 dark:text-slate-400">
          Supercharged for developers
        </span>
      </div>

      {/* Main hero headline */}
      <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1] mb-6">
        Your code snippets,
        <br />
        <span className="text-gradient">beautifully organized.</span>
      </h1>

      {/* Value proposition subtitle */}
      <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
        Save 10x faster than bookmarking. Search critical code in <span className="font-bold text-violet-600 dark:text-violet-400">milliseconds instead of minutes</span>. Stop digging through closed PRs and old Slack threads — your personal code vault is always one search away.
      </p>

      {/* Dual CTA buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-12">
        <Link
          href={userId ? "/dashboard" : "/sign-up"}
          className="w-full sm:w-auto group relative inline-flex items-center justify-center px-8 py-3.5 text-base font-bold text-white transition-all duration-200 bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 rounded-xl shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:-translate-y-0.5"
        >
          {userId ? "Go to Dashboard" : "Start Saving Code — Free"}
          <FiArrowRight
            size={18}
            className="ml-2 transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>

        <a
          href="#demo"
          className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 text-base font-semibold text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white bg-white/60 dark:bg-slate-900/60 hover:bg-white dark:hover:bg-slate-800/80 border border-slate-200/80 dark:border-slate-800 rounded-xl backdrop-blur-md transition-all duration-200"
        >
          <FiTerminal className="mr-2 text-violet-500" size={17} />
          Explore Interactive Demo
        </a>
      </div>

      {/* Feature trust checkmarks */}
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
        {highlights.map((highlight) => (
          <div key={highlight} className="flex items-center gap-1.5">
            <FiCheckCircle className="text-emerald-500 shrink-0" size={16} />
            <span>{highlight}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
