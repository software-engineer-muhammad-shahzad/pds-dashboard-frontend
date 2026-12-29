"use client";

import Link from "next/link";
import { useState } from "react";
import { useWebsite } from "../hooks/use-website";
import { findSection, sectionGroups } from "../schema";
import { toPlain } from "../utils";

export function WebsiteOverview() {
  const { data, status } = useWebsite();
  const [error, setError] = useState("");

  async function exportJson() {
    try {
      setError("");
      const json = JSON.stringify(await toPlain(data), null, 2);
      const url = URL.createObjectURL(new Blob([json], { type: "application/json" }));
      const link = document.createElement("a");
      link.href = url;
      link.download = "website-content.json";
      link.click();
      URL.revokeObjectURL(url);
    } catch {
      setError("Could not export the content.");
    }
  }

  return (
    <div className="space-y-4">
      <div className="card flex flex-wrap items-center justify-between gap-3 p-5">
        <p className="max-w-xl text-sm text-muted">
          Changes are saved in this browser. They do not appear on the live website until it is connected to this content.
        </p>
        <button type="button" onClick={exportJson} disabled={status !== "ready"} className="btn-gold cursor-pointer">
          Export content (JSON)
        </button>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      </div>
      {status === "error" && <p role="alert" className="card p-5 text-red-600">Could not read saved changes.</p>}
      {sectionGroups.map((group) => (
        <section key={group.title} className="space-y-3 pt-4">
          <h2 className="text-2xl font-bold">{group.title}</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {group.keys.map((key) => {
              const section = findSection(key)!;
              return (
                <li key={key}>
                  <Link href={`/website/${key}`} className="card card-hover block h-full p-5">
                    <h3 className="font-display text-lg font-bold">{section.label}</h3>
                    <p className="mt-1 text-sm text-muted">{section.description}</p>
                    <p className="mt-3 text-sm font-semibold text-link">
                      {section.kind === "collection" ? `${(data[key] as unknown[]).length} items` : "Edit"} →
                    </p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
