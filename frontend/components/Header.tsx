import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";

const navigationLinks = [
  { label: "Campus Governance", href: "/#Architecture" },
  { label: "Stakeholder Workspaces", href: "/#Stakeholder%20Workspaces" },
  { label: "Core Modules", href: "/#Core%20Modules" },
  { label: "Operations", href: "/#Operations" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border border-zinc-200 bg-white px-4 py-2">
      <div className="flex w-full items-center justify-between">
        <Link href="/" aria-label="SchoolOS home" className="flex items-center">
          <Image
            src="/logo.png"
            alt="SchoolOS Logo"
            width={40}
            height={40}
          />
          <div className="ml-2 flex flex-col items-start">
            <h2 className="text-lg font-bold tracking-tight text-zinc-900">
              SchoolOs
            </h2>
            <p className="text-[12px] text-zinc-500/70">
              Multi-Campus Education Management
            </p>
          </div>
        </Link>

        <nav aria-label="Main navigation" className="flex items-center justify-center">
          <ul className="flex items-center gap-4">
            {navigationLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-xs font-semibold text-slate-500 hover:text-black"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/register">
            <Button className="cursor-pointer border border-zinc-200 bg-white text-black hover:bg-zinc-100">
              Register School
            </Button>
          </Link>
          <Link href="/login">
            <Button className="cursor-pointer">
              Login
              <ArrowRight />
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
