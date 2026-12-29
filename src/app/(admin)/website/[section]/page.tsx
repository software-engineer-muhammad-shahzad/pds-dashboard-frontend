import type { Metadata } from "next";
import { Suspense } from "react";
import { SectionView } from "@/features/website";
import { PageBody } from "@/shared/components/page-body";
import { PageHeader } from "@/shared/components/page-header";

export const metadata: Metadata = { title: "Website section" };

export default function SectionPage({ params }: PageProps<"/website/[section]">) {
  return (
    <>
      <PageHeader
        eyebrow="Website"
        title="Edit this"
        accent="section."
        description="Update what visitors see."
      />
      <PageBody>
        <Suspense fallback={<p className="card p-6 text-muted">Loading…</p>}>
          {params.then(({ section }) => (
            <SectionView key={section} sectionKey={section} />
          ))}
        </Suspense>
      </PageBody>
    </>
  );
}
