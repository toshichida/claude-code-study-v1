"use client";

import { useState } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShiftStatusBadge } from "@/components/status-badge";
import { getShifts } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import type { Shift } from "@/lib/types";

const weekDays = ["月", "火", "水", "木", "金"];

export function ShiftBoard() {
  const [shifts, setShifts] = useState<Shift[]>(getShifts());

  function confirm(id: string) {
    setShifts((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: "confirmed" } : s)),
    );
  }

  const requested = shifts.filter((s) => s.status === "requested");

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>週間シフト表</CardTitle>
          <CardDescription>2026年6月22日週（月〜金）</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {weekDays.map((day) => {
              const dayShifts = shifts.filter((s) => s.dayOfWeek === day);
              return (
                <div key={day} className="rounded-lg border p-2">
                  <div className="mb-2 text-center text-sm font-semibold">
                    {day}曜
                  </div>
                  <div className="space-y-2">
                    {dayShifts.length === 0 && (
                      <p className="py-4 text-center text-xs text-muted-foreground">
                        予定なし
                      </p>
                    )}
                    {dayShifts.map((s) => (
                      <div
                        key={s.id}
                        className={cn(
                          "rounded-md border p-2 text-xs",
                          s.status === "vacant" &&
                            "border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950/40",
                          s.status === "confirmed" &&
                            "border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/40",
                        )}
                      >
                        <div className="font-medium">
                          {s.startTime}–{s.endTime}
                        </div>
                        <div className="text-muted-foreground">{s.role}</div>
                        <div className="mt-1">
                          {s.studentName ?? (
                            <span className="text-destructive">欠員</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>シフト希望の確定</CardTitle>
          <CardDescription>
            学生から提出された希望を確認して確定します
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {requested.length === 0 && (
            <p className="text-sm text-muted-foreground">
              未確定の希望はありません。
            </p>
          )}
          {requested.map((s) => (
            <div
              key={s.id}
              className="flex items-center gap-3 rounded-lg border p-3"
            >
              <div className="w-28 text-sm text-muted-foreground">
                {s.date.slice(5)}（{s.dayOfWeek}）
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">{s.studentName}</p>
                <p className="text-xs text-muted-foreground">
                  {s.startTime}–{s.endTime}・{s.role}
                </p>
              </div>
              <ShiftStatusBadge status={s.status} />
              <Button size="sm" onClick={() => confirm(s.id)}>
                確定する
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
