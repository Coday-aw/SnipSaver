"use client";
import React, { useState } from "react";
import {
  SiTypescript,
  SiJavascript,
  SiPython,
  SiGo,
  SiRust,
  SiPostgresql,
  SiHtml5,
  SiCss3,
  SiCplusplus,
  SiDocker,
  SiJson,
  SiMarkdown,
} from "react-icons/si";
import { FaJava, FaPhp } from "react-icons/fa";
import { FiTerminal, FiCheck } from "react-icons/fi";

interface LanguageItem {
  name: string;
  category: string;
  ext: string;
  color: string;
  popular?: boolean;
}

const languages: LanguageItem[] = [
  { name: "TypeScript", category: "Frontend & Fullstack", ext: ".ts, .tsx", color: "#3178c6", popular: true },
  { name: "JavaScript", category: "Web & Node.js", ext: ".js, .jsx", color: "#f7df1e", popular: true },
  { name: "Python", category: "Data & Backend", ext: ".py", color: "#3776ab", popular: true },
  { name: "Go", category: "Cloud & Systems", ext: ".go", color: "#00add8", popular: true },
  { name: "Rust", category: "Systems & WASM", ext: ".rs", color: "#dea584", popular: true },
  { name: "SQL", category: "Databases & Queries", ext: ".sql", color: "#e38c00", popular: true },
  { name: "HTML5 / CSS3", category: "Markup & Styling", ext: ".html, .css", color: "#e34f26" },
  { name: "C++", category: "Low-level & Engines", ext: ".cpp, .hpp", color: "#00599c" },
  { name: "Java", category: "Enterprise & Android", ext: ".java", color: "#f89820" },
  { name: "PHP", category: "Web Applications", ext: ".php", color: "#777bb4" },
  { name: "C#", category: "Enterprise & Desktop", ext: ".cs", color: "#239120" },
  { name: "Docker", category: "Containers", ext: "Dockerfile", color: "#2496ed" },
];

const LanguagesSection = () => {
  const [selectedLang, setSelectedLang] = useState<string>("TypeScript");

  return (
    <section id="languages" className="py-20 px-4 max-w-7xl mx-auto border-t border-slate-200/60 dark:border-slate-800/60">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <span className="text-xs font-bold tracking-wider uppercase text-violet-600 dark:text-violet-400 bg-violet-100 dark:bg-violet-950/60 border border-violet-200 dark:border-violet-800/60 px-3 py-1 rounded-full">
          Polyglot Ready
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold mt-4 tracking-tight text-slate-900 dark:text-white">
          Syntax highlighting for all your stacks
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg mt-3">
          Whether you’re writing frontend React hooks, backend Go services, or complex SQL queries, SnipSaver formats and renders them with precision.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
        {languages.map((lang) => {
          const isSelected = selectedLang === lang.name;
          return (
            <button
              key={lang.name}
              onClick={() => setSelectedLang(lang.name)}
              className={`p-4 rounded-2xl text-left border transition-all duration-200 cursor-pointer flex flex-col justify-between h-28 ${
                isSelected
                  ? "bg-violet-50 dark:bg-violet-950/40 border-violet-500 shadow-md shadow-violet-500/10 scale-[1.02]"
                  : "bg-white/60 dark:bg-slate-900/40 border-slate-200/80 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-white dark:hover:bg-slate-800/50"
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: lang.color }}
                />
                {lang.popular && (
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-violet-100 dark:bg-violet-900/50 text-violet-600 dark:text-violet-400">
                    Hot
                  </span>
                )}
              </div>
              <div>
                <div className="font-semibold text-slate-800 dark:text-slate-200 text-sm">
                  {lang.name}
                </div>
                <div className="text-[11px] font-mono text-slate-400">
                  {lang.ext}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-8 text-center text-xs text-slate-500 dark:text-slate-400">
        + JSON, YAML, Markdown, GraphQL, Swift, Kotlin, and custom plain text formats also supported.
      </div>
    </section>
  );
};

export default LanguagesSection;
