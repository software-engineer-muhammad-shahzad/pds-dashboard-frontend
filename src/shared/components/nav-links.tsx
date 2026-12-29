"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" },
  { href: "/website", label: "Website", icon: "M3 12h18M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M12 3c-5 5-5 13 0 18 5-5 5-13 0-18" },
  { href: "/content", label: "All content", icon: "M4 6h16M4 12h16M4 18h10" },
  { href: "/content/new", label: "Upload content", icon: "M12 16V4m0 0L7 9m5-5 5 5M4 16v4h16v-4" },
];

type NavProps = { onNavigate?: () => void };

/** usePathname suspends on dynamic routes, so render NavList as the fallback. */
export function ActiveNavLinks({ onNavigate }: NavProps) {
  return <NavList pathname={usePathname()} onNavigate={onNavigate} />;
}

export function NavList({ pathname, onNavigate }: NavProps & { pathname?: string }) {
  // The edit page has no link of its own, so it highlights the content list.
  const current = pathname?.startsWith("/website") ? "/website" : pathname?.endsWith("/edit") ? "/content" : pathname;

  return (
    <ul className="space-y-1">
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            onClick={onNavigate}
            aria-current={current === link.href ? "page" : undefined}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white aria-[current=page]:bg-gold aria-[current=page]:text-navy"
          >
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-5"
            >
              <path d={link.icon} />
            </svg>
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
