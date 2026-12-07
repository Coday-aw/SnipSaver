"use client";
import React, { useState } from "react";
import { FiCopy, FiCheck, FiBookmark, FiSearch, FiTerminal, FiZap } from "react-icons/fi";
import { FaCode } from "react-icons/fa";
import SyntaxHighlighter from "react-syntax-highlighter";
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";

interface SnippetDemo {
  id: string;
  filename: string;
  title: string;
  language: string;
  tags: string[];
  code: string;
}

const snippets: SnippetDemo[] = [
  {
    id: "ts-1",
    filename: "useDebounce.ts",
    title: "React Debounced Value Hook",
    language: "typescript",
    tags: ["react", "hooks", "frontend"],
    code: `import { useState, useEffect } from "react";

export function useDebounce<T>(value: T, delay: number = 300): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}`,
  },
  {
    id: "go-1",
    filename: "rate_limiter.go",
    title: "Token Bucket Rate Limiter",
    language: "golang",
    tags: ["backend", "concurrency", "go"],
    code: `package middleware

import (
    "golang.org/x/time/rate"
    "net/http"
)

var limiter = rate.NewLimiter(10, 30) // 10 req/s, burst of 30

func RateLimit(next http.Handler) http.Handler {
    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        if !limiter.Allow() {
            http.Error(w, "Too Many Requests", http.StatusTooManyRequests)
            return
        }
        next.ServeHTTP(w, r)
    })
}`,
  },
  {
    id: "py-1",
    filename: "cache_decorator.py",
    title: "Redis TTL Cache Decorator",
    language: "python",
    tags: ["redis", "python", "cache"],
    code: `import functools
import json
from redis import Redis

r = Redis(host="localhost", port=6379, db=0)

def cached(ttl_seconds: int = 300):
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            key = f"{func.__name__}:{json.dumps(args)}:{json.dumps(kwargs)}"
            if val := r.get(key):
                return json.loads(val)
            result = func(*args, **kwargs)
            r.setex(key, ttl_seconds, json.dumps(result))
            return result
        return wrapper
    return decorator`,
  },
  {
    id: "sql-1",
    filename: "analytics.sql",
    title: "Monthly Cohort Retention Analysis",
    language: "sql",
    tags: ["postgresql", "analytics", "sql"],
    code: `WITH cohorts AS (
  SELECT 
    user_id,
    DATE_TRUNC('month', MIN(created_at)) AS cohort_month
  FROM events
  GROUP BY user_id
)
SELECT 
  c.cohort_month,
  COUNT(DISTINCT e.user_id) AS active_users,
  ROUND(
    COUNT(DISTINCT e.user_id)::NUMERIC / 
    COUNT(DISTINCT c.user_id) * 100, 1
  ) AS retention_pct
FROM cohorts c
JOIN events e ON c.user_id = e.user_id
GROUP BY c.cohort_month
ORDER BY c.cohort_month DESC;`,
  },
];

