"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  ClipboardCheck,
  FileText,
  LayoutDashboard,
  Menu,
  Megaphone,
  School,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  ["Features", "#features"],
  ["Workspaces", "#workspaces"],
  ["Security", "#security"],
  ["FAQ", "#faq"],
] as const;

const previewData = {
  Teacher: {
    title: "Teacher workspace",
    description: "See your assigned students and school updates.",
    metrics: [
      ["My students", "School data"],
      ["School notices", "Live"],
      ["Attendance", "Backend API"],
      ["Assignments", "Not available"],
    ],
  },
  Student: {
    title: "Student workspace",
    description: "See your school profile and student notices.",
    metrics: [
      ["My class", "School data"],
      ["Admission", "Private"],
      ["School notices", "Live"],
      ["Results", "Not available"],
    ],
  },
};

export function LandingPage() {
  const [preview, setPreview] = useState<keyof typeof previewData>("Teacher");
  const [mobileNav, setMobileNav] = useState(false);
  const content = previewData[preview];

  return (
    <div className="min-h-screen bg-white text-stone-800">
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2 font-bold text-slate-900">
            <span className="grid size-9 place-items-center rounded-lg bg-slate-900 text-white">
              <School size={19} />
            </span>
            SchoolOS
          </Link>
          <nav className="hidden items-center gap-7 text-sm text-stone-600 md:flex" aria-label="Main navigation">
            {links.map(([label, href]) => (
              <a key={label} href={href} className="hover:text-slate-900">
                {label}
              </a>
            ))}
          </nav>
          <div className="hidden items-center gap-2 sm:flex">
            <Button variant="ghost" render={<Link href="/login" />}>
              Log in
            </Button>
            <Button render={<Link href="/register" />}>Register school</Button>
          </div>
          <Button
            variant="outline"
            size="icon"
            className="sm:hidden"
            aria-label={mobileNav ? "Close menu" : "Open menu"}
            onClick={() => setMobileNav((open) => !open)}
          >
            {mobileNav ? <X /> : <Menu />}
          </Button>
          {mobileNav && (
            <nav
              className="absolute inset-x-0 top-16 flex flex-col gap-3 border-b bg-white p-5 shadow-md sm:hidden"
              aria-label="Mobile navigation"
            >
              {links.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setMobileNav(false)}
                  className="py-1 text-sm text-stone-700"
                >
                  {label}
                </a>
              ))}
              <Button variant="outline" render={<Link href="/login" />}>
                Log in
              </Button>
              <Button render={<Link href="/register" />}>Register school</Button>
            </nav>
          )}
        </div>
      </header>

      <main>
        <section className="px-4 pb-12 pt-16 text-center sm:px-6 sm:pt-20">
          <span className="inline-flex items-center gap-2 text-sm font-medium text-slate-600">
            <i className="size-2 rounded-full bg-emerald-600" />
            School records and daily operations, connected
          </span>
          <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
            Run your school from one place.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-stone-600 sm:text-lg">
            Set up your school, organize classes and people, and share
            announcements with role-based access for administrators, teachers,
            students, and families.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Button size="lg" render={<Link href="/register" />}>
              Create your school <ArrowRight />
            </Button>
            <Button size="lg" variant="outline" render={<Link href="#features" />}>
              Explore SchoolOS
            </Button>
          </div>
          <p className="mt-5 text-xs text-stone-500">
            School-issued accounts. Role-specific access.
          </p>
        </section>

        <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-6" aria-label="SchoolOS workspace preview">
          <div className="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-xl shadow-slate-900/5">
            <div className="flex h-11 items-center gap-2 border-b px-4">
              <i className="size-2 rounded-full bg-stone-300" />
              <i className="size-2 rounded-full bg-stone-300" />
              <i className="size-2 rounded-full bg-stone-300" />
              <span className="ml-auto text-xs text-stone-500">
                Example workspace layout
              </span>
            </div>
            <div className="grid min-h-72 md:grid-cols-[190px_1fr]">
              <aside className="hidden border-r bg-stone-50 p-4 md:block">
                <p className="mb-5 flex items-center gap-2 font-bold text-slate-800">
                  <School size={17} /> SchoolOS
                </p>
                {[
                  [LayoutDashboard, "Overview"],
                  [CalendarDays, "Classes"],
                  [ClipboardCheck, "Attendance"],
                  [Megaphone, "Announcements"],
                ].map(([Icon, label]) => {
                  const ItemIcon = Icon as LucideIcon;
                  return (
                    <div
                      key={label as string}
                      className="mb-1 flex items-center gap-2 rounded-md px-2 py-2 text-xs text-stone-600"
                    >
                      <ItemIcon size={15} />
                      {label as string}
                    </div>
                  );
                })}
              </aside>
              <div className="p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-semibold text-slate-900">
                      {content.title}
                    </h2>
                    <p className="mt-1 text-sm text-stone-500">
                      {content.description}
                    </p>
                  </div>
                  <div className="flex gap-1 rounded-md border p-1" role="tablist" aria-label="Preview role">
                    {(["Teacher", "Student"] as const).map((role) => (
                      <Button
                        key={role}
                        size="sm"
                        variant={preview === role ? "secondary" : "ghost"}
                        role="tab"
                        aria-selected={preview === role}
                        onClick={() => setPreview(role)}
                      >
                        {role}
                      </Button>
                    ))}
                  </div>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
                  {content.metrics.map(([label, value]) => (
                    <div key={label} className="rounded-lg border p-3">
                      <span className="text-xs text-stone-500">{label}</span>
                      <strong className="mt-2 block text-sm font-semibold text-slate-900">
                        {value}
                      </strong>
                    </div>
                  ))}
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border p-4">
                    <h3 className="flex items-center gap-2 text-sm font-semibold">
                      <Activity size={16} /> School records
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-stone-600">
                      Dashboard data is read from your SchoolOS account and
                      school records, not from demo profiles.
                    </p>
                  </div>
                  <div className="rounded-lg border p-4">
                    <h3 className="flex items-center gap-2 text-sm font-semibold">
                      <Megaphone size={16} /> School announcements
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-stone-600">
                      Notices are filtered by the audience your role is allowed
                      to see.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="bg-stone-50 px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto mb-9 max-w-2xl text-center">
              <p className="text-sm font-semibold text-slate-700">
                School operations, connected
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                Everyday records in one clear view.
              </h2>
              <p className="mt-3 text-sm leading-6 text-stone-600">
                The current SchoolOS backend supports school setup, users,
                classes, academic sessions, subjects, and announcements.
              </p>
            </div>
            <div className="grid border-l border-t border-stone-200 sm:grid-cols-2 lg:grid-cols-4">
              {[
                [Users, "Students & families", "Maintain school-scoped student and guardian records."],
                [BookOpen, "Classes & subjects", "Organize class structures and subject records."],
                [CalendarDays, "Academic sessions", "Manage school sessions and terms."],
                [Megaphone, "Announcements", "Share notices with role-filtered audiences."],
                [ClipboardCheck, "Role access", "Keep school administrators, teachers, and students in their own workspace."],
                [FileText, "School registration", "Create the school portal and administrator account."],
                [ShieldCheck, "School-scoped records", "Use the authenticated account to scope protected API data."],
                [Activity, "More modules ahead", "Timetables, assignments, grades, and fees need backend APIs before they can be live."],
              ].map(([Icon, title, description]) => {
                const FeatureIcon = Icon as LucideIcon;
                return (
                  <article
                    key={title as string}
                    className="min-h-44 border-b border-r border-stone-200 bg-white p-5"
                  >
                    <FeatureIcon className="text-slate-700" size={19} />
                    <h3 className="mt-4 text-sm font-semibold text-slate-900">
                      {title as string}
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-stone-600">
                      {description as string}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="workspaces" className="px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto mb-8 max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                One school. The right view for each role.
              </h2>
              <p className="mt-3 text-sm text-stone-600">
                Role selection is determined by the authenticated account, not
                by a dashboard switcher.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {[
                ["School administrator", "Register the school, manage records, and access school administration."],
                ["Teacher", "View your assigned students and staff-audience notices."],
                ["Student", "View your own enrollment profile and student-audience notices."],
              ].map(([role, description]) => (
                <article key={role} className="rounded-xl border p-5">
                  <h3 className="font-semibold text-slate-900">{role}</h3>
                  <p className="mt-2 text-sm leading-6 text-stone-600">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="security" className="bg-slate-900 px-4 py-12 text-white sm:px-6">
          <div className="mx-auto flex max-w-6xl flex-col justify-between gap-7 md:flex-row md:items-center">
            <div className="max-w-3xl">
              <ShieldCheck size={25} />
              <h2 className="mt-3 text-2xl font-bold">
                Role-aware access backed by SchoolOS APIs.
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-200">
                The frontend routes users to their own role workspace, while
                protected SchoolOS API endpoints enforce authentication and
                role restrictions for school data.
              </p>
            </div>
            <div className="grid shrink-0 gap-2 text-sm text-slate-100">
              <span className="flex items-center gap-2"><Check size={16} />Authenticated email sign-in</span>
              <span className="flex items-center gap-2"><Check size={16} />School-scoped records</span>
              <span className="flex items-center gap-2"><Check size={16} />Role-based API guards</span>
            </div>
          </div>
        </section>

        <section id="faq" className="px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-6 text-center text-3xl font-bold text-slate-900">
              Frequently asked questions
            </h2>
            {[
              ["How does school registration work?", "The registration form calls the SchoolOS backend to create the school and its administrator account. It requires the official school details and ministry accreditation number."],
              ["How do teachers and students get accounts?", "A school administrator creates staff and student accounts in the school system and provides their login details."],
              ["Can users register as teachers or students themselves?", "No. Teacher and student accounts are provisioned by a school administrator."],
              ["Does SchoolOS support timetable, assignments, or grade results?", "Those records do not currently have backend endpoints in this repository, so the role dashboards do not show fabricated data for them."],
              ["How do I reset a forgotten password?", "Password recovery is not available in the current backend. Contact your school administrator for account support."],
            ].map(([question, answer]) => (
              <details key={question} className="border-b border-stone-200 py-4">
                <summary className="cursor-pointer font-medium text-slate-900">
                  {question}
                </summary>
                <p className="mt-3 text-sm leading-6 text-stone-600">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t bg-stone-50 px-4 py-8 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-5 sm:flex-row">
          <div>
            <Link href="/" className="font-bold text-slate-900">SchoolOS</Link>
            <p className="mt-1 text-xs text-stone-500">
              School records and operations, connected.
            </p>
          </div>
          <nav className="flex flex-wrap gap-5 text-xs text-stone-600" aria-label="Footer navigation">
            {links.map(([label, href]) => (
              <a key={label} href={href}>{label}</a>
            ))}
            <Link href="/contact">Contact</Link>
            <Link href="/login">Log in</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
