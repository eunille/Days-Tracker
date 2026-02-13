import { useMemo } from "react";
import "./App.css";
import { generateYearDays } from "@/lib/date";
import { Header } from "@/components/Header";
import { YearGrid } from "@/components/YearGrid";
import { TooltipProvider } from "@/components/ui/tooltip";

function App() {
  const days = useMemo(() => generateYearDays(), []);

  return (
    <TooltipProvider>
      <div className="min-h-svh bg-background text-foreground flex items-center justify-center p-6 sm:p-10 lg:p-14">
        <div className="w-full max-w-[1200px]">
          <Header days={days} />
          <hr className="my-6 border-border/40" />
          <YearGrid days={days} />
          <footer className="mt-16 pt-6 border-t border-border/40 text-center text-[11px] text-muted-foreground/50 tracking-wide">
            Year in Dots &middot; Your year, visualized.
          </footer>
        </div>
      </div>
    </TooltipProvider>
  );
}

export default App;
