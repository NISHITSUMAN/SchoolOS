import type { ReactNode } from "react";
import Header from "@/components/parents/Header";
import Sidebar from "@/components/parents/Sidebar";
import AuthProvider from "@/contexts/AuthProvider";

export const instant = false;

export default function ParentsDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <AuthProvider>
      <div className="flex h-screen overflow-hidden">
        <Sidebar />
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
          <Header />
          <main className="min-h-0 min-w-0 flex-1 overflow-y-auto">
            {children}
          </main>
        </div>
      </div>
    </AuthProvider>
  );
}