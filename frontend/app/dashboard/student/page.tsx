import { Workspace } from "@/components/testing/dashboards/workspace";

export default function StudentDashboardPage() {
  return (
    <div className="testing-scope">
      <Workspace initialRole="Student" />
    </div>
  );
}
