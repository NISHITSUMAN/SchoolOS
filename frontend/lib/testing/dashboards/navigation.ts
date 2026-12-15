import { Activity, BookOpen, CalendarDays, ClipboardCheck, FileText, LayoutDashboard, Megaphone, MoreHorizontal, Users } from "lucide-react";
import type { Role } from "@/lib/testing/types";

export const navMap: Record<Role, [string, [string, typeof LayoutDashboard][]][]> = {
  Teacher: [
    ["MY DAY", [["Overview", LayoutDashboard], ["Timetable", CalendarDays]]],
    ["TEACHING", [["My classes & subjects", BookOpen], ["Attendance register", ClipboardCheck], ["Assignments", FileText], ["Gradebook", Activity], ["Lesson plan", BookOpen], ["Exam details", ClipboardCheck], ["Online classes", Users], ["Online exam", ClipboardCheck]]],
    ["SCHOOL", [["Homework", FileText], ["Classwork", FileText], ["Announcements", Megaphone], ["Messages", Megaphone], ["Circulars", FileText], ["News", Activity], ["School diary", FileText], ["Holidays", CalendarDays], ["Activity", Activity], ["Library", BookOpen]]],
  ],
  Student: [
    ["LEARNING", [["Overview", LayoutDashboard], ["Timetable & classes", CalendarDays], ["Homework", FileText], ["Classwork", FileText], ["Lesson plan", BookOpen], ["Exam details", Activity], ["Online classes", Users], ["Online exam", ClipboardCheck], ["Assignments", FileText], ["Results", Activity]]],
    ["SCHOOL", [["Attendance", ClipboardCheck], ["School diary", CalendarDays], ["Messages", Megaphone], ["Circulars", FileText], ["News", Megaphone], ["Holidays", CalendarDays], ["Activity", Activity], ["Library", BookOpen], ["Route details", MoreHorizontal], ["Birthday", Users], ["Parent request", MoreHorizontal], ["My profile", Users]]],
  ],
};

export const titleMap: Record<string, string> = {
  Overview: "Overview",
  "Attendance register": "Attendance register",
  "My classes & subjects": "My classes & subjects",
  "Timetable & classes": "Timetable & classes",
  "Gradebook": "Assessments and gradebook",
  "School diary": "School diary",
  Circulars: "Circulars",
  News: "School news",
  Holidays: "Holidays and closures",
  Activity: "School activities",
  Library: "Library",
  "Route details": "Transport information",
  Birthday: "Class birthdays",
  "Parent request": "Contact the school",
  "Lesson plan": "Lesson plans",
  "Exam details": "Examination schedule",
  "Online classes": "Online classes",
  "Online exam": "Online exams",
};

export const descriptions: Record<string, string> = {
  Overview: "A role-specific view of the school work and actions relevant to you.",
  "Attendance register": "Record attendance for the classes you teach.",
  "Timetable": "Your scheduled classes and school events.",
  "Timetable & classes": "Your enrolled classes, subjects and weekly timetable.",
  "My classes & subjects": "Your combined class-teacher and subject-teaching responsibilities.",
  Assignments: "Review learning tasks, submissions and due dates.",
  Gradebook: "Review assessment submissions and grading work for your assigned classes.",
  Results: "Review results published for you by your school.",
  Attendance: "Review your attendance for the current term.",
  Homework: "Review and complete homework for your classes.",
  Classwork: "Review and complete classwork for your classes.",
  "Lesson plan": "Review lesson plans for your classes.",
  "Exam details": "Review your examination schedule.",
  "Online classes": "Review online classes shared by your school.",
  "Online exam": "Review online exams shared by your school.",
  Announcements: "Read school communication for your classes and audience.",
  Messages: "Read school communication shared with your classes.",
  Circulars: "Read circulars shared by your school.",
  News: "Read school news shared with your classes.",
  "School diary": "Review dates and reminders for your school day.",
  Holidays: "Review school holidays and closures.",
  Activity: "Review activities shared with the student community.",
  Library: "Search the sample school library catalogue.",
  "Route details": "Review your sample school transport information.",
  Birthday: "Review upcoming birthdays for your class.",
  "Parent request": "Contact your school about a student record or support request.",
  "My profile": "Review the sample identity details linked to your workspace.",
};
