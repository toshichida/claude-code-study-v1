// アルバイト管理システム ドメイン型定義
// 将来 Neon(Postgres) のスキーマに流用しやすいよう、ここに集約する。

/** 学生スタッフの在籍状況 */
export type StaffStatus = "active" | "suspended" | "graduated";

/** 学生スタッフ（アルバイト） */
export interface Student {
  id: string;
  name: string;
  nameKana: string;
  faculty: string; // 学部
  grade: number; // 学年 (1-4)
  hourlyWage: number; // 時給(円)
  email: string;
  phone: string;
  status: StaffStatus;
  /** 今月の累計勤務時間(h) */
  monthlyHours: number;
  /** 今年の累計収入(円) — 103万円の壁判定用 */
  yearlyIncome: number;
}

/** 勤怠レコードのステータス */
export type AttendanceStatus =
  | "pending" // 承認待ち
  | "approved" // 承認済み
  | "rejected"; // 差戻し

/** 勤怠の特記事項 */
export type AttendanceFlag = "normal" | "late" | "absent" | "early_leave";

/** 勤怠レコード */
export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  date: string; // YYYY-MM-DD
  clockIn: string; // HH:mm
  clockOut: string; // HH:mm
  workedHours: number; // 実働時間(h)
  status: AttendanceStatus;
  flag: AttendanceFlag;
}

/** シフトのステータス */
export type ShiftStatus =
  | "requested" // 希望提出
  | "confirmed" // 確定
  | "vacant"; // 欠員

/** シフト枠 */
export interface Shift {
  id: string;
  studentId: string | null;
  studentName: string | null;
  date: string; // YYYY-MM-DD
  dayOfWeek: string; // 月〜日
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  role: string; // 担当業務
  status: ShiftStatus;
}

/** アラート種別 */
export type AlertLevel = "warning" | "danger" | "info";

/** アラート/通知 */
export interface AlertItem {
  id: string;
  level: AlertLevel;
  title: string;
  description: string;
  createdAt: string; // YYYY-MM-DD
}

/** KPI サマリー */
export interface DashboardKpi {
  activeStaffCount: number;
  activeStaffDeltaPct: number; // 前月比(%)
  todayScheduled: number; // 本日のシフト予定人数
  todayClockedIn: number; // 本日の出勤済み人数
  monthlyTotalHours: number; // 今月の総勤務時間
  monthlyTotalHoursDeltaPct: number;
  monthlyLaborCost: number; // 今月の人件費(概算, 円)
  monthlyLaborCostDeltaPct: number;
}

/** 勤務時間・人件費の推移グラフ用 */
export interface TrendPoint {
  label: string; // 週 or 月のラベル
  hours: number; // 勤務時間(h)
  cost: number; // 人件費(円)
}
