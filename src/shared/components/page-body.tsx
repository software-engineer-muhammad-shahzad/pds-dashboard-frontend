import type { ReactNode } from "react";

/** Page content, pulled up so that it overlaps the header panel. */
export function PageBody({ children }: { children: ReactNode }) {
  return <div className="mx-auto -mt-12 max-w-6xl px-4 sm:px-6">{children}</div>;
}
