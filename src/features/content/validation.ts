import type { ContentInput } from "./types";

export const TITLE_MAX = 120;
export const DESCRIPTION_MAX = 2000;
export const MAX_IMAGES = 8;
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
export const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

export type ContentErrors = Partial<Record<keyof ContentInput, string>>;

export function validateContent(input: ContentInput): ContentErrors {
  const errors: ContentErrors = {};
  if (!input.title.trim()) errors.title = "Title is required.";
  if (!input.description.trim()) errors.description = "Description is required.";
  if (input.images.length === 0) errors.images = "Add at least one image.";
  return errors;
}

/** Splits picked files into those that can be added and the reasons others can't. */
export function filterImages(files: File[], currentCount: number) {
  const accepted: File[] = [];
  const rejected: string[] = [];
  for (const file of files) {
    if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
      rejected.push(`${file.name}: only JPG, PNG, WEBP or GIF.`);
    } else if (file.size > MAX_IMAGE_BYTES) {
      rejected.push(`${file.name}: larger than 5 MB.`);
    } else if (currentCount + accepted.length >= MAX_IMAGES) {
      rejected.push(`${file.name}: limit is ${MAX_IMAGES} images.`);
    } else {
      accepted.push(file);
    }
  }
  return { accepted, rejected };
}
