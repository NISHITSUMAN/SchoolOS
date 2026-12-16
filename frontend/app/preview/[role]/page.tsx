import { notFound } from "next/navigation";
import { Workspace } from "@/components/testing/dashboards/workspace";
import type { Role } from "@/lib/testing/types";

export default async function RolePreviewPage({
  params,
}: {
  params: Promise<{ role: string }>;
}) {
  if (process.env.NODE_ENV !== "development") notFound();

  const { role } = await params;
  if (role !== "teacher" && role !== "student") notFound();

  const initialRole: Role = role === "teacher" ? "Teacher" : "Student";
  return <div className="testing-scope"><Workspace initialRole={initialRole} preview /></div>;
}
