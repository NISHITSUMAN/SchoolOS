"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/testing/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/testing/ui/table";
import { ScheduleList, WorkList } from "@/components/testing/dashboards/dashboard-primitives";
import { useSchoolData } from "@/lib/testing/school/school-data-provider";

export function AcademicPage({ page, onNavigate }: { page: string; onNavigate: (page: string) => void }) {
  const { data } = useSchoolData();
  if (page === "Timetable" || page === "Timetable & classes") {
    return <section className="feature-page"><Card className="directory-card"><CardHeader><div><CardTitle>Thursday · 29 October</CardTitle><p className="feature-subtitle">Apex Royal College · 2026/2027 academic session · sample schedule</p></div></CardHeader><CardContent><ScheduleList items={[["09:00", "Form · Year 10-A", "Room 14 · Priya Nair"], ["10:30", "Mathematics · Year 10-A", "Room 14 · Priya Nair"], ["12:00", "Science · Year 9-B", "Lab 02 · David Mensah"], ["14:00", "Sports Day planning", "Main campus · School event"]]} /></CardContent></Card></section>;
  }
  if (page === "My classes & subjects") {
    return <section className="feature-page">
      <div className="prototype-notice"><strong>One teacher account, multiple responsibilities.</strong>Class Teacher and Subject Teacher are assignments, not separate accounts. This view combines responsibilities for the current sample session.</div>
      <Card className="directory-card"><div className="feature-table-heading"><div><h2>Priya Nair’s teaching assignments</h2><p>Academic session · 2026/2027</p></div><span>{data.assignments.length} assignments</span></div>
        <div className="table-scroll"><Table className="data-table"><TableHeader><TableRow><TableHead>Responsibility</TableHead><TableHead>Class / section</TableHead><TableHead>Subject</TableHead><TableHead>Session</TableHead></TableRow></TableHeader><TableBody>{data.assignments.map((item) => <TableRow key={item.id}><TableCell>{item.responsibility}</TableCell><TableCell>{item.classSection}</TableCell><TableCell>{item.subject}</TableCell><TableCell>{item.session}</TableCell></TableRow>)}</TableBody></Table></div>
      </Card>
    </section>;
  }
  return <section className="feature-page"><div className="prototype-notice"><strong>{page}</strong>This section uses local demonstration records.</div>
    <Card className="directory-card"><div className="feature-table-heading"><div><h2>{page}</h2><p>Current sample school workspace</p></div></div><WorkList onNavigate={onNavigate} items={[
      { title: "Review your timetable", detail: "See classes scheduled for today.", status: "Available", destination: "Timetable" },
      { title: "Open assignments", detail: "Review current learning work.", status: "Available", destination: "Assignments" },
    ]} /></Card>
  </section>;
}
