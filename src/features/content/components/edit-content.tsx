"use client";

import { useContents } from "../hooks/use-contents";
import { ContentForm } from "./content-form";

export function EditContent({ id }: { id: string }) {
  const { items, status } = useContents();
  if (status === "loading") return <p className="text-zinc-500">Loading…</p>;

  const content = items.find((item) => item.id === id);
  if (!content) return <p role="alert">This content was not found.</p>;

  return <ContentForm key={content.id} content={content} />;
}
