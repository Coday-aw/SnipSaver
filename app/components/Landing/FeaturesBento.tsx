"use client";
import React from "react";
import {
  FiSearch,
  FiBookmark,
  FiTag,
  FiCopy,
  FiZap,
  FiMoon,
  FiCode,
  FiCpu,
  FiShield,
} from "react-icons/fi";
import { FaCode } from "react-icons/fa";

const FeaturesBento = () => {
  return (
    <section id="features" className="py-20 px-4 max-w-7xl mx-auto">
      {/* Section Title */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-bold tracking-wider uppercase text-cyan-600 dark:text-cyan-400 bg-cyan-100 dark:bg-cyan-950/60 border border-cyan-200 dark:border-cyan-800/60 px-3 py-1 rounded-full">
          Supercharged Features
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold mt-4 tracking-tight text-slate-900 dark:text-white">
          Engineered for developer productivity
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg mt-3">
          Everything you need to capture, organize, and retrieve your mission-critical code without breaking your flow state.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Bento 1: Ace Code Editor (Col Span 2) */}
        <div className="md:col-span-2 group rounded-3xl p-8 bg-white/50 dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800/80 shadow-lg hover:shadow-xl hover:border-violet-500/40 transition-all duration-300 relative overflow-hidden">

          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-violet-500/30 mb-6">
            <FaCode size={22} />
          </div>

          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
            Professional Code Editor
          </h3>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-xl mb-6">
            Full Ace integration with syntax highlighting for 15+ languages, auto-indentation, bracket matching, and seamless editing. No clunky textareas.
          </p>

          {/* Mini code mock */}
          <div className="rounded-xl bg-[#090d16] border border-slate-800 p-4 font-mono text-xs text-slate-300 shadow-inner">
            <div className="flex items-center justify-between text-slate-500 text-[11px] pb-2 border-b border-slate-800 mb-3">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                typescript ~ handler.ts
              </span>
              <span className="text-violet-400">JetBrains Mono</span>
            </div>
            <p>
              <span className="text-violet-400">export const</span>{" "}
              <span className="text-cyan-400">fetchUserData</span> ={" "}
              <span className="text-violet-400">async</span> (id:{" "}
              <span className="text-amber-300">string</span>) =&gt; &#123;
            </p>
            <p className="pl-4 text-slate-400">
              <span className="text-violet-400">const</span> res ={" "}
              <span className="text-violet-400">await</span> api.get(
              <span className="text-emerald-300">`/users/$&#123;id&#125;`</span>);
            </p>
            <p className="pl-4">
              <span className="text-violet-400">return</span> res.data;
            </p>
            <p>&#125;;</p>
          </div>
        </div>

        {/* Bento 2: Instant Global Search */}
        <div className="group rounded-3xl p-8 bg-white/50 dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800/80 shadow-lg hover:shadow-xl hover:border-cyan-500/40 transition-all duration-300 relative overflow-hidden flex flex-col justify-between">
          <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />

          <div>
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white flex items-center justify-center shadow-lg shadow-cyan-500/30 mb-6">
              <FiSearch size={22} />
            </div>

            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
              Instant Search
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mb-6">
              Lightning-fast queries across code, descriptions, tags, and languages. Sub-millisecond response times mean never breaking your flow.
            </p>
          </div>

          <div className="p-3 bg-white/70 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-700/60 rounded-xl flex items-center gap-2 text-xs font-mono text-slate-500">
            <FiSearch className="text-violet-500 shrink-0" size={15} />
            <span className="text-slate-800 dark:text-slate-200">#react auth</span>
            <span className="ml-auto text-emerald-500 font-sans font-semibold text-[11px]">
              3 results (0.1ms)
            </span>
          </div>
        </div>

        {/* Bento 3: Smart Tagging + Bookmarks (Merged) */}
        <div className="group rounded-3xl p-8 bg-white/50 dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800/80 shadow-lg hover:shadow-xl hover:border-violet-500/40 transition-all duration-300 relative overflow-hidden">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-fuchsia-500 to-pink-600 text-white flex items-center justify-center shadow-lg shadow-fuchsia-500/30 mb-6">
            <FiTag size={22} />
          </div>

          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
            Smart Organization
          </h3>
          <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4">
            Auto-tag with custom labels, bookmark frequently-used snippets, and filter with one click. Your code, organized exactly how you want it.
          </p>

          <div className="flex flex-wrap gap-1.5">
            {["hooks", "api", "critical", "todo"].map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-full bg-slate-200/70 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 text-xs font-mono"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
        {/* Bento 5: Dark Mode - Full Width */}
         <div className="md:col-span-2 group rounded-3xl p-8 bg-white/50 dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800/80 shadow-lg hover:shadow-xl hover:border-amber-500/40 transition-all duration-300 relative overflow-hidden"> 
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-white flex items-center justify-center shadow-lg shadow-amber-500/30 mb-6">
            <FiMoon size={22} />
          </div>

          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
            Built for Developers. By Developers.
          </h3>
          <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
            Dark mode optimized for night coding. Glassmorphic UI. Zero bloat. Fast. Beautiful. Exactly what a developer needs, nothing more.
          </p>
        </div>
      </div>
    </section>
  );
};

export default FeaturesBento;
