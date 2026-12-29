"use client";

import { useCallback } from "react";

/** Shows a Blob and releases its object URL when the image goes away. */
export function BlobImage({ blob, alt, className }: { blob: Blob; alt: string; className?: string }) {
  const ref = useCallback(
    (node: HTMLImageElement) => {
      const url = URL.createObjectURL(blob);
      node.src = url;
      return () => URL.revokeObjectURL(url);
    },
    [blob],
  );

  // next/image cannot optimise in-browser blob URLs.
  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={ref} alt={alt} className={className} />;
}
