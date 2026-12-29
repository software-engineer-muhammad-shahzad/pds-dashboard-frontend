"use client";

import { useId, useState } from "react";
import { BlobImage } from "@/shared/components/blob-image";
import type { Entry, Field, SimpleField, Value } from "../types";
import { emptyEntry } from "../utils";

type Props<F> = { field: F; value: Value | undefined; onChange: (value: Value) => void };

const small = "cursor-pointer rounded-full border border-border px-3 py-1.5 text-sm font-semibold hover:bg-background";

function ImageInput({ field, value, onChange }: Props<SimpleField>) {
  const [error, setError] = useState("");

  function pick(file: File | undefined) {
    if (!file) return;
    if (!/^image\/(jpeg|png|webp|gif)$/.test(file.type) || file.size > 5 * 1024 * 1024) {
      setError("Use a JPG, PNG, WEBP or GIF up to 5 MB.");
      return;
    }
    setError("");
    onChange(file);
  }

  return (
    <div className="space-y-2">
      <span className="font-semibold">{field.label}</span>
      {value instanceof Blob && <BlobImage blob={value} alt={field.label} className="max-h-40 rounded-xl" />}
      {typeof value === "string" && value && (
        // Shipped pictures are previews only, so optimisation is not needed.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={value} alt={field.label} className="max-h-40 rounded-xl" />
      )}
      <div className="flex flex-wrap gap-2">
        <label className={`${small} focus-within:ring-2 focus-within:ring-gold`}>
          {value ? "Change picture" : "Upload picture"}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="sr-only"
            onChange={(event) => {
              pick(event.target.files?.[0]);
              event.target.value = "";
            }}
          />
        </label>
        {value ? <button type="button" className={small} onClick={() => onChange(null)}>Remove</button> : null}
      </div>
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
    </div>
  );
}

function SimpleInput(props: Props<SimpleField>) {
  const { field, value, onChange } = props;
  const id = useId();

  if (field.type === "image") return <ImageInput {...props} />;

  if (field.type === "toggle") {
    return (
      <label className="flex items-center gap-2 font-semibold">
        <input type="checkbox" checked={value !== false} onChange={(event) => onChange(event.target.checked)} className="size-4 accent-gold" />
        {field.label}
      </label>
    );
  }

  return (
    <div className="space-y-1">
      <label htmlFor={id} className="font-semibold">{field.label}</label>
      {field.type === "text" ? (
        <input id={id} name={field.name} className="field" value={(value as string) ?? ""} onChange={(event) => onChange(event.target.value)} />
      ) : (
        <textarea
          id={id}
          name={field.name}
          rows={4}
          className="field"
          value={field.type === "lines" ? ((value as string[]) ?? []).join("\n") : ((value as string) ?? "")}
          onChange={(event) => onChange(field.type === "lines" ? event.target.value.split("\n") : event.target.value)}
        />
      )}
    </div>
  );
}

export function FieldInput({ field, value, onChange }: Props<Field>) {
  if (field.type !== "group") return <SimpleInput field={field} value={value} onChange={onChange} />;

  const rows = (value as Entry[]) ?? [];
  const update = (index: number, row: Entry) => onChange(rows.map((old, i) => (i === index ? row : old)));

  function move(index: number, by: number) {
    const next = [...rows];
    [next[index], next[index + by]] = [next[index + by], next[index]];
    onChange(next);
  }

  return (
    <fieldset className="space-y-3">
      <legend className="mb-2 font-semibold">{field.label}</legend>
      {rows.map((row, index) => (
        <div key={index} className="space-y-3 rounded-2xl border border-border p-4">
          {field.fields.map((sub) => (
            <SimpleInput key={sub.name} field={sub} value={row[sub.name]} onChange={(next) => update(index, { ...row, [sub.name]: next })} />
          ))}
          <div className="flex flex-wrap gap-2">
            <button type="button" className={small} disabled={index === 0} onClick={() => move(index, -1)} aria-label={`Move row ${index + 1} up`}>↑</button>
            <button type="button" className={small} disabled={index === rows.length - 1} onClick={() => move(index, 1)} aria-label={`Move row ${index + 1} down`}>↓</button>
            <button type="button" className={`${small} text-red-600`} onClick={() => onChange(rows.filter((_, i) => i !== index))}>
              Remove this one
            </button>
          </div>
        </div>
      ))}
      <button type="button" className={small} onClick={() => onChange([...rows, emptyEntry(field.fields)])}>
        + Add
      </button>
    </fieldset>
  );
}
