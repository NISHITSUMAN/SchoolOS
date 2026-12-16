import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/testing/ui/button";
import { Card, CardContent } from "@/components/testing/ui/card";
import { Brand } from "@/components/testing/shared/brand";

export default function PreviewPage() {
  if (process.env.NODE_ENV !== "development") notFound();

  return <div className="testing-scope">
    <main className="auth-screen">
      <section className="auth-card">
        <Brand />
        <h1>Explore the dashboard preview</h1>
        <p>Choose a sample role to browse its pages. This local preview uses sample data only and does not sign in or connect to the backend.</p>
        <div className="role-grid">
          <Card className="role-card">
            <CardContent>
              <h2>Teacher workspace</h2>
              <p>Explore classes, attendance, assignments, gradebook and school pages.</p>
              <Button asChild><Link href="/preview/teacher">Open teacher preview <ArrowRight /></Link></Button>
            </CardContent>
          </Card>
          <Card className="role-card">
            <CardContent>
              <h2>Student workspace</h2>
              <p>Explore timetable, learning work, results and student services.</p>
              <Button asChild><Link href="/preview/student">Open student preview <ArrowRight /></Link></Button>
            </CardContent>
          </Card>
        </div>
        <p><Link href="/">Back to public landing page</Link></p>
      </section>
    </main>
  </div>;
}
