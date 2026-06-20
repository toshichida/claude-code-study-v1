import { AlertTriangle, Info, OctagonAlert } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getAlerts } from "@/lib/mock-data";
import type { AlertLevel } from "@/lib/types";
import { cn } from "@/lib/utils";

const levelStyle: Record<
  AlertLevel,
  { icon: typeof Info; box: string; iconColor: string }
> = {
  danger: {
    icon: OctagonAlert,
    box: "border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950/40",
    iconColor: "text-red-600 dark:text-red-400",
  },
  warning: {
    icon: AlertTriangle,
    box: "border-amber-200 bg-amber-50 dark:border-amber-900 dark:bg-amber-950/40",
    iconColor: "text-amber-600 dark:text-amber-400",
  },
  info: {
    icon: Info,
    box: "border-sky-200 bg-sky-50 dark:border-sky-900 dark:bg-sky-950/40",
    iconColor: "text-sky-600 dark:text-sky-400",
  },
};

export function AlertsPanel() {
  const alerts = getAlerts();

  return (
    <Card>
      <CardHeader>
        <CardTitle>アラート / 通知</CardTitle>
        <CardDescription>
          労働時間・収入の上限や未対応事項の警告
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {alerts.map((alert) => {
          const style = levelStyle[alert.level];
          const Icon = style.icon;
          return (
            <div
              key={alert.id}
              className={cn("flex gap-3 rounded-lg border p-3", style.box)}
            >
              <Icon className={cn("mt-0.5 size-5 shrink-0", style.iconColor)} />
              <div className="space-y-0.5">
                <p className="text-sm font-medium">{alert.title}</p>
                <p className="text-sm text-muted-foreground">
                  {alert.description}
                </p>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
