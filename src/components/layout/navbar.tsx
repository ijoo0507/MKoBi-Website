"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { navItems, siteConfig } from "@/data/site";

type ThemeMode = "light" | "dark" | "system";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [themeRevision, setThemeRevision] = useState(0);

  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const readThemeMode = (): ThemeMode => {
    if (!mounted) return "system";
    const saved = localStorage.getItem("theme-mode");
    return saved === "light" || saved === "dark" || saved === "system"
      ? saved
      : "system";
  };

  const themeMode = readThemeMode();
  const isDark =
    mounted &&
    typeof document !== "undefined" &&
    document.documentElement.classList.contains("dark");

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const handleSystemChange = (e: MediaQueryListEvent) => {
      const currentMode =
        (localStorage.getItem("theme-mode") as ThemeMode | null) ?? "system";

      if (currentMode === "system") {
        document.documentElement.classList.toggle("dark", e.matches);
        setThemeRevision((value) => value + 1);
      }
    };

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    mediaQuery.addEventListener("change", handleSystemChange);
    window.addEventListener("keydown", handleKey);

    return () => {
      mediaQuery.removeEventListener("change", handleSystemChange);
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  const cycleTheme = () => {
    const currentMode = readThemeMode();
    const nextMode: ThemeMode =
      currentMode === "system"
        ? "dark"
        : currentMode === "dark"
          ? "light"
          : "system";

    localStorage.setItem("theme-mode", nextMode);

    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const dark = nextMode === "system" ? prefersDark : nextMode === "dark";

    document.documentElement.classList.toggle("dark", dark);
    setThemeRevision((value) => value + 1);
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

  const themeLabel =
    themeMode === "system"
      ? "Theme: system (click for dark)"
      : themeMode === "dark"
        ? "Theme: dark (click for light)"
        : "Theme: light (click for system)";

  const themeButton = (extra: string) => (
    <button
      type="button"
      onClick={cycleTheme}
      className={`inline-flex items-center justify-center rounded-md border border-[var(--border)] text-[var(--muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--foreground)] ${extra}`}
      aria-label={themeLabel}
      title={themeLabel}
    >
      {icon}
    </button>
  );

  return (
    <header
      className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/90 backdrop-blur"
      data-theme-revision={themeRevision}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="flex items-center"
          onClick={() => setOpen(false)}
          aria-label={`${siteConfig.shortName} home`}
        >
          <Image
            src="/images/brand/mkobi-logo.png"
            alt=""
            width={720}
            height={180}
            priority
            className="h-6 w-auto dark:hidden sm:h-7"
          />
          <Image
            src="/images/brand/mkobi-logo-white.png"
            alt=""
            width={720}
            height={180}
            priority
            className="hidden h-6 w-auto dark:block sm:h-7"
          />
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          <nav aria-label="Main" className="flex items-center gap-6">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-1 text-sm transition ${
                    active
                      ? "font-semibold text-[var(--foreground)] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-[var(--maize)]"
                      : "text-[var(--muted)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {themeButton("h-9 w-9")}

          <Link
            href="/apply"
            className="inline-flex h-9 items-center rounded-md bg-[var(--button-primary-bg)] px-4 text-sm font-semibold text-[var(--button-primary-text)] transition hover:opacity-90"
          >
            Join MKoBi
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          {themeButton("h-11 w-11")}

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex h-11 items-center rounded-md border border-[var(--border)] px-4 text-sm font-medium text-[var(--foreground)]"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="border-t border-[var(--border)] bg-[var(--background)] md:hidden"
        >
          <nav
            aria-label="Main"
            className="mx-auto flex max-w-6xl flex-col px-4 py-3 sm:px-8"
          >
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-md px-3 py-3 text-base transition ${
                    active
                      ? "bg-[var(--surface-2)] font-semibold text-[var(--foreground)]"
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
