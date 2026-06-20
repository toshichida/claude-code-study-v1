import { Header } from "@/components/header";
import { AttendanceTable } from "@/components/attendance/attendance-table";

export default function AttendancePage() {
  return (
    <>
      <Header title="勤怠管理" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:p-6">
        <AttendanceTable />
      </main>
    </>
  );
}
