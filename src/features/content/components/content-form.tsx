"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { createContent, updateContent } from "../hooks/use-contents";
import type { Content, ContentImage } from "../types";
import { DESCRIPTION_MAX, TITLE_MAX, validateContent, type ContentErrors } from "../validation";
import { ImageUploader } from "./image-uploader";

/**
 * Next.js keeps visited pages alive, so the form is remounted after each save
 * to avoid coming back to old values and a disabled button.
 */
export function ContentForm({ content }: { content?: Content }) {
  const [version, setVersion] = useState(0);
  return <FormFields key={version} content={content} onSaved={() => setVersion((v) => v + 1)} />;
}

function FormFields({ content, onSaved }: { content?: Content; onSaved: () => void }) {
  const router = useRouter();
  const [title, setTitle] = useState(content?.title ?? "");
  const [description, setDescription] = useState(content?.description ?? "");
  const [images, setImages] = useState<ContentImage[]>(content?.images ?? []);
  const [errors, setErrors] = useState<ContentErrors>({});
  const [saveError, setSaveError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const input = { title: title.trim(), description: description.trim(), images };
    const nextErrors = validateContent(input);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSaving(true);
    setSaveError("");
    try {
      if (content) await updateContent(content, input);
      else await createContent(input);
      onSaved();
      router.push("/content");
    } catch {
      setSaveError("Could not save. Browser storage may be full or blocked.");
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="card mx-auto max-w-3xl space-y-6 p-6 sm:p-8">
      <div className="space-y-1">
        <label htmlFor="title" className="font-semibold">Title</label>
        <input
          id="title"
          value={title}
          maxLength={TITLE_MAX}
          onChange={(event) => setTitle(event.target.value)}
          className="field"
        />
        {errors.title && <p role="alert" className="text-sm text-red-600">{errors.title}</p>}
      </div>

      <div className="space-y-1">
        <label htmlFor="description" className="font-semibold">Description</label>
        <textarea
          id="description"
          rows={5}
          value={description}
          maxLength={DESCRIPTION_MAX}
          onChange={(event) => setDescription(event.target.value)}
          className="field"
        />
        {errors.description && (
          <p role="alert" className="text-sm text-red-600">{errors.description}</p>
        )}
      </div>

      <div className="space-y-1">
        <span className="font-semibold">Images</span>
        <ImageUploader images={images} onChange={setImages} />
        {errors.images && <p role="alert" className="text-sm text-red-600">{errors.images}</p>}
      </div>

      {saveError && <p role="alert" className="text-sm text-red-600">{saveError}</p>}

      <button
        type="submit"
        disabled={saving}
        className="btn-gold"
      >
        {saving ? "Saving…" : content ? "Save changes" : "Upload content"}
      </button>
    </form>
  );
}
