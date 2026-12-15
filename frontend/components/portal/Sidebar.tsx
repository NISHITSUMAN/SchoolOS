"use client";
import { useAuthContext } from "@/contexts/AuthProvider";
import { Button } from "../ui/button";
import {
  Award,
  Bell,
  BookOpen,
  Calendar,
  Church,
  ClipboardCheck,
  CreditCard,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  LucideIcon,
  Receipt,
  Settings,
  User,
  User2,
  UserCheck,
  UserCircle,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface SidebarNavigationLink {
  icon: LucideIcon;
  link: string;
  text: string;
}

interface SidebarNavigation {
  name: string;
  links: SidebarNavigationLink[];
}

const adminNavigations: SidebarNavigation[] = [
  {
    name: "Overview",
    links: [{ icon: LayoutDashboard, link: "", text: "Dashboard" }],
  },
  {
    name: "Academic Structure",
    links: [
      {
        icon: Calendar,
        link: "/dashboard/admin/session",
        text: "Sessions & Terms",
      },
      {
        icon: GraduationCap,
        link: "/dashboard/admin/classes",
        text: "Classes & Arms",
      },
      { icon: BookOpen, link: "/dashboard/admin/subject", text: "Subjects" },
      {
        icon: UserCheck,
        link: "/dashboard/admin/teacher",
        text: "Teacher Assignments",
      },
    ],
  },
  {
    name: "People",
    links: [
      { icon: User2, link: "/dashboard/admin/people", text: "Students" },
      { icon: User2, link: "/dashboard/admin/guardians", text: "Guardians" },
      { icon: Church, link: "/dashboard/admin/staff", text: "Staff Directory" },
    ],
  },
  {
    name: "Academics Attendance",
    links: [
      {
        icon: ClipboardCheck,
        link: "/dashboard/admin/attendance",
        text: "Attendance Summary",
      },
      {
        icon: Award,
        link: "/dashboard/admin/scores",
        text: "Scores & Grading",
      },
    ],
  },
  {
    name: "Finance & Bursary",
    links: [
      {
        icon: Receipt,
        link: "/finance/fees",
        text: "Fee Structure & Invoices",
      },
      {
        icon: CreditCard,
        link: "/finance/payments",
        text: "Payments & Receipts",
      },
    ],
  },
  {
    name: "Administration",
    links: [
      {
        icon: Bell,
        link: "/administration/announcements",
        text: "Announcements",
      },
      {
        icon: Settings,
        link: "/administration/settings",
        text: "School Settings",
      },
    ],
  },
];

const teacherSidebarNavigation: SidebarNavigation[] = [
  {
    name: "Overview",
    links: [
      {
        icon: LayoutDashboard,
        link: "/dashboard",
        text: "Dashboard",
      },
    ],
  },
  {
    name: "Classroom Duties",
    links: [
      {
        icon: ClipboardCheck,
        link: "/classroom/attendance",
        text: "Mark Attendance",
      },
      {
        icon: Award,
        link: "/classroom/scores",
        text: "Enter Subject Scores",
      },
      {
        icon: Users,
        link: "/classroom/students",
        text: "My Students",
      },
    ],
  },
  {
    name: "School",
    links: [
      {
        icon: Bell,
        link: "/school/announcements",
        text: "Announcements",
      },
      {
        icon: User,
        link: "/school/profile",
        text: "My Profile",
      },
    ],
  },
];

const studentSidebarNavigation: SidebarNavigation[] = [
  {
    name: "Overview",
    links: [
      {
        icon: LayoutDashboard,
        link: "/dashboard",
        text: "Dashboard",
      },
    ],
  },
  {
    name: "Academics",
    links: [
      {
        icon: Award,
        link: "/academics/report-card",
        text: "My Report Card",
      },
      {
        icon: ClipboardCheck,
        link: "/academics/attendance",
        text: "Attendance History",
      },
    ],
  },
  {
    name: "Finance & Notices",
    links: [
      {
        icon: Receipt,
        link: "/finance/fees",
        text: "School Fees & Invoices",
      },
      {
        icon: Bell,
        link: "/notices/announcements",
        text: "Announcements",
      },
      {
        icon: User,
        link: "/notices/profile",
        text: "Profile",
      },
    ],
  },
];

const parentSidebarNavigation: SidebarNavigation[] = [
  {
    name: "Overview",
    links: [
      {
        icon: LayoutDashboard,
        link: "/dashboard",
        text: "Dashboard",
      },
    ],
  },
  {
    name: "Ward Management",
    links: [
      {
        icon: Users,
        link: "/wards",
        text: "My Wards",
      },
      {
        icon: Award,
        link: "/wards/report-cards",
        text: "Report Cards",
      },
      {
        icon: ClipboardCheck,
        link: "/wards/attendance",
        text: "Attendance",
      },
    ],
  },
  {
    name: "Bursary & Info",
    links: [
      {
        icon: Receipt,
        link: "/bursary/invoices",
        text: "Fee Invoices & Receipts",
      },
      {
        icon: Bell,
        link: "/info/announcements",
        text: "School Announcements",
      },
    ],
  },
];

export default function Sidebar() {
  const { user, school } = useAuthContext();
  // const navigations = user?.role === "student" ? adminNavigations
  const navigations =
    user?.role === "school_admin"
      ? adminNavigations
      : user?.role === "parent"
        ? parentSidebarNavigation
        : user?.role === "teacher"
          ? teacherSidebarNavigation
          : studentSidebarNavigation;

  return (
    <div className="bg-[#fdfcf9] h-full min-h-0 w-77.5 flex-col border-r hidden md:flex">
      <div className="flex shrink-0 gap-3 items-center mr-5 p-4">
        <Image src={"/logo.png"} alt={"SchoolOS LOGO"} width={40} height={40} />
        <div className="">
          <h1 className="font-bold">SchoolOs</h1>
          <p className="text-xs">{school?.name}</p>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">
        <div className="space-y-2">
          {navigations.map((navigation) => (
            <div key={navigation.name} className="space-y-2">
              <p className="text-xs uppercase font-semibold text-black/70">
                {navigation.name}
              </p>
              <div className="flex flex-col gap-y-1">
                {navigation.links.map((link, idx) => (
                  <Link key={idx} href={link.link}>
                    <Button
                      className={"w-full justify-start"}
                      variant={"ghost"}
                    >
                      <link.icon />
                      {link.text}
                    </Button>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-between p-4 border-t">
        <div className="flex gap-3 items-center">
          {" "}
          <div className="rounded-full p-3 bg-secondary">
            <p className="font-bold text-xs">
              {user?.firstName[0]}
              {user?.lastName[0]}
            </p>
          </div>
          <div className="text-xs">
            <p className="font-bold ">
              {user?.firstName} {user?.lastName}
            </p>
            <span className="text-[10px] text-zinc-500 capitalize">
              {" "}
              {user?.role.replace("_", " ")}
            </span>
          </div>
        </div>

        <Button variant={"destructive"}>
          <LogOut />
        </Button>
      </div>
    </div>
  );
}
