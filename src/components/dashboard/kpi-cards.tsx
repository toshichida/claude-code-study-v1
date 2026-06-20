import { Banknote, Clock, TrendingDown, TrendingUp, UserCheck, Users } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDelta, formatHours, formatYen } from "@/lib/format";
import { getKpi } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

function DeltaPill({ value }: { value: number }) {
  const positive = value >= 0;
  const Icon = positive ? TrendingUp : TrendingDown;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-xs font-medium",
        positive
          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400"
          : "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400",
      )}
    >
      <Icon className="size-3" />
      {formatDelta(value)}
    </span>
  );
}

export function KpiCards() {
  const kpi = getKpi();

  const cards = [
    {
      title: "在籍アルバイト数",
      icon: Users,
      value: `${kpi.activeStaffCount}名`,
      footer: <DeltaPill value={kpi.activeStaffDeltaPct} />,
      sub: "前月比",
    },
    {
      title: "本日の出勤者数",
      icon: UserCheck,
      value: `${kpi.todayClockedIn} / ${kpi.todayScheduled}名`,
      footer: (
        <span className="text-xs text-muted-foreground">出勤済み / 予定</span>
      ),
      sub: null,
    },
    {
      title: "今月の総勤務時間",
      icon: Clock,
      value: formatHours(kpi.monthlyTotalHours),
      footer: <DeltaPill value={kpi.monthlyTotalHoursDeltaPct} />,
      sub: "前月比",
    },
    {
      title: "今月の人件費(概算)",
      icon: Banknote,
      value: formatYen(kpi.monthlyLaborCost),
      footer: <DeltaPill value={kpi.monthlyLaborCostDeltaPct} />,
      sub: "前月比",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {card.title}
            </CardTitle>
            <card.icon className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{card.value}</div>
            <div className="mt-2 flex items-center gap-2">
              {card.footer}
              {card.sub && (
                <span className="text-xs text-muted-foreground">{card.sub}</span>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
