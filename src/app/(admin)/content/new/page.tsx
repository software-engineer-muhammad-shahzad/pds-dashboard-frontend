import type { Metadata } from "next";
import { ContentForm } from "@/features/content";
import { PageBody } from "@/shared/components/page-body";
import { PageHeader } from "@/shared/components/page-header";

export const metadata: Metadata = { title: "Upload content" };

export default function NewContentPage() {
  return (
    <>
      <PageHeader
        eyebrow="New content"
        title="Upload something"
        accent="new."
        description="Add a title, a description and your images."
      />
      <PageBody>
        <ContentForm />
      </PageBody>
    </>
  );
}
