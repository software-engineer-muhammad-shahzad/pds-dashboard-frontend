import type { Entry, Field, Value } from "./types";

export function emptyEntry(fields: Field[]): Entry {
  return Object.fromEntries(
    fields.map((field): [string, Value] => {
      if (field.type === "lines" || field.type === "group") return [field.name, []];
      if (field.type === "image") return [field.name, null];
      if (field.type === "toggle") return [field.name, true];
      return [field.name, ""];
    }),
  );
}

export function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

/** Drops the blank lines left over from typing in "one per line" fields. */
export function cleanEntry(entry: Entry, fields: Field[]): Entry {
  const result = { ...entry };
  for (const field of fields) {
    if (field.type === "lines") {
      result[field.name] = ((entry[field.name] as string[]) ?? []).map((line) => line.trim()).filter(Boolean);
    }
  }
  return result;
}

function toDataUrl(blob: Blob) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

/** Turns content into plain JSON, with uploaded images embedded as data URLs. */
export async function toPlain(value: unknown): Promise<unknown> {
  if (value instanceof Blob) return toDataUrl(value);
  if (Array.isArray(value)) return Promise.all(value.map(toPlain));
  if (value && typeof value === "object") {
    const entries = await Promise.all(Object.entries(value).map(async ([key, item]) => [key, await toPlain(item)]));
    return Object.fromEntries(entries);
  }
  return value;
}
