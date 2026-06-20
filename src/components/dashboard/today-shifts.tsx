import { Clock } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ShiftStatusBadge } from "@/components/status-badge";
import { getTodayShifts } from "@/lib/mock-data";

export function TodayShifts() {
  const shifts = getTodayShifts();

  return (
    <Card>
      <CardHeader>
        <CardTitle>本日のシフト</CardTitle>
        <CardDescription>2026年6月20日(土)の勤務予定</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {shifts.map((shift) => (
          <div
            key={shift.id}
            className="flex items-center gap-3 rounded-lg border p-3"
          >
            <div className="flex w-24 items-center gap-1.5 text-sm font-medium">
              <Clock className="size-4 text-muted-foreground" />
              {shift.startTime}–{shift.endTime}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">
                {shift.studentName ?? (
                  <span className="text-destructive">担当者未定</span>
                )}
              </p>
              <p className="text-xs text-muted-foreground">{shift.role}</p>
            </div>
            <ShiftStatusBadge status={shift.status} />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
