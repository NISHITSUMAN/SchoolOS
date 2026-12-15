"use client";

import { useState } from "react";
import type { Role } from "@/lib/types";
import { AcademicPage } from "@/components/dashboards/pages/academic-page";
import { SchoolServicesPage } from "@/components/dashboards/pages/school-services-page";
import { SchoolDataProvider } from "@/lib/school/school-data-provider";
import { navMap } from "@/lib/dashboards/navigation";
import { TeacherOverview } from "@/components/dashboards/roles/teacher/overview";

const schoolServicePages = new Set([
  "Activity",
  "Announcements",
  "Birthday",
  "Circulars",
  "Exam details",
  "Family requests",
  "Holidays",
  "Lesson plan",
  "Library",
  "Messages",
  "My profile",
  "Online classes",
  "Online exam",
  "Parent request",
  "Route details",
  "School diary",
]);

export function WorkspaceOverview({ role, onNavigate, child }: {
  role: Role;
  onNavigate: (page: string) => void;
  child: string;
}) {
  switch (role) {
    case "Teacher":
      return <TeacherOverview onNavigate={onNavigate} />;
    default:
      return null;
  }
}

export function Workspace({ initialRole }: { initialRole: Role }) {
  const [activePage, setActivePage] = useState("Overview");
  const navigation = navMap[initialRole] ?? [];

  return (
    <SchoolDataProvider>
      <div className="flex min-h-screen">
        <aside className="w-64 shrink-0 border-r p-4">
          <nav aria-label="Workspace navigation" className="space-y-4">
            <button
              type="button"
              className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-muted"
              onClick={() => setActivePage("Overview")}
            >
              Overview
            </button>
            {navigation.map(([section, links]) => (
              <section key={section}>
                <h2 className="px-3 py-2 text-xs font-semibold text-muted-foreground">
                  {section}
                </h2>
                <ul className="space-y-1">
                  {links
                    .filter(([label]) => label !== "Overview")
                    .map(([label, Icon]) => (
                      <li key={label}>
                        <button
                          type="button"
                          className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm hover:bg-muted"
                          onClick={() => setActivePage(label)}
                        >
                          <Icon aria-hidden="true" size={16} />
                          {label}
                        </button>
                      </li>
                    ))}
                </ul>
              </section>
            ))}
          </nav>
        </aside>
        <main className="min-w-0 flex-1 p-6">
          <header className="mb-6">
            <p className="text-sm text-muted-foreground">Teacher workspace</p>
            <h1 className="text-2xl font-semibold">{activePage}</h1>
          </header>
          {activePage === "Overview" ? (
            <WorkspaceOverview
              role={initialRole}
              onNavigate={setActivePage}
              child="Maya Sharma"
            />
          ) : schoolServicePages.has(activePage) ? (
            <SchoolServicesPage page={activePage} role={initialRole} />
          ) : (
            <AcademicPage
              page={activePage}
              role={initialRole}
              onNavigate={setActivePage}
            />
          )}
        </main>
      </div>
    </SchoolDataProvider>
  );
}
