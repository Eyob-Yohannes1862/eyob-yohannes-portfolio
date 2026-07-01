"use client";

import Link from "next/link";
import { useState } from "react";
import { navItems, siteConfig } from "@/config/site";
import { ThemeToggle } from "@/components/theme-toggle";

export function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/92 backdrop-blur dark:border-white/10 dark:bg-[#101826]/92">
      <nav className="container-page flex min-h-16 items-center justify-between gap-4" aria-label="Main navigation">
        <Link className="focus-ring rounded-sm text-sm font-semibold text-ink dark:text-white" href="/">
          Eyob Yohannes
        </Link>
        <div className="hidden items-center gap-5 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} className="focus-ring rounded-sm text-sm text-muted transition hover:text-ink dark:text-slate-300 dark:hover:text-white" href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
        <div className="hidden items-center gap-3 lg:flex">
          <span className="rounded-full border border-teal/25 bg-teal/10 px-3 py-1 text-xs font-medium text-teal">{siteConfig.shortAvailability}</span>
          <ThemeToggle />
        </div>
        <button className="focus-ring rounded-md border border-line px-3 py-2 text-sm lg:hidden dark:border-white/15" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-menu">
          Menu
        </button>
      </nav>
      {open ? (
        <div id="mobile-menu" className="container-page border-t border-line py-4 lg:hidden dark:border-white/10">
          <div className="grid gap-3">
            {navItems.map((item) => (
              <Link key={item.href} className="focus-ring rounded-md py-2 text-sm font-medium text-ink dark:text-white" href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <span className="mt-2 text-xs text-teal">{siteConfig.shortAvailability}</span>
            <div className="pt-2">
              <ThemeToggle />
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
