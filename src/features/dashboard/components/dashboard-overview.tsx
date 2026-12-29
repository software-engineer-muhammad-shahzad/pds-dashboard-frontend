"use client";

import Link from "next/link";
import { useWebsite } from "@/features/website";

const stats = [
  { key: "services", label: "Services" },
  { key: "industries", label: "Industries" },
  { key: "faq", label: "FAQ questions" },
  { key: "team", label: "Leadership" },
];

const shortcuts = [
  { key: "home", title: "Home page", text: "Headline, hero picture and section headings." },
  { key: "services", title: "Services", text: "Add or update the services you offer." },
  { key: "settings", title: "Company & footer", text: "Logo, contact details and footer." },
];

export function DashboardOverview() {
  const { data, status } = useWebsite();
  if (status === "loading") return <p className="card p-6 text-muted">Loading…</p>;
  if (status === "error") {
    return <p role="alert" className="card p-6 text-red-600">Could not read saved content.</p>;
  }

  return (
    <div className="space-y-12">
      <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.key} className="card p-6">
            <div className="border-l-4 border-gold pl-4">
              <dt className="text-sm text-muted">{stat.label}</dt>
              <dd className="font-display text-4xl font-bold">{(data[stat.key] as unknown[]).length}</dd>
            </div>
          </div>
        ))}
      </dl>

      <section className="space-y-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-link">Shortcuts</p>
          <h2 className="text-2xl font-bold">Update your website</h2>
        </div>
        <ul className="grid gap-4 sm:grid-cols-3">
          {shortcuts.map((item) => (
            <li key={item.key}>
              <Link href={`/website/${item.key}`} className="card card-hover block h-full p-5">
                <h3 className="font-display text-lg font-bold">{item.title}</h3>
                <p className="mt-1 text-sm text-muted">{item.text}</p>
                <p className="mt-3 text-sm font-semibold text-link">Edit →</p>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/website" className="btn-gold">See all sections</Link>
      </section>
    </div>
  );
}
