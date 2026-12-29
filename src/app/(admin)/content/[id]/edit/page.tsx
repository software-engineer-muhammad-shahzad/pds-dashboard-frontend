import type { Metadata } from "next";
import { Suspense } from "react";
import { EditContent } from "@/features/content";
import { PageBody } from "@/shared/components/page-body";
import { PageHeader } from "@/shared/components/page-header";

export const metadata: Metadata = { title: "Edit content" };

export default function EditContentPage({ params }: PageProps<"/content/[id]/edit">) {
  return (
    <>
      <PageHeader
        eyebrow="Editing"
        title="Make it"
        accent="better."
        description="Update the details and images, then save."
      />
      <PageBody>
        <Suspense fallback={<p className="card p-6 text-muted">Loading…</p>}>
          {params.then(({ id }) => (
            <EditContent id={id} />
          ))}
        </Suspense>
      </PageBody>
    </>
  );
}
