import Link from "next/link";
import { ArrowLeft, ArrowRight, CircleHelp, School } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ContactPage() {
  return (
    <main className="min-h-screen bg-stone-50 px-4 pb-16">
      <header className="mx-auto flex h-16 max-w-5xl items-center justify-between border-b border-stone-200">
        <Link href="/" className="flex items-center gap-2 font-bold text-slate-900">
          <span className="grid size-9 place-items-center rounded-lg bg-slate-900 text-white">
            <School size={19} />
          </span>
          SchoolOS
        </Link>
        <Link href="/" className="flex items-center gap-2 text-sm text-stone-600">
          <ArrowLeft size={16} /> Back to SchoolOS
        </Link>
      </header>
      <section className="mx-auto mt-12 max-w-xl rounded-xl border border-stone-200 bg-white p-7 shadow-sm sm:p-9">
        <CircleHelp className="text-slate-700" size={24} />
        <p className="mt-4 text-sm font-semibold text-slate-700">SchoolOS support</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">How can we help?</h1>
        <p className="mt-3 text-sm leading-6 text-stone-600">
          Support email and phone details have not been configured. We will not
          collect a message that cannot be delivered.
        </p>
        <div className="mt-6 space-y-3">
          <div className="rounded-lg border bg-stone-50 p-4">
            <strong className="text-sm">Already part of a school?</strong>
            <p className="mt-1 text-sm text-stone-600">
              Contact your school administrator for account access and school
              record questions.
            </p>
          </div>
          <div className="rounded-lg border bg-stone-50 p-4">
            <strong className="text-sm">Exploring SchoolOS?</strong>
            <p className="mt-1 text-sm text-stone-600">
              Review the product overview and FAQs before registering a school.
            </p>
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button variant="outline" render={<Link href="/#faq" />}>
            Read the FAQs
          </Button>
          <Button render={<Link href="/register" />}>
            Register a school <ArrowRight size={16} />
          </Button>
        </div>
      </section>
    </main>
  );
}
