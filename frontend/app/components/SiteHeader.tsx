"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Search } from "lucide-react";
import { useTheme } from "../../src/context/ThemeContext";

export default function SiteHeader() {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 h-16 border-b border-[#E5E5E5] bg-white/90 backdrop-blur-md dark:border-[#333] dark:bg-[#0a0a0a]/90">
      <div className="mx-auto flex h-full max-w-[1700px] items-center justify-between gap-4 px-4 lg:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-3 hover:opacity-80">
          <Image src="/refme-logo.svg" alt="" width={28} height={28} className="h-7 w-7" />
          <span className="hidden text-sm font-bold uppercase tracking-widest text-zinc-900 dark:text-zinc-100 sm:block">
            RefMe
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-6 text-sm font-medium text-zinc-500 dark:text-zinc-400 md:flex">
          <Link href="/" className="transition-colors hover:text-black dark:hover:text-white">Topics</Link>
          <Link href="/roadmaps" className="transition-colors hover:text-black dark:hover:text-white">Roadmaps</Link>
          <Link href="/docs" className="transition-colors hover:text-black dark:hover:text-white">Docs</Link>
          <Link href="/resources" className="transition-colors hover:text-black dark:hover:text-white">Resources</Link>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/#ecosystem"
            className="inline-flex items-center gap-2 rounded-full border border-[#E5E5E5] bg-zinc-50 px-3 py-2 text-xs font-semibold text-zinc-600 transition-colors hover:border-[#C699FF]/60 hover:text-zinc-900 dark:border-[#333] dark:bg-[#141414] dark:text-zinc-300 dark:hover:text-white sm:px-4 sm:text-sm"
          >
            <Search size={15} />
            <span className="hidden sm:inline">Browse topics</span>
            <ArrowUpRight size={13} className="hidden sm:inline" />
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={darkMode ? "Switch to light theme" : "Switch to dark theme"}
            className="rounded-full border border-[#E5E5E5] bg-white px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-[#333] dark:bg-[#141414] dark:text-zinc-200 dark:hover:bg-[#1d1d1d] sm:px-4"
          >
            <span className="dark:hidden">Dark</span>
            <span className="hidden dark:inline">Light</span>
          </button>
        </div>
      </div>
    </header>
  );
}
