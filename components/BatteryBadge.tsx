import { Battery, BatteryLow, BatteryMedium, BatteryFull } from "lucide-react";

export function BatteryBadge({ value }: { value: number }) {
  const tone =
    value >= 70
      ? "text-success bg-success/10"
      : value >= 35
        ? "text-warning bg-warning/15"
        : "text-destructive bg-destructive/10";
  const Icon =
    value >= 80
      ? BatteryFull
      : value >= 40
        ? BatteryMedium
        : value >= 20
          ? Battery
          : BatteryLow;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold ${tone}`}
    >
      <Icon className="h-3.5 w-3.5" />
      {value}%
    </span>
  );
}
