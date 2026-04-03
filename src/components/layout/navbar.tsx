"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navItems, siteConfig } from "@/data/site";

type ThemeMode = "light" | "dark" | "system";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [themeMode, setThemeMode] = useState<ThemeMode>("system");
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setMounted(true);

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const applyTheme = (mode: ThemeMode) => {
      const dark = mode === "system" ? mediaQuery.matches : mode === "dark";
      document.documentElement.classList.toggle("dark", dark);
      setIsDark(dark);
      setThemeMode(mode);
    };

    const saved = localStorage.getItem("theme-mode") as ThemeMode | null;
    const initialMode: ThemeMode =
      saved === "light" || saved === "dark" || saved === "system"
        ? saved
        : "system";

    applyTheme(initialMode);

    const handleSystemChange = (e: MediaQueryListEvent) => {
      const currentMode =
        (localStorage.getItem("theme-mode") as ThemeMode | null) ?? "system";

      if (currentMode === "system") {
        document.documentElement.classList.toggle("dark", e.matches);
        setIsDark(e.matches);
        setThemeMode("system");
      }
    };

    mediaQuery.addEventListener("change", handleSystemChange);

    return () => {
      mediaQuery.removeEventListener("change", handleSystemChange);
    };
  }, []);

  const cycleTheme = () => {
    const nextMode: ThemeMode =
      themeMode === "system" ? "dark" : themeMode === "dark" ? "light" : "system";

    localStorage.setItem("theme-mode", nextMode);

    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const dark = nextMode === "system" ? prefersDark : nextMode === "dark";

    document.documentElement.classList.toggle("dark", dark);
    setThemeMode(nextMode);
    setIsDark(dark);
  };

  const icon =
    themeMode === "system" ? (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-4 w-4"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M8 19v2M16 19v2M9 9h6M9 13h6" strokeLinecap="round" />
      </svg>
    ) : isDark ? (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-4 w-4"
      >
        <path
          d="M12 3v2.25M12 18.75V21M3 12h2.25M18.75 12H21M5.64 5.64l1.59 1.59M16.77 16.77l1.59 1.59M5.64 18.36l1.59-1.59M16.77 7.23l1.59-1.59M15.75 12A3.75 3.75 0 1 1 12 8.25 3.75 3.75 0 0 1 15.75 12Z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ) : (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M21 12.79A9 9 0 0 1 11.21 3c0-.34.02-.67.06-1A1 1 0 0 0 10 1a10 10 0 1 0 10 10 1 1 0 0 0-1.27-.96c-.33.04-.66.06-1 .06A9 9 0 0 1 21 12.79Z" />
      </svg>
    );

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <span className="text-lg font-semibold tracking-tight sm:text-xl">
            {siteConfig.shortName}
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <nav className="flex items-center gap-8">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm transition ${
                    active
                      ? "font-medium text-[var(--foreground)]"
                      : "text-[var(--muted)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {mounted ? (
            <div className="group relative">
              <button
                type="button"
                onClick={cycleTheme}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--foreground)]"
                aria-label="Toggle theme"
              >
                {icon}
              </button>

              <div className="pointer-events-none absolute left-1/2 top-full z-20 mt-2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs text-[var(--muted)] opacity-0 shadow-sm backdrop-blur-sm transition group-hover:opacity-100 group-focus-within:opacity-100">
                {themeMode === "system"
                  ? "Using system theme"
                  : themeMode === "dark"
                  ? "Using dark mode"
                  : "Using light mode"}
              </div>
            </div>
          ) : null}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          {mounted ? (
            <button
              type="button"
              onClick={cycleTheme}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--foreground)]"
              aria-label="Toggle theme"
            >
              {icon}
            </button>
          ) : null}

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex rounded-lg border border-[var(--border)] px-3 py-2 text-sm text-[var(--foreground)]"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            Menu
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-[var(--border)] bg-[var(--background)] md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-6 py-4 sm:px-8 lg:px-10">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3 py-3 text-sm transition ${
                    active
                      ? "bg-[var(--surface-2)] font-medium text-[var(--foreground)]"
                      : "text-[var(--muted)] hover:bg-[var(--surface-2)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      ) : null}
    </header>
  );
}