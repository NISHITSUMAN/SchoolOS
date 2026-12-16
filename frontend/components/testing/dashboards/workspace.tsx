"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AnnouncementsPage } from "@/components/testing/dashboards/pages/announcements-page";
import { AcademicPage } from "@/components/testing/dashboards/pages/academic-page";
import { AttendancePage } from "@/components/testing/dashboards/pages/attendance-page";
import { CreateAssignmentPage } from "@/components/testing/dashboards/pages/create-assignment-page";
import { HomeworkPage } from "@/components/testing/dashboards/pages/homework-page";
import { SchoolServicesPage } from "@/components/testing/dashboards/pages/school-services-page";
import { WorkspaceOverview } from "@/components/testing/dashboards/workspace-overview";
import { WorkspaceShell } from "@/components/testing/dashboards/workspace-shell";
import { SchoolDataProvider, useSchoolData } from "@/lib/testing/school/school-data-provider";
import { TeacherAssignmentsPage } from "@/components/testing/dashboards/roles/teacher/assignments-page";
import { TeacherGradebookPage } from "@/components/testing/dashboards/roles/teacher/gradebook-page";
import { LearningPage } from "@/components/testing/dashboards/roles/student/learning-page";
import { StudentResultsPage } from "@/components/testing/dashboards/roles/student/results-page";
import { descriptions, titleMap } from "@/lib/testing/dashboards/navigation";
import type { Role } from "@/lib/testing/types";
import { useAuthContext } from "@/contexts/AuthProvider";

type WorkspaceContentProps = {
  initialRole: Role;
  firstName: string;
  accountName: string;
  schoolName: string;
  onSignOut: () => void;
};

function WorkspaceContent({ initialRole, firstName, accountName, schoolName, onSignOut }: WorkspaceContentProps) {
  const { storageError } = useSchoolData();
  const [page, setPage] = useState("Overview");
  const [mobileSidebar, setMobileSidebar] = useState(false);
  const role = initialRole;
  function navigate(nextPage: string) {
    setPage(nextPage);
    setMobileSidebar(false);
    if (nextPage === "Overview") window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const pageTitle = page === "Overview" ? ({
    Teacher: `Good morning, ${firstName}`,
    Student: `Good morning, ${firstName}`,
  } satisfies Record<Role, string>)[role] : titleMap[page] ?? page;
  const description = page === "Overview"
    ? role === "Teacher" ? "Your timetable, teaching work and follow-ups for today."
      : "Your timetable and learning work, all in one place."
    : descriptions[page] ?? "Review the records and actions available in this demo workspace.";

  let content;
  if (page === "Overview") {
    content = <WorkspaceOverview role={role} onNavigate={navigate} />;
  } else if (page.startsWith("Create ")) {
    content = <CreateAssignmentPage onComplete={navigate} onCancel={() => navigate("Assignments")} />;
  } else if (["Attendance", "Attendance register"].includes(page)) {
    content = <AttendancePage role={role} />;
  } else if (page === "Announcements") {
    content = <AnnouncementsPage role={role} />;
  } else if (page === "Homework" || page === "Classwork") {
    content = <HomeworkPage role={role} kind={page === "Classwork" ? "Classwork" : "Homework"} />;
  } else if (["Lesson plan", "Exam details", "Online classes", "Online exam", "School diary", "Messages", "Circulars", "News", "Holidays", "Activity", "Library", "Route details", "Birthday", "Parent request", "My profile"].includes(page)) {
    content = <SchoolServicesPage page={page} role={role} />;
  } else if (page === "Assignments") {
    content = role === "Teacher"
      ? <TeacherAssignmentsPage onCreate={() => navigate("Create assignment")} onGradebook={() => navigate("Gradebook")} />
      : <LearningPage />;
  } else if (page === "Gradebook" && role === "Teacher") {
    content = <TeacherGradebookPage />;
  } else if (page === "Results" && role === "Student") {
    content = <StudentResultsPage />;
  } else {
    content = <AcademicPage page={page} onNavigate={navigate} />;
  }

  return <WorkspaceShell
    role={role}
    schoolName={schoolName}
    accountName={accountName}
    page={page}
    title={pageTitle}
    description={description}
    onNavigate={navigate}
    onSignOut={onSignOut}
    mobileSidebar={mobileSidebar}
    setMobileSidebar={setMobileSidebar}
    onSearch={() => {
      const search = document.querySelector<HTMLInputElement>(".feature-toolbar input");
      if (search) search.focus();
      else navigate("Assignments");
    }}
  >
    {storageError && <p className="form-error" role="alert">Demo data storage error: {storageError}</p>}
    {content}
  </WorkspaceShell>;
}

function AuthenticatedWorkspace({ initialRole }: { initialRole: Role }) {
  const { user, school, signOut } = useAuthContext();
  if (!user) return null;
  return <WorkspaceContent
    initialRole={initialRole}
    firstName={user.firstName}
    accountName={`${user.firstName} ${user.lastName}`}
    schoolName={school?.name ?? "SchoolOS"}
    onSignOut={signOut}
  />;
}

export function Workspace({ initialRole = "Teacher", preview = false }: { initialRole?: Role; preview?: boolean }) {
  const router = useRouter();
  return <SchoolDataProvider>
    {preview
      ? <WorkspaceContent
          initialRole={initialRole}
          firstName={initialRole === "Teacher" ? "Priya" : "Maya"}
          accountName={initialRole === "Teacher" ? "Priya Nair (sample)" : "Maya Sharma (sample)"}
          schoolName="Apex Royal College · sample"
          onSignOut={() => router.push("/preview")}
        />
      : <AuthenticatedWorkspace initialRole={initialRole} />}
  </SchoolDataProvider>;
}
