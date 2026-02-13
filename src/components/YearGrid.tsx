import { useMemo } from "react";
import type { DayInfo } from "@/lib/date";
import { groupByMonth } from "@/lib/date";
import { Dot } from "@/components/Dot";

interface YearGridProps {
  days: DayInfo[];
}

export function YearGrid({ days }: YearGridProps) {
  const months = useMemo(() => groupByMonth(days), [days]);

  return (
    <div className="grid grid-cols-3 gap-x-5 gap-y-6 sm:grid-cols-4 lg:grid-cols-6">
      {months.map((month) => (
        <div key={month.name} className="space-y-1.5">
          <h3 className="text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
            {month.shortName}
          </h3>
          <div className="grid grid-cols-7 gap-1">
            {month.days.map((day) => (
              <Dot key={day.dayOfYear} day={day} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
