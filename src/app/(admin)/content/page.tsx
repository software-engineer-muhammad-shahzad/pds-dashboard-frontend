import type { Metadata } from "next";
import { ContentList } from "@/features/content";
import { PageBody } from "@/shared/components/page-body";
import { PageHeader } from "@/shared/components/page-header";

export const metadata: Metadata = { title: "All content" };

export default function ContentPage() {
  return (
    <>
      <PageHeader
        eyebrow="Content library"
        title="Everything you have"
        accent="published."
        description="Search, edit and remove your content."
      />
      <PageBody>
        <ContentList />
      </PageBody>
    </>
  );
}