const InteractiveDemo = () => {
  const [activeTab, setActiveTab] = useState<string>("ts-1");
  const [copied, setCopied] = useState<boolean>(false);
  const [bookmarked, setBookmarked] = useState<boolean>(true);
  const [searchSim, setSearchSim] = useState<string>("");

  const currentSnippet = snippets.find((s) => s.id === activeTab) || snippets[0];

  const handleCopy = () => {
    navigator.clipboard.writeText(currentSnippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="demo" className="relative w-full max-w-5xl mx-auto px-4 pt-10 pb-16">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-gradient-to-tr from-violet-600/15 via-cyan-500/15 to-pink-500/10 blur-3xl -z-10 pointer-events-none rounded-full" />

      {/* Header text for demo */}
      <div className="text-center mb-8">
        <span className="text-xs font-bold tracking-wider uppercase text-violet-600 dark:text-violet-400 bg-violet-100 dark:bg-violet-950/70 border border-violet-200 dark:border-violet-800/60 px-3 py-1 rounded-full">
          Interactive Live Preview
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold mt-3 tracking-tight text-slate-900 dark:text-slate-100">
          Try it right here in your browser
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-2 max-w-lg mx-auto">
          Switch tabs, test 1-click clipboard copy, and preview how your snippets look in our clean editor.
        </p>
      </div>

      {/* Main Code Window Frame */}
      <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-[#0d121f] text-slate-100 shadow-2xl shadow-violet-950/20 overflow-hidden">
        {/* macOS Traffic Lights + Window Bar */}
        <div className="bg-[#090d16] border-b border-slate-800/80 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#ff5f56] inline-block shadow-sm shadow-red-500/30" />
            <span className="w-3 h-3 rounded-full bg-[#ffbd2e] inline-block shadow-sm shadow-amber-500/30" />
            <span className="w-3 h-3 rounded-full bg-[#27c93f] inline-block shadow-sm shadow-green-500/30" />
            <span className="ml-3 text-xs font-mono text-slate-400 flex items-center gap-1.5">
              <FiTerminal size={12} className="text-violet-400" />
              snip-saver ~ {currentSnippet.title}
            </span>
          </div>

          {/* Quick simulated search input */}
          <div className="hidden sm:flex items-center relative">
            <FiSearch size={13} className="absolute left-2.5 text-slate-500 pointer-events-none" />
            <input
              type="text"
              value={searchSim}
              onChange={(e) => setSearchSim(e.target.value)}
              placeholder="Search in snippet..."
              className="pl-7 pr-2.5 py-1 text-xs bg-slate-800/50 border border-slate-700/60 rounded-md text-slate-200 placeholder:text-slate-500 outline-none focus:border-violet-500 w-44 transition-all"
            />
          </div>
        </div>

        {/* Tab Strip */}
        <div className="bg-[#0c101c] border-b border-slate-800/60 flex items-center overflow-x-auto no-scrollbar px-2 pt-2 gap-1">
          {snippets.map((snip) => {
            const isActive = snip.id === activeTab;
            return (
              <button
                key={snip.id}
                onClick={() => {
                  setActiveTab(snip.id);
                  setCopied(false);
                }}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-t-lg text-xs font-mono font-medium transition-all cursor-pointer shrink-0 ${
                  isActive
                    ? "bg-[#111726] text-violet-300 border-t-2 border-violet-500"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
                }`}
              >
                <span>{snip.filename}</span>
              </button>
            );
          })}
        </div>

        {/* Snippet Header inside editor */}
        <div className="px-5 py-3.5 bg-[#111726]/60 border-b border-slate-800/50 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-slate-200">
              {currentSnippet.title}
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-violet-500/10 text-violet-400 border border-violet-500/20 capitalize">
              {currentSnippet.language}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Bookmark button */}
            <button
              onClick={() => setBookmarked(!bookmarked)}
              className={`p-2 rounded-lg text-xs border transition-all cursor-pointer flex items-center gap-1.5 ${
                bookmarked
                  ? "bg-violet-500/20 border-violet-500/40 text-violet-400"
                  : "bg-slate-800/50 border-slate-700/60 text-slate-400 hover:text-slate-200"
              }`}
              title="Bookmark snippet"
            >
              <FiBookmark
                size={14}
                className={bookmarked ? "fill-violet-400" : ""}
              />
              <span className="hidden sm:inline">
                {bookmarked ? "Bookmarked" : "Bookmark"}
              </span>
            </button>

            {/* Copy button */}
            <button
              onClick={handleCopy}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                copied
                  ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-400"
                  : "bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 border-transparent text-white shadow-md shadow-violet-500/20"
              }`}
            >
              {copied ? (
                <>
                  <FiCheck size={14} />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <FiCopy size={14} />
                  <span>Copy Code</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Code Content with Line Numbers */}
        <div className="p-4 sm:p-6 overflow-x-auto font-mono text-xs sm:text-sm leading-relaxed bg-[#0d121f]">
          <SyntaxHighlighter
            language={currentSnippet.language}
            style={{
              ...atomOneDark,
              "hljs-keyword": { color: "#c084fc" },
              "hljs-title": { color: "#22d3ee" },
              "hljs-built_in": { color: "#22d3ee" },
              "hljs-string": { color: "#6ee7b7" },
              "hljs-type": { color: "#fcd34d" },
              "hljs-comment": { color: "#64748b", fontStyle: "italic" },
            }}
            showLineNumbers
            wrapLines
            lineProps={{ className: "hover:bg-slate-800/30 rounded transition-colors" }}
            customStyle={{
              margin: 0,
              padding: 0,
              background: "transparent",
              color: "#e2e8f0",
              fontFamily: "inherit",
              fontSize: "inherit",
              lineHeight: "inherit",
              overflow: "visible",
            }}
            lineNumberStyle={{
              minWidth: "2em",
              paddingRight: "1em",
              color: "#475569",
              userSelect: "none",
            }}
          >
            {currentSnippet.code}
          </SyntaxHighlighter>
        </div>

        {/* Bottom meta bar */}
        <div className="px-5 py-3 bg-[#0a0e18] border-t border-slate-800/80 flex flex-wrap items-center justify-between text-xs text-slate-400 gap-2">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-slate-500 mr-1">Tags:</span>
            {currentSnippet.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-md bg-slate-800/80 border border-slate-700/60 text-slate-300 text-[11px] font-mono"
              >
                #{tag}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-4 text-slate-500 text-[11px]">
            <span>Cloud synced</span>
            <span>•</span>
            <span className="text-emerald-400">● Live Preview Active</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveDemo;
