import { Workspace } from "@/components/testing/dashboards/workspace";

export default function StaffDashboardPage() {
  return (
    <div className="testing-scope">
      <Workspace initialRole="Teacher" />
    </div>
  );
}
