import { PageShell } from "@/components/academic";
import { ResourceSearch } from "@/components/resource-search";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Find resources",
  "Search open academic materials by program, semester, subject, topic and resource type.",
  "/resources",
);
export default function Resources() {
  return (
    <PageShell
      eyebrow="Student resources"
      title="Search course materials"
      description="Find a subject, lab sheet, or reference by keyword or filter by program and semester."
    >
      <ResourceSearch />
    </PageShell>
  );
}
