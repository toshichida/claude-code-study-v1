// 表示用フォーマッタとラベル定義

import type {
  AttendanceFlag,
  AttendanceStatus,
  ShiftStatus,
  StaffStatus,
} from "./types";

/** 円表記 (例: ¥598,500) */
export function formatYen(value: number): string {
  return `¥${value.toLocaleString("ja-JP")}`;
}

/** 時間表記 (例: 526h) */
export function formatHours(value: number): string {
  return `${value.toLocaleString("ja-JP")}h`;
}

/** 前月比などの符号付きパーセント (例: +6.8%) */
export function formatDelta(value: number): string {
  const sign = value > 0 ? "+" : "";
  return `${sign}${value}%`;
}

export const staffStatusLabel: Record<StaffStatus, string> = {
  active: "在籍",
  suspended: "休止",
  graduated: "卒業",
};

export const attendanceStatusLabel: Record<AttendanceStatus, string> = {
  pending: "承認待ち",
  approved: "承認済み",
  rejected: "差戻し",
};

export const attendanceFlagLabel: Record<AttendanceFlag, string> = {
  normal: "通常",
  late: "遅刻",
  absent: "欠勤",
  early_leave: "早退",
};

export const shiftStatusLabel: Record<ShiftStatus, string> = {
  requested: "希望提出",
  confirmed: "確定",
  vacant: "欠員",
};
