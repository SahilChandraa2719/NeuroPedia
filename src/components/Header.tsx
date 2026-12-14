"use client";

import { useState } from "react";
import Link from "next/link";
import { Bookmark, Menu, Moon, Search, UserRound, X } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  const toggleTheme = () => {
    setDark((current) => !current);
    document.documentElement.classList.toggle("dark");
  };

  const toggleMenu = () => setOpen((current) => !current);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center px-5 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5" aria-label="NeuroPedia home">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-blue-600 shadow-lg shadow-blue-600/20">
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M9.5 3.5c-2 0-3.5 1.5-3.5 3.4v.3A3.7 3.7 0 0 0 3 11c0 1.7 1.1 3.1 2.6 3.6A3.7 3.7 0 0 0 9.5 19c1.2 0 2.2-.6 2.8-1.5V5.2A2.7 2.7 0 0 0 9.5 3.5Z" />
              <path d="M14.5 3.5c2 0 3.5 1.5 3.5 3.4v.3A3.7 3.7 0 0 1 21 11c0 1.7-1.1 3.1-2.6 3.6A3.7 3.7 0 0 1 14.5 19c-1.2 0-2.2-.6-2.8-1.5V5.2a2.7 2.7 0 0 1 2.8-1.7Z" />
              <path d="M6 7.5c1.5.2 2.5 1.2 2.7 2.7M18 7.5c-1.5.2-2.5 1.2-2.7 2.7M6 14.6c1.4-.2 2.3-1.1 2.5-2.4M18 14.6c-1.4-.2-2.3-1.1-2.5-2.4" />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-950 dark:text-white">Neuro<span className="text-blue-600">Pedia</span></span>
        </Link>
        <nav className="ml-10 hidden items-center gap-7 text-sm font-medium text-slate-600 lg:flex dark:text-slate-300">
          <Link href="/categories" className="transition hover:text-blue-600">Explore</Link>
          <Link href="/atlas" className="transition hover:text-blue-600">3D Brain Atlas</Link>
          <Link href="/research" className="transition hover:text-blue-600">Research</Link>
          <Link href="/about" className="transition hover:text-blue-600">About</Link>
        </nav>
        <div className="ml-auto flex items-center gap-1.5">
          <Link href="/search" className="grid h-10 w-10 place-items-center rounded-full text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800" aria-label="Search"><Search className="h-[19px] w-[19px]" /></Link>
          <Link href="/bookmarks" className="hidden h-10 w-10 place-items-center rounded-full text-slate-600 transition hover:bg-slate-100 sm:grid dark:text-slate-300 dark:hover:bg-slate-800" aria-label="Bookmarks"><Bookmark className="h-[19px] w-[19px]" /></Link>
          <button onClick={toggleTheme} className="hidden h-10 w-10 place-items-center rounded-full text-slate-600 transition hover:bg-slate-100 sm:grid dark:text-slate-300 dark:hover:bg-slate-800" aria-label="Toggle theme"><Moon className="h-[18px] w-[18px]" /></button>
          <Link href="/sign-in" className="ml-2 hidden h-10 items-center gap-2 rounded-full border border-slate-200 px-4 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:text-blue-600 sm:flex dark:border-slate-700 dark:text-slate-200"><UserRound className="h-4 w-4" /> Sign in</Link>
          <button onClick={toggleMenu} className="ml-1 grid h-10 w-10 place-items-center rounded-full lg:hidden" aria-label="Menu">{open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-slate-100 px-5 py-4 lg:hidden dark:border-slate-800">
          <div className="flex flex-col gap-3 text-sm font-medium">
            <Link href="/categories" onClick={() => setOpen(false)}>Explore</Link>
            <Link href="/atlas" onClick={() => setOpen(false)}>3D Brain Atlas</Link>
            <Link href="/research" onClick={() => setOpen(false)}>Research</Link>
            <Link href="/about" onClick={() => setOpen(false)}>About</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
