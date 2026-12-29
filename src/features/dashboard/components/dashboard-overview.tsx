"use client";

import Link from "next/link";
import { BlobImage, useContents } from "@/features/content";

export function DashboardOverview() {
  const { items, status } = useContents();
  if (status === "loading") return <p className="card p-6 text-muted">Loading…</p>;
  if (status === "error") {
    return <p role="alert" className="card p-6 text-red-600">Could not load content.</p>;
  }

  const weekAgo = new Date().setDate(new Date().getDate() - 7);
  const stats = [
    { label: "Total content", value: items.length },
    { label: "Total images", value: items.reduce((sum, item) => sum + item.images.length, 0) },
    { label: "Added in last 7 days", value: items.filter((item) => item.createdAt >= weekAgo).length },
  ];

  return (
    <div className="space-y-12">
      <dl className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="card card-hover p-6">
            <div className="border-l-4 border-gold pl-4">
              <dt className="text-sm text-muted">{stat.label}</dt>
              <dd className="font-display text-4xl font-bold">{stat.value}</dd>
            </div>
          </div>
        ))}
      </dl>

      <section className="space-y-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-link">Activity</p>
          <h2 className="text-2xl font-bold">Recent uploads</h2>
        </div>
        {items.length === 0 ? (
          <div className="card space-y-4 p-12 text-center">
            <p className="text-muted">No uploads yet.</p>
            <Link href="/content/new" className="btn-gold">Upload your first item</Link>
          </div>
        ) : (
          <ul className="card divide-y divide-border px-5">
            {items.slice(0, 5).map((item) => (
              <li key={item.id}>
                <Link href={`/content/${item.id}/edit`} className="group flex items-center gap-4 py-4">
                  {item.images[0] && (
                    <BlobImage blob={item.images[0].blob} alt="" className="size-14 rounded-xl object-cover" />
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{item.title}</span>
                    <span className="block truncate text-sm text-muted">{item.description}</span>
                  </span>
                  <span aria-hidden className="text-link transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
