import { cn } from "@/lib/utils";
import type { DayInfo } from "@/lib/date";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface DotProps {
  day: DayInfo;
}

export function Dot({ day }: DotProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          aria-label={day.label}
          className={cn(
            "size-3 rounded-[3px] transition-all duration-200 cursor-default focus:outline-none focus-visible:ring-1 focus-visible:ring-ring",
            day.status === "past" && "bg-foreground hover:bg-foreground/80",
            day.status === "today" &&
              "bg-foreground animate-pulse ring-2 ring-foreground/30 ring-offset-1 ring-offset-background scale-125",
            day.status === "future" &&
              "bg-muted-foreground/15 hover:bg-muted-foreground/25",
          )}
        />
      </TooltipTrigger>
      <TooltipContent side="top" sideOffset={8} className="text-xs font-medium">
        {day.label}
      </TooltipContent>
    </Tooltip>
  );
}
