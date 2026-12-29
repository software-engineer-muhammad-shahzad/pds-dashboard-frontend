"use client";

import { useState } from "react";
import type { ContentImage } from "../types";
import { ACCEPTED_IMAGE_TYPES, MAX_IMAGES, filterImages } from "../validation";
import { BlobImage } from "./blob-image";

type Props = {
  images: ContentImage[];
  onChange: (images: ContentImage[]) => void;
};

export function ImageUploader({ images, onChange }: Props) {
  const [rejected, setRejected] = useState<string[]>([]);
  const [dragging, setDragging] = useState(false);

  function addFiles(files: FileList | null) {
    if (!files) return;
    const result = filterImages(Array.from(files), images.length);
    setRejected(result.rejected);
    onChange([
      ...images,
      ...result.accepted.map((file) => ({ id: crypto.randomUUID(), name: file.name, blob: file })),
    ]);
  }

  return (
    <div className="space-y-3">
      <label
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          addFiles(event.dataTransfer.files);
        }}
        className={`flex cursor-pointer flex-col items-center gap-1 rounded-2xl border-2 border-dashed p-10 text-center focus-within:ring-2 focus-within:ring-gold ${
          dragging ? "border-gold bg-gold/10" : "border-border bg-background hover:border-gold"
        }`}
      >
        <span className="font-medium">Click to choose or drop images here</span>
        <span className="text-sm text-muted">
          JPG, PNG, WEBP or GIF, up to 5 MB each, {MAX_IMAGES} max
        </span>
        <input
          type="file"
          multiple
          accept={ACCEPTED_IMAGE_TYPES.join(",")}
          className="sr-only"
          onChange={(event) => {
            addFiles(event.target.files);
            event.target.value = "";
          }}
        />
      </label>

      {rejected.length > 0 && (
        <ul role="alert" className="text-sm text-red-600">
          {rejected.map((message, index) => (
            <li key={index}>{message}</li>
          ))}
        </ul>
      )}

      {images.length > 0 && (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {images.map((image) => (
            <li key={image.id} className="relative">
              <BlobImage
                blob={image.blob}
                alt={image.name}
                className="aspect-square w-full rounded-lg object-cover"
              />
              <button
                type="button"
                aria-label={`Remove ${image.name}`}
                onClick={() => onChange(images.filter((item) => item.id !== image.id))}
                className="absolute right-1 top-1 rounded-md bg-black/70 px-2 py-1 text-xs text-white"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
