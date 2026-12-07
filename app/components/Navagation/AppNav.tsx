"use client";
import { FaCode } from "react-icons/fa";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserButton } from "@clerk/nextjs";
import ModeToggle from "../ModeToggle";
import { useSnippets } from "../context/SnippetContext";
import { CiSearch } from "react-icons/ci";
import { FiPlus } from "react-icons/fi";

const navLinks = [
  { href: "/dashboard", label: "All Snippets" },
  { href: "/bookmark", label: "Bookmarks" },
];

const AppNav = () => {
  const pathname = usePathname();
  const { searchQuery, setSearchQuery } = useSnippets();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/60 dark:border-slate-800/60 bg-white/80 dark:bg-[#080c17]/85 backdrop-blur-xl">
      <div className="max-w-screen-xl mx-auto px-4 h-14 flex items-center gap-4">

        {/* Logo */}
        <Link href="/dashboard" className="flex items-center gap-2.5 shrink-0 group mr-2">
          <div className="bg-gradient-to-br from-violet-500 to-cyan-500 p-1.5 rounded-lg shadow-md shadow-violet-500/25 group-hover:scale-105 transition-transform duration-200">
            <FaCode color="white" size={16} />
          </div>
          <span className="text-sm font-bold tracking-tight hidden sm:block">
            <span className="text-gradient">Snip</span>
            <span className="text-slate-700 dark:text-slate-200"> Saver</span>
          </span>
        </Link>

        {/* Nav links */}
        <nav className="hidden sm:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400"
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Search bar - grows to fill space */}
        <div className="flex-1 max-w-sm mx-auto relative">
          <CiSearch
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
          />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            type="text"
            placeholder="Search snippets..."
            className="w-full pl-9 pr-3 py-1.5 text-sm bg-slate-100 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/50 rounded-lg outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500 dark:text-slate-100 placeholder:text-slate-400 transition-all"
          />
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2 shrink-0 ml-auto">
          <Link
            href="/create"
            className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold rounded-lg transition-all duration-200 ${
              pathname === "/create"
                ? "bg-violet-500 text-white shadow-md shadow-violet-500/30"
                : "bg-gradient-to-r from-violet-500 to-violet-600 text-white hover:from-violet-600 hover:to-violet-700 shadow-md shadow-violet-500/25 hover:shadow-violet-500/40"
            }`}
          >
            <FiPlus size={15} />
            <span className="hidden sm:inline">New</span>
          </Link>
          <div className="hidden sm:block">
            <ModeToggle />
          </div>
          <UserButton />
        </div>
      </div>
    </header>
  );
};

export default AppNav;
