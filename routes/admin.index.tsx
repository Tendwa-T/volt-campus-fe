import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Users,
  Bike,
  DollarSign,
  TrendingUp,
  Activity,
  BatteryCharging,
  MapPin,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { scooters, stations } from "@/lib/mock-data";

export const Route = createFileRoute("/admin/")({
  head: () => ({ meta: [{ title: "Admin · VoltCampus" }] }),
  component: AdminDash,
});

const kpis = [
  {
    label: "Total users",
    value: "2,481",
    delta: "+12.4%",
    icon: Users,
    up: true,
  },
  {
    label: "Today's rides",
    value: "342",
    delta: "+8.1%",
    icon: Activity,
    up: true,
  },
  {
    label: "Revenue (KSh)",
    value: "184,200",
    delta: "+15.7%",
    icon: DollarSign,
    up: true,
  },
  {
    label: "Fleet utilization",
    value: "74%",
    delta: "−2.3%",
    icon: TrendingUp,
    up: false,
  },
];

const hours = [10, 18, 25, 38, 52, 64, 71, 58, 49, 38, 30, 22];
const revBars = [42, 65, 53, 78, 92, 71, 88, 96, 84, 71, 65, 82, 90];

export default AdminDash;

function AdminDash() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Operations overview
          </h1>
          <p className="mt-1 text-muted-foreground">
            Real-time view of your VoltCampus fleet.
          </p>
        </div>
        <div className="rounded-2xl border bg-card p-1 text-xs font-semibold shadow-soft">
          {["Today", "Week", "Month", "Year"].map((t, i) => (
            <button
              key={t}
              className={`rounded-xl px-3 py-1.5 ${i === 1 ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k, i) => (
          <motion.div
            key={k.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className="rounded-3xl border bg-card p-5 shadow-soft"
          >
            <div className="flex items-center justify-between">
              <div className="grid h-10 w-10 place-items-center rounded-2xl bg-primary/10 text-primary">
                <k.icon className="h-5 w-5" />
              </div>
              <span
                className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-bold ${k.up ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"}`}
              >
                {k.up ? (
                  <ArrowUp className="h-3 w-3" />
                ) : (
                  <ArrowDown className="h-3 w-3" />
                )}
                {k.delta}
              </span>
            </div>
            <p className="mt-4 text-3xl font-bold tracking-tight">{k.value}</p>
            <p className="text-xs text-muted-foreground">{k.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-3xl border bg-card p-6 shadow-soft">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold">Revenue · Last 13 days</h3>
              <p className="text-xs text-muted-foreground">KSh thousands</p>
            </div>
            <p className="text-2xl font-bold text-gradient-hero">+18.4%</p>
          </div>
          <div className="mt-6 flex h-48 items-end gap-2">
            {revBars.map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ delay: i * 0.04 }}
                className="flex-1 rounded-t-lg bg-gradient-to-t from-primary to-primary-glow"
                style={{ minHeight: 4 }}
              />
            ))}
          </div>
        </div>

        <div className="rounded-3xl border bg-card p-6 shadow-soft">
          <h3 className="font-bold">Battery health</h3>
          <div className="mt-4 grid h-44 place-items-center">
            <div className="relative h-36 w-36">
              <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
                <circle
                  cx="18"
                  cy="18"
                  r="15.9"
                  fill="none"
                  className="text-muted"
                  strokeWidth="3"
                  stroke="currentColor"
                />
                <circle
                  cx="18"
                  cy="18"
                  r="15.9"
                  fill="none"
                  stroke="oklch(0.52 0.14 148)"
                  strokeWidth="3"
                  strokeDasharray="100 100"
                  strokeDashoffset="22"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 grid place-items-center">
                <div className="text-center">
                  <p className="text-3xl font-bold">78%</p>
                  <p className="text-[10px] text-muted-foreground">Fleet avg</p>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-1 text-xs">
            <Legend color="bg-success" label="High" v="42" />
            <Legend color="bg-warning" label="Mid" v="18" />
            <Legend color="bg-destructive" label="Low" v="6" />
          </div>
        </div>
      </div>

      {/* Peak hours + Stations table */}
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="rounded-3xl border bg-card p-6 shadow-soft">
          <h3 className="font-bold">Peak hours</h3>
          <p className="text-xs text-muted-foreground">Rides per hour today</p>
          <div className="mt-5 flex h-32 items-end gap-1.5">
            {hours.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-secondary/30"
                style={{ height: `${h}%` }}
              >
                <div
                  className="h-full rounded-t bg-gradient-to-t from-secondary to-primary"
                  style={{ opacity: h / 100 }}
                />
              </div>
            ))}
          </div>
          <div className="mt-2 flex justify-between text-[10px] text-muted-foreground">
            <span>6am</span>
            <span>12pm</span>
            <span>6pm</span>
          </div>
        </div>

        <div className="lg:col-span-2 rounded-3xl border bg-card p-6 shadow-soft">
          <div className="flex items-center justify-between">
            <h3 className="font-bold">Station status</h3>
            <button className="text-xs font-semibold text-primary">
              Manage all
            </button>
          </div>
          <div className="mt-5 overflow-hidden rounded-2xl border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left text-xs font-semibold text-muted-foreground">
                <tr>
                  <th className="px-4 py-3">Station</th>
                  <th className="px-4 py-3">Available</th>
                  <th className="px-4 py-3">Charging</th>
                  <th className="px-4 py-3">Utilization</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {stations.map((s) => {
                  const util = Math.round(
                    ((s.slots - s.available) / s.slots) * 100,
                  );
                  return (
                    <tr key={s.id}>
                      <td className="px-4 py-3 font-semibold flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 text-primary" /> {s.name}
                      </td>
                      <td className="px-4 py-3">
                        {s.available}/{s.slots}
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1 rounded-full bg-warning/15 px-2 py-0.5 text-xs font-bold text-warning">
                          <BatteryCharging className="h-3 w-3" />
                          {s.charging}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 flex-1 max-w-[100px] rounded-full bg-muted overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-hero"
                              style={{ width: `${util}%` }}
                            />
                          </div>
                          <span className="text-xs font-bold">{util}%</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Recent fleet */}
      <div className="rounded-3xl border bg-card p-6 shadow-soft">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold">Fleet snapshot</h3>
            <p className="text-xs text-muted-foreground">
              {scooters.length} scooters online
            </p>
          </div>
          <button className="text-xs font-semibold text-primary">
            View all
          </button>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {scooters.map((s) => (
            <div
              key={s.id}
              className="flex items-center justify-between rounded-2xl border bg-muted/30 p-3"
            >
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Bike className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold">{s.number}</p>
                  <p className="text-xs text-muted-foreground">{s.station}</p>
                </div>
              </div>
              <div className="text-right text-xs">
                <p
                  className={`font-bold ${s.battery >= 60 ? "text-success" : s.battery >= 30 ? "text-warning" : "text-destructive"}`}
                >
                  {s.battery}%
                </p>
                <p className="text-muted-foreground">
                  {s.available ? "Idle" : "On ride"}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Legend({
  color,
  label,
  v,
}: {
  color: string;
  label: string;
  v: string;
}) {
  return (
    <div className="flex items-center gap-1.5">
      <span className={`h-2 w-2 rounded-full ${color}`} />
      <span className="text-muted-foreground">{label}</span>
      <span className="ml-auto font-bold">{v}</span>
    </div>
  );
}
