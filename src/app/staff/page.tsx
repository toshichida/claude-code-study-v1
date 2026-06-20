import { Header } from "@/components/header";
import { StaffTable } from "@/components/staff/staff-table";

export default function StaffPage() {
  return (
    <>
      <Header title="スタッフ管理" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:p-6">
        <StaffTable />
      </main>
    </>
  );
}
