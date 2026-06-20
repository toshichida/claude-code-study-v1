"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Clock, LogIn, LogOut, UserCircle2 } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { getStudents, getTodayShifts } from "@/lib/mock-data";
import type { Student } from "@/lib/types";
import { cn } from "@/lib/utils";

type ClockStatus = "idle" | "clocked_in" | "clocked_out";

interface ClockRecord {
  clockIn: string | null;
  clockOut: string | null;
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString("ja-JP", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

function formatDate(date: Date): string {
  return date.toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  });
}

export function ClockPanel() {
  const [now, setNow] = useState(new Date());
  const [selectedId, setSelectedId] = useState<string>("");
  const [status, setStatus] = useState<ClockStatus>("idle");
  const [record, setRecord] = useState<ClockRecord>({ clockIn: null, clockOut: null });
  const [confirmed, setConfirmed] = useState(false);

  const students = getStudents().filter((s) => s.status === "active");
  const todayShifts = getTodayShifts();

  const selectedStudent: Student | undefined = students.find(
    (s) => s.id === selectedId,
  );

  const todayShift = todayShifts.find((sh) => sh.studentId === selectedId);

  // 1秒ごとに時計を更新
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // 学生を切り替えたら状態リセット
  function handleSelectStudent(id: string) {
    setSelectedId(id);
    setStatus("idle");
    setRecord({ clockIn: null, clockOut: null });
    setConfirmed(false);
  }

  function handleClockIn() {
    const time = formatTime(now);
    setRecord((prev) => ({ ...prev, clockIn: time }));
    setStatus("clocked_in");
    flashConfirm();
  }

  function handleClockOut() {
    const time = formatTime(now);
    setRecord((prev) => ({ ...prev, clockOut: time }));
    setStatus("clocked_out");
    flashConfirm();
  }

  function flashConfirm() {
    setConfirmed(true);
    setTimeout(() => setConfirmed(false), 3000);
  }

  const canClockIn = selectedId !== "" && status === "idle";
  const canClockOut = selectedId !== "" && status === "clocked_in";

  return (
    <div className="mx-auto max-w-xl space-y-4">
      {/* 時計表示 */}
      <Card className="text-center">
        <CardContent className="pb-4 pt-6">
          <p className="text-sm text-muted-foreground">{formatDate(now)}</p>
          <p className="mt-1 font-mono text-6xl font-bold tracking-tight tabular-nums">
            {formatTime(now)}
          </p>
        </CardContent>
      </Card>

      {/* 学生選択 */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">学生を選択</CardTitle>
          <CardDescription>打刻する学生アルバイトを選んでください</CardDescription>
        </CardHeader>
        <CardContent>
          <Select value={selectedId} onValueChange={handleSelectStudent}>
            <SelectTrigger>
              <SelectValue placeholder="氏名を選択..." />
            </SelectTrigger>
            <SelectContent>
              {students.map((s) => (
                <SelectItem key={s.id} value={s.id}>
                  {s.name}（{s.faculty} {s.grade}年）
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {selectedStudent && (
            <div className="mt-4 flex items-center gap-3 rounded-lg bg-muted/50 p-3">
              <Avatar className="size-10">
                <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                  {selectedStudent.name.replace(" ", "").slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">{selectedStudent.name}</p>
                <p className="text-xs text-muted-foreground">
                  {selectedStudent.faculty} · {selectedStudent.grade}年 · 時給{" "}
                  ¥{selectedStudent.hourlyWage.toLocaleString()}
                </p>
              </div>
              <div className="ml-auto">
                <UserCircle2 className="size-5 text-muted-foreground" />
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* 本日のシフト */}
      {selectedStudent && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">本日のシフト</CardTitle>
          </CardHeader>
          <CardContent>
            {todayShift ? (
              <div className="flex items-center gap-3 rounded-lg border px-4 py-3">
                <Clock className="size-5 text-muted-foreground" />
                <div>
                  <p className="font-medium">
                    {todayShift.startTime} – {todayShift.endTime}
                  </p>
                  <p className="text-xs text-muted-foreground">{todayShift.role}</p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                本日のシフト登録はありません。
              </p>
            )}
          </CardContent>
        </Card>
      )}

      {/* 打刻ボタン */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">出退勤打刻</CardTitle>
          <CardDescription>
            {status === "idle" && "「出勤」ボタンを押して打刻してください。"}
            {status === "clocked_in" && `出勤打刻済み（${record.clockIn}）`}
            {status === "clocked_out" && "本日の打刻が完了しました。"}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Button
              size="lg"
              className="h-20 text-lg"
              disabled={!canClockIn}
              onClick={handleClockIn}
            >
              <LogIn className="mr-2 size-6" />
              出勤
            </Button>
            <Button
              size="lg"
              variant="secondary"
              className="h-20 text-lg"
              disabled={!canClockOut}
              onClick={handleClockOut}
            >
              <LogOut className="mr-2 size-6" />
              退勤
            </Button>
          </div>

          {/* 打刻サマリー */}
          {(record.clockIn || record.clockOut) && (
            <div className="rounded-lg border p-3 text-sm">
              <div className="flex items-center justify-between py-1">
                <span className="text-muted-foreground">出勤打刻</span>
                <span className="font-medium tabular-nums">
                  {record.clockIn ?? "—"}
                </span>
              </div>
              <Separator className="my-1" />
              <div className="flex items-center justify-between py-1">
                <span className="text-muted-foreground">退勤打刻</span>
                <span className="font-medium tabular-nums">
                  {record.clockOut ?? "—"}
                </span>
              </div>
              {record.clockIn && record.clockOut && (
                <>
                  <Separator className="my-1" />
                  <div className="flex items-center justify-between py-1">
                    <span className="text-muted-foreground">実働時間</span>
                    <span className="font-semibold">
                      {(() => {
                        const [ih, im, is_] = record.clockIn.split(":").map(Number);
                        const [oh, om, os] = record.clockOut.split(":").map(Number);
                        const inSec = ih * 3600 + im * 60 + is_;
                        const outSec = oh * 3600 + om * 60 + os;
                        const diff = Math.max(0, outSec - inSec);
                        const h = Math.floor(diff / 3600);
                        const m = Math.floor((diff % 3600) / 60);
                        return `${h}時間${m}分`;
                      })()}
                    </span>
                  </div>
                </>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* 打刻完了トースト風フラッシュ */}
      <div
        className={cn(
          "fixed bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-sm font-medium text-white shadow-lg transition-all duration-300",
          confirmed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none",
        )}
      >
        <CheckCircle2 className="size-4" />
        {status === "clocked_in" ? "出勤打刻が完了しました" : "退勤打刻が完了しました"}
      </div>
    </div>
  );
}
