import { Zap } from "lucide-react";

export function VoltLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-volt shadow-glow">
        <Zap className="h-5 w-5 text-white" fill="white" strokeWidth={2.5} />
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-display text-lg font-bold tracking-tight">
          VoltCampus
        </span>
        <span className="text-[10px] font-medium text-muted-foreground">
          Smart Campus Mobility
        </span>
      </div>
    </div>
  );
}
