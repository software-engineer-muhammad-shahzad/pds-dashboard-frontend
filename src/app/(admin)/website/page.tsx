import type { Metadata } from "next";
import { WebsiteOverview } from "@/features/website";
import { PageBody } from "@/shared/components/page-body";
import { PageHeader } from "@/shared/components/page-header";

export const metadata: Metadata = { title: "Website" };

export default function WebsitePage() {
  return (
    <>
      <PageHeader
        eyebrow="Website"
        title="Manage your"
        accent="website."
        description="Add, edit, reorder and hide everything on the site."
      />
      <PageBody>
        <WebsiteOverview />
      </PageBody>
    </>
  );
}
