import type { Metadata } from "next";
import { Suspense } from "react";
import { ItemEditor } from "@/features/website";
import { PageBody } from "@/shared/components/page-body";
import { PageHeader } from "@/shared/components/page-header";

export const metadata: Metadata = { title: "Website item" };

export default function ItemPage({ params }: PageProps<"/website/[section]/[itemId]">) {
  return (
    <>
      <PageHeader
        eyebrow="Website"
        title="Edit the"
        accent="details."
        description="Save to update this item."
      />
      <PageBody>
        <Suspense fallback={<p className="card p-6 text-muted">Loading…</p>}>
          {params.then(({ section, itemId }) => (
            <ItemEditor key={`${section}/${itemId}`} sectionKey={section} itemId={itemId} />
          ))}
        </Suspense>
      </PageBody>
    </>
  );
}
