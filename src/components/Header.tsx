import { Progress } from "@/components/ui/progress";
import type { DayInfo } from "@/lib/date";
import { getYearProgress } from "@/lib/date";

interface HeaderProps {
  days: DayInfo[];
}

export function Header({ days }: HeaderProps) {
  const { dayNumber, totalDays, percentage } = getYearProgress(days);
  const year = days[0]?.date.getFullYear() ?? new Date().getFullYear();
  const remaining = totalDays - dayNumber;

  return (
    <header className="space-y-4">
      {/* Title Row */}
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-muted-foreground mb-0.5">
            {year}
          </p>
          <h1 className="text-2xl font-bold tracking-tight">Year in Dots</h1>
        </div>
        <span className="text-2xl font-bold tabular-nums">{percentage}%</span>
      </div>

      {/* Progress Bar */}
      <Progress value={percentage} className="h-1" />

      {/* Stats Row */}
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex items-center gap-3">
          <span>
            Day{" "}
            <span className="font-semibold tabular-nums text-foreground">
              {dayNumber}
            </span>{" "}
            of{" "}
            <span className="font-semibold tabular-nums text-foreground">
              {totalDays}
            </span>
          </span>
          <span className="hidden sm:inline text-border">&bull;</span>
          <span className="hidden sm:inline">
            <span className="tabular-nums font-semibold text-foreground">
              {remaining}
            </span>{" "}
            remaining
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="inline-block size-2 rounded-sm bg-foreground" />
            Past
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block size-2 rounded-sm bg-foreground animate-pulse" />
            Today
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block size-2 rounded-sm bg-muted-foreground/15" />
            Remaining
          </span>
        </div>
      </div>
    </header>
  );
}
