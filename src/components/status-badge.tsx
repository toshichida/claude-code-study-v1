import { Badge } from "@/components/ui/badge";
import {
  attendanceFlagLabel,
  attendanceStatusLabel,
  shiftStatusLabel,
  staffStatusLabel,
} from "@/lib/format";
import type {
  AttendanceFlag,
  AttendanceStatus,
  ShiftStatus,
  StaffStatus,
} from "@/lib/types";

type BadgeVariant = "default" | "secondary" | "destructive" | "outline";

export function StaffStatusBadge({ status }: { status: StaffStatus }) {
  const variant: Record<StaffStatus, BadgeVariant> = {
    active: "default",
    suspended: "secondary",
    graduated: "outline",
  };
  return <Badge variant={variant[status]}>{staffStatusLabel[status]}</Badge>;
}

export function AttendanceStatusBadge({
  status,
}: {
  status: AttendanceStatus;
}) {
  const variant: Record<AttendanceStatus, BadgeVariant> = {
    pending: "secondary",
    approved: "default",
    rejected: "destructive",
  };
  return (
    <Badge variant={variant[status]}>{attendanceStatusLabel[status]}</Badge>
  );
}

export function AttendanceFlagBadge({ flag }: { flag: AttendanceFlag }) {
  if (flag === "normal") {
    return <span className="text-muted-foreground">—</span>;
  }
  const variant: Record<AttendanceFlag, BadgeVariant> = {
    normal: "outline",
    late: "secondary",
    absent: "destructive",
    early_leave: "secondary",
  };
  return <Badge variant={variant[flag]}>{attendanceFlagLabel[flag]}</Badge>;
}

export function ShiftStatusBadge({ status }: { status: ShiftStatus }) {
  const variant: Record<ShiftStatus, BadgeVariant> = {
    requested: "secondary",
    confirmed: "default",
    vacant: "destructive",
  };
  return <Badge variant={variant[status]}>{shiftStatusLabel[status]}</Badge>;
}
