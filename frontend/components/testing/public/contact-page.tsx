"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, CircleHelp } from "lucide-react";
import { Button } from "@/components/testing/ui/button";
import { Brand } from "@/components/testing/shared/brand";

export function ContactPage() {
  const router = useRouter();
  return <div className="testing-scope"><main className="contact-page">
    <header className="contact-header"><Brand onClick={() => router.push("/")} /><Link className="contact-back" href="/"><ArrowLeft />Back to SchoolOS</Link></header>
    <section className="contact-card">
      <span className="contact-icon"><CircleHelp /></span>
      <span className="eyebrow"><i />SchoolOS support</span>
      <h1>How can we help?</h1>
      <p>Support email and phone details have not been configured for this prototype. We won’t collect a message that cannot be delivered.</p>
      <div className="contact-guidance"><strong>Already part of a school?</strong><span>Contact your school administrator for account access, attendance, fees or student-record questions.</span></div>
      <div className="contact-guidance"><strong>Exploring SchoolOS?</strong><span>Review the product overview and practical answers before starting a school registration.</span></div>
      <div className="contact-actions"><Button asChild variant="outline"><Link href="/#faq">Read frequently asked questions</Link></Button><Button asChild><Link href="/register">Register a school <ArrowRight /></Link></Button></div>
    </section>
  </main></div>;
}
