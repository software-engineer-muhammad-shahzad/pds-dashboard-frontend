"use client";

import { usePathname } from "next/navigation";
import { Suspense, type ReactNode } from "react";

function sectionName(pathname: string) {
  if (pathname === "/dashboard") return "Dashboard";
  if (pathname.startsWith("/website")) return "Website";
  if (pathname === "/content") return "All content";
  if (pathname === "/content/new") return "Upload content";
  if (pathname.endsWith("/edit")) return "Edit content";
  return "Admin";
}

function CurrentSection() {
  return <>{sectionName(usePathname())}</>;
}

type Props = { actions: ReactNode; onMenuClick: () => void };

export function Navbar({ actions, onMenuClick }: Props) {
  return (
    <header className="sticky top-3 z-20 mx-3 mt-3 flex h-16 items-center gap-3 rounded-full border border-border bg-surface pl-4 pr-3 shadow-lg sm:mx-4 sm:pl-6">
      <button
        type="button"
        aria-label="Open menu"
        onClick={onMenuClick}
        className="rounded-lg p-2 hover:bg-background lg:hidden"
      >
        <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-6">
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      <p className="min-w-0 truncate text-sm text-muted">
        <span className="hidden sm:inline">Admin / </span>
        <span className="font-semibold text-foreground">
          <Suspense fallback="Admin">
            <CurrentSection />
          </Suspense>
        </span>
      </p>

      <div className="ml-auto">{actions}</div>
    </header>
  );
}
