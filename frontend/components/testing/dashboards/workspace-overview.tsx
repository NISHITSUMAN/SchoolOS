"use client";

import type { Role } from "@/lib/testing/types";
import { StudentOverview } from "@/components/testing/dashboards/roles/student/overview";
import { TeacherOverview } from "@/components/testing/dashboards/roles/teacher/overview";

export function WorkspaceOverview({ role, onNavigate }: {
  role: Role;
  onNavigate: (page: string) => void;
}) {
  switch (role) {
    case "Teacher": return <TeacherOverview onNavigate={onNavigate} />;
    case "Student": return <StudentOverview onNavigate={onNavigate} />;
  }
}
