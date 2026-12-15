"use client";

import React from "react";
import Header from "@/components/portal/Header";
import Sidebar from "@/components/portal/Sidebar";
import DialogProvider from "@/contexts/DialogProvider";
import AddAcademicSessionDialog from "@/components/dashboards/dialogs/AddAcademicSessionDialog";
import AddAcademicTermDialog from "@/components/dashboards/dialogs/AddAcademicTermDialog";
import AddClassroomDialog from "@/components/dashboards/dialogs/AddClassroomDialog";
import EditClassroomDialog from "@/components/dashboards/dialogs/EditClassroomDialog";

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DialogProvider>
      <div className="flex h-screen overflow-hidden">
        <Sidebar />
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
          <Header />
          <main className="min-h-0 min-w-0 flex-1 overflow-y-auto">
            {children}
          </main>
        </div>
      </div>
      <AddAcademicSessionDialog />
      <AddAcademicTermDialog />
      <AddClassroomDialog />
      <EditClassroomDialog />
    </DialogProvider>
  );
}
