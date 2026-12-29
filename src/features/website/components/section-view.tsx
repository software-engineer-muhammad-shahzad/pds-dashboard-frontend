"use client";

import Link from "next/link";
import { useState } from "react";
import { ConfirmDialog } from "@/shared/components/confirm-dialog";
import { saveSection, useWebsite } from "../hooks/use-website";
import { findSection } from "../schema";
import type { Entry, Item } from "../types";
import { cleanEntry } from "../utils";
import { EntryForm } from "./entry-form";

const small = "cursor-pointer rounded-full border border-border px-3 py-1.5 text-sm font-semibold hover:bg-background disabled:cursor-default disabled:opacity-40";

// Parts of the home page that are edited in their own sections.
const alsoOnHome = ["industries", "services", "approach", "steps", "cta"];

export function SectionView({ sectionKey }: { sectionKey: string }) {
  const { data, status } = useWebsite();
  const [deleting, setDeleting] = useState<Item | null>(null);
  const [error, setError] = useState("");
  const section = findSection(sectionKey);

  if (!section) return <p role="alert" className="card p-6">This section does not exist.</p>;
  if (status === "loading") return <p className="card p-6 text-muted">Loading…</p>;
  if (status === "error") return <p role="alert" className="card p-6 text-red-600">Could not read saved content.</p>;

  const back = <Link href="/website" className="btn-gold shadow-lg">← All sections</Link>;

  if (section.kind === "single") {
    return (
      <div className="space-y-4">
        {back}
        <h2 className="text-2xl font-bold">{section.label}</h2>
        {section.key === "home" && (
          <nav aria-label="Also on the home page" className="card mx-auto max-w-3xl p-5">
            <p className="mb-3 text-sm text-muted">The home page also shows these. Edit them here:</p>
            <ul className="flex flex-wrap gap-2">
              {alsoOnHome.map((key) => (
                <li key={key}>
                  <Link href={`/website/${key}`} className={`${small} block text-link`}>
                    {findSection(key)?.label} →
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <EntryForm
          key={section.key}
          fields={section.fields}
          initial={data[section.key] as Entry}
          submitLabel="Save changes"
          onSave={(entry) => saveSection(section.key, cleanEntry(entry, section.fields))}
        />
      </div>
    );
  }

  const items = data[section.key] as Item[];

  async function store(next: Item[]) {
    try {
      setError("");
      await saveSection(sectionKey, next);
    } catch {
      setError("Could not save the change.");
    }
  }

  function move(index: number, by: number) {
    const next = [...items];
    [next[index], next[index + by]] = [next[index + by], next[index]];
    void store(next);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap justify-between gap-3">
        {back}
        <Link href={`/website/${section.key}/new`} className="btn-gold shadow-lg">+ Add {section.itemName}</Link>
      </div>
      <h2 className="text-2xl font-bold">{section.label}</h2>
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      {items.length === 0 ? (
        <p className="card p-10 text-center text-muted">Nothing here yet.</p>
      ) : (
        <ul className="card divide-y divide-border px-5">
          {items.map((item, index) => {
            const title = String(item[section.titleField] || "Untitled");
            return (
              <li key={item.id} className="flex flex-wrap items-center gap-2 py-4">
                <span className="min-w-0 flex-1 basis-48 truncate font-semibold">
                  {title}
                  {item.visible === false && <span className="ml-2 text-xs font-medium text-muted">Hidden</span>}
                </span>
                <button type="button" className={small} disabled={index === 0} onClick={() => move(index, -1)} aria-label={`Move ${title} up`}>↑</button>
                <button type="button" className={small} disabled={index === items.length - 1} onClick={() => move(index, 1)} aria-label={`Move ${title} down`}>↓</button>
                <Link href={`/website/${section.key}/${item.id}`} className={`${small} text-link`}>Edit</Link>
                <button type="button" className={`${small} text-red-600`} onClick={() => setDeleting(item)}>Delete</button>
              </li>
            );
          })}
        </ul>
      )}
      {deleting && (
        <ConfirmDialog
          title={`Delete this ${section.itemName}?`}
          message={`"${String(deleting[section.titleField])}" will be removed. This cannot be undone.`}
          confirmLabel="Yes, delete"
          onCancel={() => setDeleting(null)}
          onConfirm={() => {
            setDeleting(null);
            void store(items.filter((item) => item.id !== deleting.id));
          }}
        />
      )}
    </div>
  );
}
