"use client";

import { useEffect, useState } from "react";
import { BookOpen, Megaphone, Users } from "lucide-react";
import * as api from "@/lib/api";
import type {
  AnnouncementResponseDto,
  StudentResponseDto,
} from "@/lib/api";
import { useAuthContext } from "@/contexts/AuthProvider";
import { Button } from "@/components/ui/button";

type DashboardRole = "teacher" | "student";

export function RoleDashboard({ role }: { role: DashboardRole }) {
  const { user, school, signOut } = useAuthContext();
  const [students, setStudents] = useState<StudentResponseDto[]>([]);
  const [announcements, setAnnouncements] = useState<AnnouncementResponseDto[]>(
    [],
  );
  const [loading, setLoading] = useState(true);
  const [loadErrors, setLoadErrors] = useState<string[]>([]);

  useEffect(() => {
    let active = true;

    async function load() {
      const accessToken = localStorage.getItem("access_token");
      if (!accessToken) {
        signOut();
        return;
      }

      const errors: string[] = [];
      try {
        const noticesResult =
          await api.announcements.announcementsControllerFindAllV1({
            auth: accessToken,
          });
        if (noticesResult.error) {
          if (noticesResult.error.message !== "No announcements yet") {
            errors.push(noticesResult.error.message);
          }
        } else if (active) {
          setAnnouncements(noticesResult.data);
        }

        if (role === "teacher") {
          const studentsResult =
            await api.students.studentsControllerFindMyStudentsV1({
              auth: accessToken,
            });
          if (studentsResult.error) {
            if (studentsResult.error.message !== "No students found") {
              errors.push(studentsResult.error.message);
            }
          } else if (active) {
            setStudents(studentsResult.data);
          }
        }
      } catch (requestError) {
        errors.push(
          requestError instanceof Error
            ? requestError.message
            : "School data could not be loaded.",
        );
      } finally {
        if (active) {
          setLoadErrors(errors);
          setLoading(false);
        }
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [role, signOut]);

  const heading = role === "teacher" ? "Teacher dashboard" : "Student dashboard";

  return (
    <div className="space-y-6 p-5 sm:p-8">
      <header className="flex flex-wrap items-start justify-between gap-4 border-b pb-5">
        <div>
          <p className="text-sm text-muted-foreground">{school?.name}</p>
          <h1 className="mt-1 text-2xl font-semibold">{heading}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Welcome, {user?.firstName} {user?.lastName}
          </p>
        </div>
        <Button type="button" variant="outline" onClick={signOut}>
          Sign out
        </Button>
      </header>

      {loadErrors.length > 0 && (
        <div
          className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800"
          role="alert"
        >
          <p className="font-medium">Some school data could not be loaded.</p>
          <ul className="mt-2 list-inside list-disc">
            {loadErrors.map((message, index) => (
              <li key={`${message}-${index}`}>{message}</li>
            ))}
          </ul>
        </div>
      )}

      <section
        className="grid gap-4 sm:grid-cols-2"
        aria-label={`${role} account overview`}
      >
        {role === "teacher" ? (
          <article className="rounded-xl border bg-white p-5">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Students in your assigned classes</span>
              <Users size={18} />
            </div>
            <p className="mt-3 text-3xl font-semibold">
              {loading ? "—" : students.length}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              From the teacher&apos;s SchoolOS class assignments
            </p>
          </article>
        ) : (
          <article className="rounded-xl border bg-white p-5">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Admission number</span>
              <BookOpen size={18} />
            </div>
            <p className="mt-3 text-xl font-semibold">
              {user?.role === "student"
                ? user.student.admissionNumber
                : "Unavailable"}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Your SchoolOS student record
            </p>
          </article>
        )}

        <article className="rounded-xl border bg-white p-5">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>School announcements</span>
            <Megaphone size={18} />
          </div>
          <p className="mt-3 text-3xl font-semibold">
            {loading ? "—" : announcements.length}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Notices visible to your account role
          </p>
        </article>
      </section>

      {role === "student" && user?.role === "student" && (
        <section className="rounded-xl border bg-white p-5">
          <h2 className="font-semibold">My school record</h2>
          <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-muted-foreground">Class record</dt>
              <dd className="mt-1 font-medium">{user.student.classId}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">School email</dt>
              <dd className="mt-1 font-medium">{user.email}</dd>
            </div>
          </dl>
        </section>
      )}

      {role === "teacher" && (
        <section className="rounded-xl border bg-white p-5">
          <h2 className="font-semibold">My students</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Students from classes assigned to your teacher account.
          </p>
          {loading ? (
            <p className="mt-5 text-sm text-muted-foreground">
              Loading student records…
            </p>
          ) : students.length === 0 ? (
            <p className="mt-5 text-sm text-muted-foreground">
              No students are assigned to your classes yet.
            </p>
          ) : (
            <ul className="mt-4 divide-y">
              {students.map((student) => (
                <li
                  key={student.id}
                  className="flex flex-wrap justify-between gap-2 py-3 text-sm"
                >
                  <span className="font-medium">
                    {student.user.firstName} {student.user.lastName}
                  </span>
                  <span className="text-muted-foreground">
                    {student.admissionNumber}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      <section className="rounded-xl border bg-white p-5">
        <h2 className="font-semibold">School announcements</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Published notices your school has shared with your role.
        </p>
        {loading ? (
          <p className="mt-5 text-sm text-muted-foreground">
            Loading announcements…
          </p>
        ) : announcements.length === 0 ? (
          <p className="mt-5 text-sm text-muted-foreground">
            No announcements have been published for your account yet.
          </p>
        ) : (
          <ul className="mt-4 space-y-3">
            {announcements.map((announcement) => (
              <li key={announcement.id} className="rounded-lg border p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="font-medium">{announcement.title}</h3>
                  <span className="text-xs capitalize text-muted-foreground">
                    {announcement.priority}
                  </span>
                </div>
                <p className="mt-2 whitespace-pre-wrap text-sm text-muted-foreground">
                  {announcement.content}
                </p>
                <time
                  className="mt-3 block text-xs text-muted-foreground"
                  dateTime={new Date(announcement.createdAt).toISOString()}
                >
                  {new Date(announcement.createdAt).toLocaleDateString()}
                </time>
              </li>
            ))}
          </ul>
        )}
      </section>

      <p className="rounded-lg bg-stone-50 p-4 text-sm leading-6 text-stone-600">
        Timetables, assignments, attendance history, and grades are not yet
        available through the SchoolOS backend. This dashboard only displays
        data currently provided by SchoolOS.
      </p>
    </div>
  );
}
