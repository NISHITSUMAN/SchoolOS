"use client";
import React from "react";
import Header from "@/components/portal/Header";
import Sidebar from "@/components/portal/Sidebar";
import AuthProvider from "@/contexts/AuthProvider";
import DialogProvider from "@/contexts/DialogProvider";
import AddAcademicSessionDialog from "@/components/dashboards/dialogs/AddAcademicSessionDialog";
import AddAcademicTermDialog from "@/components/dashboards/dialogs/AddAcademicTermDialog";
import AddClassroomDialog from "@/components/dashboards/dialogs/AddClassroomDialog";
import EditClassroomDialog from "@/components/dashboards/dialogs/EditClassroomDialog";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <DialogProvider>
        <div className="flex h-screen  overflow-hidden">
          <Sidebar />
          <div className="flex flex-1 flex-col min-h-0 overflow-hidden">
            <Header />
            <main className="flex-1 min-w-0 min-h-0 overflow-y-auto">
              {children}
            </main>
          </div>
        </div>
        <AddAcademicSessionDialog />
        <AddAcademicTermDialog />
        <AddClassroomDialog />
        <EditClassroomDialog />
      </DialogProvider>
    </AuthProvider>
  );
}
