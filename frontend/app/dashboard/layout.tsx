import type { ReactNode } from "react";
import AuthProvider from "@/contexts/AuthProvider";

export const instant = false;

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <AuthProvider>{children}</AuthProvider>;
}
