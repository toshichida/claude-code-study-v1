import { Header } from "@/components/header";
import { AlertsPanel } from "@/components/dashboard/alerts-panel";
import { KpiCards } from "@/components/dashboard/kpi-cards";
import { PendingApprovals } from "@/components/dashboard/pending-approvals";
import { TodayShifts } from "@/components/dashboard/today-shifts";
import { WorkHoursChart } from "@/components/dashboard/work-hours-chart";

export default function DashboardPage() {
  return (
    <>
      <Header title="ダッシュボード" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:p-6">
        <KpiCards />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <WorkHoursChart />
          </div>
          <div>
            <AlertsPanel />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <PendingApprovals />
          </div>
          <div>
            <TodayShifts />
          </div>
        </div>
      </main>
    </>
  );
}
