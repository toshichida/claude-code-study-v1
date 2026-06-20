"use client";

import { useState } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { StaffStatusBadge } from "@/components/status-badge";
import { getStudents } from "@/lib/mock-data";
import { formatYen } from "@/lib/format";
import { cn } from "@/lib/utils";

const INCOME_THRESHOLD = 1030000; // 年収103万円の壁

export function StaffTable() {
  const [query, setQuery] = useState("");
  const students = getStudents();

  const visible = students.filter(
    (s) =>
      s.name.includes(query) ||
      s.nameKana.includes(query) ||
      s.faculty.includes(query),
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>スタッフ一覧</CardTitle>
        <CardDescription>
          登録されている学生アルバイト（全 {students.length} 名）
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Input
          placeholder="氏名・フリガナ・学部で検索..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="max-w-xs"
        />
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>氏名</TableHead>
              <TableHead>学部 / 学年</TableHead>
              <TableHead>時給</TableHead>
              <TableHead>今月の勤務</TableHead>
              <TableHead>今年の収入</TableHead>
              <TableHead>連絡先</TableHead>
              <TableHead>在籍状況</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {visible.map((s) => {
              const nearLimit = s.yearlyIncome >= INCOME_THRESHOLD * 0.9;
              return (
                <TableRow key={s.id}>
                  <TableCell>
                    <div className="font-medium">{s.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {s.nameKana}
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {s.faculty} / {s.grade}年
                  </TableCell>
                  <TableCell>{formatYen(s.hourlyWage)}</TableCell>
                  <TableCell>{s.monthlyHours}h</TableCell>
                  <TableCell
                    className={cn(
                      nearLimit && "font-semibold text-red-600 dark:text-red-400",
                    )}
                  >
                    {formatYen(s.yearlyIncome)}
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    <div>{s.email}</div>
                    <div>{s.phone}</div>
                  </TableCell>
                  <TableCell>
                    <StaffStatusBadge status={s.status} />
                  </TableCell>
                </TableRow>
              );
            })}
            {visible.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="py-8 text-center text-muted-foreground"
                >
                  該当するスタッフが見つかりません。
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
