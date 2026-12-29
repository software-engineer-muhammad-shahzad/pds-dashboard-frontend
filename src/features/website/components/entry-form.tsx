"use client";

import { useState, type FormEvent } from "react";
import type { Entry, Field } from "../types";
import { FieldInput } from "./field-input";

type Props = {
  fields: Field[];
  initial: Entry;
  submitLabel: string;
  /** Returns an error message, or nothing when saved. */
  onSave: (entry: Entry) => Promise<string | void>;
};

export function EntryForm({ fields, initial, submitLabel, onSave }: Props) {
  const [entry, setEntry] = useState(initial);
  const [status, setStatus] = useState<"idle" | "saving" | "saved">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setStatus("saving");
    setError("");
    try {
      const message = await onSave(entry);
      setError(message ?? "");
      setStatus(message ? "idle" : "saved");
    } catch {
      setError("Could not save. Browser storage may be full or blocked.");
      setStatus("idle");
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="card mx-auto max-w-3xl space-y-6 p-6 sm:p-8">
      {fields.map((field) => (
        <FieldInput
          key={field.name}
          field={field}
          value={entry[field.name]}
          onChange={(value) => {
            setEntry((current) => ({ ...current, [field.name]: value }));
            setStatus("idle");
          }}
        />
      ))}
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      <div className="flex items-center gap-4">
        <button type="submit" disabled={status === "saving"} className="btn-gold cursor-pointer">
          {status === "saving" ? "Saving…" : submitLabel}
        </button>
        <span role="status" className="text-sm font-semibold text-link">{status === "saved" && "Saved"}</span>
      </div>
    </form>
  );
}
