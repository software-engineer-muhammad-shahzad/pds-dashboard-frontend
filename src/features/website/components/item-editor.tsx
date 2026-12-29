"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { saveSection, useWebsite } from "../hooks/use-website";
import { findSection } from "../schema";
import type { Entry, Item } from "../types";
import { cleanEntry, emptyEntry, slugify } from "../utils";
import { EntryForm } from "./entry-form";

export function ItemEditor({ sectionKey, itemId }: { sectionKey: string; itemId: string }) {
  const router = useRouter();
  const { data, status } = useWebsite();
  // Next.js keeps visited pages alive, so remount the form after each save.
  const [version, setVersion] = useState(0);
  const section = findSection(sectionKey);

  if (!section || section.kind !== "collection") return <p role="alert" className="card p-6">This section does not exist.</p>;
  if (status !== "ready") return <p className="card p-6 text-muted">{status === "loading" ? "Loading…" : "Could not read saved content."}</p>;

  const items = data[section.key] as Item[];
  const isNew = itemId === "new";
  const existing = items.find((item) => item.id === itemId);
  if (!isNew && !existing) return <p role="alert" className="card p-6">This item was not found.</p>;

  const { fields, titleField, key, itemName } = section;

  async function save(entry: Entry) {
    const cleaned = cleanEntry(entry, fields);
    const title = String(cleaned[titleField] ?? "").trim();
    if (!title) return `Fill in the ${fields.find((field) => field.name === titleField)?.label.toLowerCase()}.`;

    const id = existing?.id ?? crypto.randomUUID();
    if (fields.some((field) => field.name === "slug")) {
      const slug = slugify(String(cleaned.slug || title));
      if (!slug) return "Enter a page address using English letters or numbers.";
      if (items.some((item) => item.id !== id && item.slug === slug)) return `The page address "${slug}" is already used.`;
      cleaned.slug = slug;
    }

    const item: Item = { ...cleaned, id };
    await saveSection(key, existing ? items.map((old) => (old.id === id ? item : old)) : [...items, item]);
    setVersion((current) => current + 1);
    router.push(`/website/${key}`);
  }

  return (
    <div className="space-y-4">
      <Link href={`/website/${key}`} className="btn-gold shadow-lg">← {section.label}</Link>
      <h2 className="text-2xl font-bold">{isNew ? `New ${itemName}` : String(existing?.[titleField])}</h2>
      <EntryForm
        key={`${itemId}-${version}`}
        fields={fields}
        initial={existing ?? emptyEntry(fields)}
        submitLabel={isNew ? `Add ${itemName}` : "Save changes"}
        onSave={save}
      />
    </div>
  );
}
