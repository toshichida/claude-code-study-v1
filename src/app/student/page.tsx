import { Header } from "@/components/header";
import { ClockPanel } from "@/components/student/clock-panel";

export default function StudentClockPage() {
  return (
    <>
      <Header title="出退勤打刻" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:p-6">
        <ClockPanel />
      </main>
    </>
  );
}
