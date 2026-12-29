import type { Metadata } from "next";
import { DashboardOverview } from "@/features/dashboard";
import { PageBody } from "@/shared/components/page-body";
import { PageHeader } from "@/shared/components/page-header";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        eyebrow="Content overview"
        title="Your content,"
        accent="at a glance."
        description="Track what has been uploaded and jump back into recent work."
      />
      <PageBody>
        <DashboardOverview />
      </PageBody>
    </>
  );
}
