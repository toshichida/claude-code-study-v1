import { Header } from "@/components/header";
import { ShiftBoard } from "@/components/shifts/shift-board";

export default function ShiftsPage() {
  return (
    <>
      <Header title="シフト管理" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:p-6">
        <ShiftBoard />
      </main>
    </>
  );
}
