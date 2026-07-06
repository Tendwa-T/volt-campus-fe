import type { ComponentType } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { MapPin, BatteryCharging, Bike, Navigation, Zap } from "lucide-react";
import { stations } from "@/lib/mock-data";

export const Route = createFileRoute("/app/stations")({
  head: () => ({ meta: [{ title: "Docking stations · VoltCampus" }] }),
  component: Stations,
});

function Stations() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
      <div className="rounded-3xl border bg-card p-6 shadow-soft">
        <p className="text-sm font-semibold text-primary">Campus coverage</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight">
          Docking stations
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Find a docking station with available scooters and charging slots.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <Summary title="Stations" value={stations.length} />
          <Summary
            title="Total scooters"
            value={stations.reduce(
              (sum, station) => sum + station.available + station.charging,
              0,
            )}
          />
          <Summary title="Best range" value="92%" />
        </div>
      </div>
      {/* Faux map */}
      <div className="relative h-[420px] overflow-hidden rounded-3xl border bg-card shadow-soft lg:h-[640px]">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5" />
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 400">
          <defs>
            <pattern
              id="grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.06"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          <path
            d="M 20 320 Q 120 200 200 220 T 380 100"
            stroke="oklch(0.62 0.17 245)"
            strokeWidth="3"
            fill="none"
            strokeDasharray="6 4"
            opacity="0.5"
          />
          <path
            d="M 60 60 Q 180 100 240 220 T 360 360"
            stroke="oklch(0.52 0.14 148)"
            strokeWidth="3"
            fill="none"
            strokeDasharray="6 4"
            opacity="0.5"
          />
        </svg>

        {[
          { x: "20%", y: "30%", name: "Main Gate", count: 5 },
          { x: "60%", y: "20%", name: "Library", count: 9 },
          { x: "40%", y: "65%", name: "Hostels", count: 3 },
          { x: "75%", y: "70%", name: "Nursing", count: 6 },
          { x: "85%", y: "40%", name: "Sports", count: 2 },
        ].map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: p.x, top: p.y }}
          >
            <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-hero text-white shadow-elevated animate-pulse-ring">
              <Zap className="h-4 w-4" fill="white" />
            </div>
            <div className="mt-1 whitespace-nowrap rounded-full bg-card px-2 py-0.5 text-[10px] font-bold shadow-soft">
              {p.name} · {p.count}
            </div>
          </motion.div>
        ))}

        {/* You marker */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="h-4 w-4 rounded-full bg-secondary ring-4 ring-secondary/30 animate-pulse-ring" />
        </div>

        <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-card/95 p-3 backdrop-blur shadow-soft flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">You are here</p>
            <p className="text-sm font-bold">Main Quad · Live map</p>
          </div>
          <button className="rounded-xl bg-foreground p-2 text-background">
            <Navigation className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Stations list */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Docking stations</h1>
        <p className="mt-1 text-muted-foreground">5 stations across campus</p>
        <div className="mt-5 space-y-3">
          {stations.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-3xl border bg-card p-5 shadow-soft"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="grid h-10 w-10 place-items-center rounded-2xl bg-primary/10 text-primary">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-bold">{s.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {s.distance} km away
                      </p>
                    </div>
                  </div>
                </div>
                <button className="grid h-9 w-9 place-items-center rounded-xl bg-foreground text-background">
                  <Navigation className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
                <Pill
                  icon={Bike}
                  label="Available"
                  value={s.available}
                  tone="success"
                />
                <Pill
                  icon={BatteryCharging}
                  label="Charging"
                  value={s.charging}
                  tone="warning"
                />
                <Pill
                  icon={MapPin}
                  label="Slots"
                  value={s.slots}
                  tone="muted"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Default export for route composition
export default Stations;

function Pill({
  icon: Icon,
  label,
  value,
  tone,
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  value: number;
  tone: "success" | "warning" | "muted";
}) {
  const t =
    tone === "success"
      ? "bg-success/10 text-success"
      : tone === "warning"
        ? "bg-warning/15 text-warning"
        : "bg-muted text-foreground";
  return (
    <div className={`flex items-center gap-1.5 rounded-xl px-2.5 py-2 ${t}`}>
      <Icon className="h-3.5 w-3.5" />
      <span className="font-bold">{value}</span>
      <span className="opacity-70">{label}</span>
    </div>
  );
}

function Summary({ title, value }: { title: string; value: string | number }) {
  return (
    <div className="rounded-3xl bg-muted/50 p-5 text-center shadow-sm">
      <p className="text-sm font-medium text-muted-foreground">{title}</p>
      <p className="mt-3 text-3xl font-bold tracking-tight">{value}</p>
    </div>
  );
}
