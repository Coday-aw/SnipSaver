"use client";
import React from "react";
import Link from "next/link";
import { FaCode } from "react-icons/fa";
import { FiGithub, FiHeart } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white/60 dark:bg-[#070b14] py-12 px-4 transition-colors">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-gradient-to-br from-violet-500 to-cyan-500 p-1.5 rounded-lg text-white shadow-md shadow-violet-500/20">
              <FaCode size={16} />
            </div>
            <span className="text-lg font-bold tracking-tight">
              <span className="text-gradient">Snip</span>
              <span className="text-slate-800 dark:text-slate-200">Saver</span>
            </span>
          </Link>
          <p className="text-xs text-slate-500 dark:text-slate-400 text-center md:text-left">
            The modern snippet library engineered for developers.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-600 dark:text-slate-400">
          <a href="#features" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
            Features
          </a>
          <a href="#demo" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
            Live Demo
          </a>
          <a href="#languages" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
            Languages
          </a>
          <a href="#faq" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
            FAQ
          </a>
          <Link href="/dashboard" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
            Dashboard
          </Link>
        </div>

        {/* Tech Stack Info & Copyright */}
        <div className="flex flex-col items-center md:items-end gap-1.5 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-1">
            <span>Powered by Next.js & Supabase</span>
          </div>
          <div>© {new Date().getFullYear()} SnipSaver. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
