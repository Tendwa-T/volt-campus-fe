import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Bike,
  MapPin,
  Wallet,
  Leaf,
  ArrowRight,
  Clock,
  ChevronRight,
  Zap,
  QrCode,
} from "lucide-react";
import { scooters, trips, stations } from "@/lib/mock-data";
import { BatteryBadge } from "@/components/BatteryBadge";

export const Route = createFileRoute("/app/")({
  head: () => ({ meta: [{ title: "Dashboard · VoltCampus" }] }),
  component: Dashboard,
});

function Dashboard() {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const stats = [
    {
      label: "Available scooters",
      value: scooters.filter((s) => s.available).length,
      icon: Bike,
      tone: "from-primary to-primary-glow",
    },
    {
      label: "Nearby stations",
      value: stations.length,
      icon: MapPin,
      tone: "from-secondary to-primary",
    },
    {
      label: "Wallet balance",
      value: "KSh 420",
      icon: Wallet,
      tone: "from-accent to-warning",
    },
    {
      label: "CO₂ saved",
      value: "4.2 kg",
      icon: Leaf,
      tone: "from-primary-glow to-primary",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Greeting */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
          {greeting}, Shalom 👋
        </h1>
        <p className="mt-1 text-muted-foreground">
          Three scooters are docked within 100m. Ready when you are.
        </p>
      </motion.div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="relative overflow-hidden rounded-3xl border bg-card p-5 shadow-soft"
          >
            <div
              className={`absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br ${s.tone} opacity-15 blur-xl`}
            />
            <div
              className={`grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br ${s.tone} text-white shadow-soft`}
            >
              <s.icon className="h-5 w-5 text-primary" />
            </div>
            <p className="mt-4 text-3xl font-bold tracking-tight">{s.value}</p>
            <p className="mt-1 text-xs font-medium text-muted-foreground">
              {s.label}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Active ride / promo */}
      <div className="grid gap-5 lg:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:col-span-2 overflow-hidden rounded-3xl bg-gradient-hero p-7 text-white shadow-elevated"
        >
          <div className="flex items-start justify-between">
            <div>
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
                Recommended
              </span>
              <h2 className="mt-3 text-2xl font-bold md:text-3xl">
                VC-001 is fully charged at Main Gate
              </h2>
              <p className="mt-2 max-w-md text-white/85">
                92% battery · 38 km range · 50m from you. Reserve now and walk
                over.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Link
                  to="/app/book"
                  className="inline-flex items-center gap-1.5 rounded-2xl bg-white px-5 py-2.5 text-sm font-semibold text-primary shadow-soft"
                >
                  Reserve <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/app/ride"
                  className="inline-flex items-center gap-1.5 rounded-2xl border border-white/40 px-5 py-2.5 text-sm font-semibold"
                >
                  Start ride
                </Link>
              </div>
            </div>
            <div className="hidden animate-float md:block">
              <div className="grid h-20 w-20 place-items-center rounded-3xl bg-white/15 backdrop-blur">
                <Zap className="h-10 w-10" fill="white" />
              </div>
            </div>
          </div>
        </motion.div>

        <div className="rounded-3xl border bg-card p-6 shadow-soft">
          <div className="flex items-center justify-between">
            <h3 className="font-bold">Nearby stations</h3>
            <Link
              to="/app/stations"
              className="text-xs font-semibold text-primary"
            >
              View all
            </Link>
          </div>
          <ul className="mt-4 space-y-3">
            {stations.slice(0, 3).map((s) => (
              <li
                key={s.id}
                className="flex items-center justify-between rounded-2xl bg-muted/50 px-3 py-2.5"
              >
                <div>
                  <p className="text-sm font-semibold">{s.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {s.available} avail · {s.distance} km
                  </p>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Recent trips */}
      <section className="rounded-3xl border bg-card p-6 shadow-soft">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold">Recent trips</h3>
            <p className="text-xs text-muted-foreground">Your last 4 rides</p>
          </div>
          <button className="text-xs font-semibold text-primary">
            See history
          </button>
        </div>
        <div className="mt-5 divide-y">
          {trips.map((t) => (
            <div
              key={t.id}
              className="grid grid-cols-[auto_1fr_auto] items-center gap-4 py-3.5"
            >
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
                <Bike className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">
                  {t.scooter} · {t.distance} km
                </p>
                <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                  <Clock className="h-3 w-3" /> {t.date} · {t.duration}
                </p>
              </div>
              <p className="text-sm font-bold">KSh {t.amount}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Available scooters preview */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-xl font-bold">Available scooters</h3>
          <Link to="/app/book" className="text-sm font-semibold text-primary">
            Book a scooter →
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {scooters
            .filter((s) => s.available)
            .slice(0, 3)
            .map((s) => (
              <Link
                key={s.id}
                to="/app/book"
                className="group rounded-3xl border bg-card p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-elevated"
              >
                <div className="flex items-center justify-between">
                  <p className="font-bold">{s.number}</p>
                  <BatteryBadge value={s.battery} />
                </div>
                <div className="mt-4 grid h-28 place-items-center rounded-2xl bg-gradient-surface">
                  <Bike className="h-14 w-14 text-primary animate-scoot" />
                </div>
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    {s.distance} km · {s.range} km range
                  </span>
                  <span className="font-bold">KSh {s.price}/min</span>
                </div>
              </Link>
            ))}
        </div>
      </section>

      <section className="rounded-3xl border bg-card p-6 shadow-soft">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold text-primary">Scan to ride</p>
            <h3 className="mt-2 text-2xl font-bold">
              Unlock any scooter with QR
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Tap the scanner to instantly open the ride screen and start
              moving.
            </p>
          </div>
          <Link
            to="/app/ride"
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-hero px-6 py-4 text-sm font-semibold text-white shadow-elevated"
          >
            <QrCode className="h-5 w-5" /> Scan QR code
          </Link>
        </div>
      </section>
    </div>
  );
}

// Default export for route composition
export default Dashboard;
