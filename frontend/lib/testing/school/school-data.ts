import type { DirectoryRow } from "@/lib/testing/types";

export type Assignment = {
  id: string;
  teacher: string;
  responsibility: "Class Teacher" | "Subject Teacher";
  session: string;
  classSection: string;
  subject: string;
};

export type LearningAssignment = {
  id: string;
  title: string;
  subject: string;
  classSection: string;
  dueDate: string;
  description: string;
};

export type StudentMark = {
  id: string;
  student: string;
  classSection: string;
  subject: string;
  assessment: string;
  score: number;
  status: "Draft" | "Submitted" | "Published";
};

export type Announcement = {
  id: string;
  title: string;
  message: string;
  audience: string;
  postedAt: string;
  scope?: "general" | "class";
  classSection?: string;
  author?: string;
};

export type ClassTask = {
  id: string;
  kind: "Homework" | "Classwork";
  title: string;
  subject: string;
  classSection: string;
  dueDate: string;
  instructions: string;
  teacher: string;
  postedAt: string;
};

export type StudentRequest = {
  id: string;
  student: string;
  topic: string;
  message: string;
  status: "Received";
  postedAt: string;
};

export type SchoolData = {
  students: DirectoryRow[];
  assignments: Assignment[];
  learningAssignments: LearningAssignment[];
  marks: StudentMark[];
  reviewedAssignments: string[];
  attendance: Record<string, "Present" | "Absent" | "Late">;
  attendanceByDate?: Record<string, Record<string, "Present" | "Absent" | "Late">>;
  announcements: Announcement[];
  homework?: ClassTask[];
  completedHomework?: string[];
  studentRequests: StudentRequest[];
};

export const initialSchoolData: SchoolData = {
  students: [
    { name: "Maya Sharma", id: "ST-2026-0842", detail: "Year 10 · 10-A", status: "Active" },
    { name: "Daniel Okafor", id: "ST-2026-0839", detail: "Year 10 · 10-A", status: "Active" },
    { name: "Amina Yusuf", id: "ST-2026-0788", detail: "Year 9 · 9-B", status: "Active" },
    { name: "Leo Martinez", id: "ST-2026-0771", detail: "Year 8 · 8-A", status: "Pending" },
    { name: "Rohan Sharma", id: "ST-2026-0744", detail: "Year 7 · 7-B", status: "Active" },
  ],
  assignments: [
    { id: "AS-01", teacher: "Priya Nair", responsibility: "Class Teacher", session: "2026/2027", classSection: "Year 10 · 10-A", subject: "—" },
    { id: "AS-02", teacher: "Priya Nair", responsibility: "Subject Teacher", session: "2026/2027", classSection: "Year 10 · 10-A", subject: "Mathematics" },
    { id: "AS-03", teacher: "Priya Nair", responsibility: "Subject Teacher", session: "2026/2027", classSection: "Year 9 · 9-B", subject: "Mathematics" },
  ],
  learningAssignments: [
    { id: "LA-01", title: "Algebra practice", subject: "Mathematics", classSection: "Year 10 · 10-A", dueDate: "Thursday, 5 November", description: "Complete questions 1–12 in your workbook." },
    { id: "LA-02", title: "Science assessment", subject: "Science", classSection: "Year 10 · 10-A", dueDate: "Friday, 6 November", description: "Review the revision notes before the assessment." },
    { id: "LA-03", title: "Fractions worksheet", subject: "Mathematics", classSection: "Year 7 · 7-B", dueDate: "Monday, 9 November", description: "Complete the assigned practice problems." },
  ],
  marks: [
    { id: "MK-01", student: "Maya Sharma", classSection: "Year 10 · 10-A", subject: "Mathematics", assessment: "Term 1 examination", score: 84, status: "Published" },
    { id: "MK-02", student: "Maya Sharma", classSection: "Year 10 · 10-A", subject: "Science", assessment: "Term 1 examination", score: 79, status: "Published" },
    { id: "MK-03", student: "Maya Sharma", classSection: "Year 10 · 10-A", subject: "English", assessment: "Term 1 examination", score: 88, status: "Published" },
    { id: "MK-04", student: "Rohan Sharma", classSection: "Year 7 · 7-B", subject: "Mathematics", assessment: "Term 1 examination", score: 81, status: "Published" },
    { id: "MK-05", student: "Amina Yusuf", classSection: "Year 9 · 9-B", subject: "Mathematics", assessment: "Term 1 examination", score: 76, status: "Submitted" },
  ],
  reviewedAssignments: [],
  attendance: {
    "ST-2026-0842": "Present",
    "ST-2026-0839": "Present",
    "ST-2026-0788": "Present",
    "ST-2026-0771": "Absent",
    "ST-2026-0744": "Present",
  },
  attendanceByDate: {
    "2026-10-29": {
      "ST-2026-0842": "Present",
      "ST-2026-0839": "Present",
      "ST-2026-0788": "Present",
      "ST-2026-0771": "Absent",
      "ST-2026-0744": "Present",
    },
  },
  announcements: [
    { id: "AN-01", title: "Sports Day 2026", message: "Annual sports day is scheduled for October 31. Students should wear their house colours.", audience: "All families", postedAt: "2 days ago", scope: "general", author: "School" },
  ],
  homework: [
    { id: "HW-01", kind: "Homework", title: "Algebra practice", subject: "Mathematics", classSection: "Year 10 · 10-A", dueDate: "2026-11-05", instructions: "Complete questions 1–12 in your workbook.", teacher: "Priya Nair", postedAt: "Today" },
    { id: "HW-02", kind: "Classwork", title: "Fractions worksheet", subject: "Mathematics", classSection: "Year 7 · 7-B", dueDate: "2026-11-09", instructions: "Complete the assigned practice problems.", teacher: "Priya Nair", postedAt: "Today" },
  ],
  completedHomework: [],
  studentRequests: [],
};

export function isSchoolData(value: unknown): value is SchoolData {
  if (!value || typeof value !== "object") return false;
  const data = value as Record<string, unknown>;
  return ["students", "assignments", "learningAssignments", "marks", "reviewedAssignments", "announcements", "studentRequests"].every((key) => Array.isArray(data[key]))
    && Boolean(data.attendance && typeof data.attendance === "object");
}
