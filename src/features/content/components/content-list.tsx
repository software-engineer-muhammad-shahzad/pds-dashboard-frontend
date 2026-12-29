"use client";

import Link from "next/link";
import { useState } from "react";
import { deleteContent, useContents } from "../hooks/use-contents";
import { BlobImage } from "./blob-image";

export function ContentList() {
  const { items, status } = useContents();
  const [query, setQuery] = useState("");

  if (status === "loading") return <p className="card p-6 text-muted">Loading…</p>;
  if (status === "error") return <p role="alert" className="card p-6 text-red-600">Could not load content.</p>;
  if (items.length === 0) {
    return (
      <div className="card space-y-4 p-12 text-center">
        <p className="text-muted">Nothing here yet.</p>
        <Link href="/content/new" className="btn-gold">Upload your first item</Link>
      </div>
    );
  }

  const visible = items.filter((item) =>
    item.title.toLowerCase().includes(query.trim().toLowerCase()),
  );

  async function handleDelete(id: string, title: string) {
    if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return;
    try {
      await deleteContent(id);
    } catch {
      window.alert("Could not delete this item.");
    }
  }

  return (
    <div className="space-y-4">
      <input
        type="search"
        aria-label="Search by title"
        placeholder="Search by title"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="field max-w-sm shadow-lg"
      />
      {visible.length === 0 && <p className="text-muted">No titles match your search.</p>}
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item) => (
          <li key={item.id} className="card card-hover overflow-hidden">
            {item.images[0] && (
              <BlobImage blob={item.images[0].blob} alt={item.title} className="h-44 w-full object-cover" />
            )}
            <div className="space-y-2 p-5">
              <h2 className="truncate text-lg font-bold">{item.title}</h2>
              <p className="line-clamp-2 text-sm text-muted">{item.description}</p>
              <p className="text-xs text-muted">
                {item.images.length} image{item.images.length === 1 ? "" : "s"} ·{" "}
                {new Date(item.createdAt).toLocaleDateString()}
              </p>
              <div className="flex gap-4 border-t border-border pt-3 text-sm font-semibold">
                <Link href={`/content/${item.id}/edit`} className="text-link">Edit →</Link>
                <button type="button" onClick={() => handleDelete(item.id, item.title)} className="text-red-600">
                  Delete
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
