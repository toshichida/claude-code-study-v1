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
import { getPendingAttendance } from "@/lib/mock-data";
import { formatHours } from "@/lib/format";
import type { AttendanceRecord } from "@/lib/types";

export function PendingApprovals() {
  const [records, setRecords] = useState<AttendanceRecord[]>(
    getPendingAttendance(),
  );

  function decide(id: string, status: "approved" | "rejected") {
    setRecords((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r)),
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>承認待ちの勤怠</CardTitle>
        <CardDescription>
          内容を確認して承認または差戻ししてください
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>学生</TableHead>
              <TableHead>日付</TableHead>
              <TableHead>勤務</TableHead>
              <TableHead>実働</TableHead>
              <TableHead>区分</TableHead>
              <TableHead className="text-right">操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {records.map((r) => (
              <TableRow key={r.id}>
                <TableCell className="font-medium">{r.studentName}</TableCell>
                <TableCell className="text-muted-foreground">
                  {r.date.slice(5)}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {r.clockIn}–{r.clockOut}
                </TableCell>
                <TableCell>{formatHours(r.workedHours)}</TableCell>
                <TableCell>
                  <AttendanceFlagBadge flag={r.flag} />
                </TableCell>
                <TableCell className="text-right">
                  {r.status === "pending" ? (
                    <div className="flex justify-end gap-2">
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
                        差戻し
                      </Button>
                    </div>
                  ) : (
                    <AttendanceStatusBadge status={r.status} />
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
