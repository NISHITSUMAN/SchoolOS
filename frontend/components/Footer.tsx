"use client";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

const sectionLinks = [
  { label: "Campus Governance", href: "/#Architecture" },
  { label: "Stakeholder Workspaces", href: "/#Stakeholder%20Workspaces" },
  { label: "Core Modules", href: "/#Core%20Modules" },
  { label: "Operations", href: "/#Operations" },
];

export default function Footer() {
  return (
    <footer className="w-full bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="SchoolOs logo"
                width={48}
                height={48}
              />
              <span className="text-xl font-bold tracking-tight">SchoolOs</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-zinc-400">
              A unified school management platform for campuses, educators,
              students, and families.
            </p>
          </div>

          <nav aria-label="Footer sections">
            <h2 className="mb-4 text-sm font-semibold">Explore</h2>
            <ul className="space-y-3">
              {sectionLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-zinc-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Account links">
            <h2 className="mb-4 text-sm font-semibold">Get started</h2>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/auth"
                  className="text-sm text-zinc-400 transition-colors hover:text-white"
                >
                  Sign in
                </Link>
              </li>
              <li>
                <Link
                  href="/auth"
                  className="text-sm text-zinc-400 transition-colors hover:text-white"
                >
                  Register your school
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-zinc-800 pt-5 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 SchoolOs. All rights reserved.</p>
          <p>School management for connected communities.</p>
        </div>
      </div>
    </footer>
  );
}
