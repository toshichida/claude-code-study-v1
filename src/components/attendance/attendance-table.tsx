"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AttendanceFlagBadge,
  AttendanceStatusBadge,
} from "@/components/status-badge";
import { getAttendanceRecords } from "@/lib/mock-data";
import { formatHours } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { AttendanceRecord, AttendanceStatus } from "@/lib/types";

type Filter = "all" | AttendanceStatus;

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "すべて" },
  { value: "pending", label: "承認待ち" },
  { value: "approved", label: "承認済み" },
  { value: "rejected", label: "差戻し" },
];

export function AttendanceTable() {
  const [records, setRecords] = useState<AttendanceRecord[]>(
    getAttendanceRecords(),
  );
  const [filter, setFilter] = useState<Filter>("all");

  function decide(id: string, status: "approved" | "rejected") {
    setRecords((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r)),
    );
  }

  const visible =
    filter === "all" ? records : records.filter((r) => r.status === filter);

  const pendingCount = records.filter((r) => r.status === "pending").length;

  return (
    <Card>
      <CardHeader>
        <CardTitle>勤怠記録</CardTitle>
        <CardDescription>
          承認待ちが {pendingCount} 件あります
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Tabs value={filter} onValueChange={(v) => setFilter(v as Filter)}>
          <TabsList>
            {filters.map((f) => (
              <TabsTrigger key={f.value} value={f.value}>
                {f.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>学生</TableHead>
              <TableHead>日付</TableHead>
              <TableHead>出勤</TableHead>
              <TableHead>退勤</TableHead>
              <TableHead>実働</TableHead>
              <TableHead>区分</TableHead>
              <TableHead>状態</TableHead>
              <TableHead className="text-right">操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {visible.map((r) => (
              <TableRow
                key={r.id}
                className={cn(
                  (r.flag === "absent" || r.flag === "late") &&
                    "bg-amber-50/60 dark:bg-amber-950/20",
                )}
              >
                <TableCell className="font-medium">{r.studentName}</TableCell>
                <TableCell className="text-muted-foreground">
                  {r.date}
                </TableCell>
                <TableCell>{r.clockIn}</TableCell>
                <TableCell>{r.clockOut}</TableCell>
                <TableCell>{formatHours(r.workedHours)}</TableCell>
                <TableCell>
                  <AttendanceFlagBadge flag={r.flag} />
                </TableCell>
                <TableCell>
                  <AttendanceStatusBadge status={r.status} />
                </TableCell>
                <TableCell className="text-right">
                  {r.status === "pending" ? (
                    <div className="flex justify-end gap-1">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => decide(r.id, "approved")}
                      >
                        <Check className="size-4" />
                        承認
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-destructive hover:text-destructive"
                        onClick={() => decide(r.id, "rejected")}
                      >
                        <X className="size-4" />
                      </Button>
                    </div>
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </TableCell>
              </TableRow>
            ))}
            {visible.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={8}
                  className="py-8 text-center text-muted-foreground"
                >
                  該当する勤怠記録はありません。
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
