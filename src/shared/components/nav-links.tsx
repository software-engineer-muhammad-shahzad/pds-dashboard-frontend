"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" },
  { href: "/website", label: "Website management", icon: "M3 12h18M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M12 3c-5 5-5 13 0 18 5-5 5-13 0-18" },
];

// Mirrors the website's own menu. Each key is a Website management section.
const websiteMenu = [
  { title: "What we do", items: [["servicesPage", "Services page"], ["services", "Services"]] },
  { title: "About", items: [["about", "About page"], ["aboutPages", "About sub-pages"], ["team", "Leadership"]] },
  { title: "More", items: [["industriesPage", "Industries page"], ["industries", "Industries"], ["approachPage", "How we work page"], ["approach", "Ways to work"], ["steps", "Process steps"], ["faqPage", "FAQ page"], ["faq", "FAQ questions"], ["contact", "Contact page"]] },
  { title: "Site-wide", items: [["settings", "Company & footer"], ["menu", "Menu & submenus"], ["cta", "Contact banners"], ["detailPages", "Detail page headings"]] },
];

function WebsiteSubmenu({ pathname, onNavigate }: NavProps & { pathname?: string }) {
  const section = pathname?.split("/")[2];

  return (
    <div className="ml-5 mt-1 border-l border-white/10 pl-2">
      <Link
        href="/website/home"
        onClick={onNavigate}
        aria-current={section === "home" ? "page" : undefined}
        className="block rounded-lg px-3 py-2 text-sm font-semibold text-white/70 hover:bg-white/10 hover:text-white aria-[current=page]:bg-white/10 aria-[current=page]:text-gold-light"
      >
        Home
      </Link>
      {websiteMenu.map((group) => (
        <details key={group.title} open={group.items.some(([key]) => key === section) || undefined}>
          <summary className="cursor-pointer rounded-lg px-3 py-2 text-sm font-semibold text-white/70 hover:bg-white/10 hover:text-white">
            {group.title}
          </summary>
          <ul className="ml-3 space-y-0.5 pb-1">
            {group.items.map(([key, label]) => (
              <li key={key}>
                <Link
                  href={`/website/${key}`}
                  onClick={onNavigate}
                  aria-current={section === key ? "page" : undefined}
                  className="block rounded-lg px-3 py-1.5 text-sm text-white/60 hover:bg-white/10 hover:text-white aria-[current=page]:font-semibold aria-[current=page]:text-gold-light"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  );
}

type NavProps = { onNavigate?: () => void };

/** usePathname suspends on dynamic routes, so render NavList as the fallback. */
export function ActiveNavLinks({ onNavigate }: NavProps) {
  return <NavList pathname={usePathname()} onNavigate={onNavigate} />;
}

export function NavList({ pathname, onNavigate }: NavProps & { pathname?: string }) {
  // Pages inside Website management keep its tab highlighted.
  const current = pathname?.startsWith("/website") ? "/website" : pathname;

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
          {link.href === "/website" && <WebsiteSubmenu pathname={pathname} onNavigate={onNavigate} />}
        </li>
      ))}
    </ul>
  );
}
