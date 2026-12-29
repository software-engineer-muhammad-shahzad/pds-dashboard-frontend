import type { Metadata } from "next";
import { DashboardOverview } from "@/features/dashboard";
import { PageBody } from "@/shared/components/page-body";
import { PageHeader } from "@/shared/components/page-header";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        eyebrow="Overview"
        title="Your website,"
        accent="at a glance."
        description="See what is on your website and jump straight to editing it."
      />
      <PageBody>
        <DashboardOverview />
      </PageBody>
    </>
  );
}
