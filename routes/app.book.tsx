import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type ComponentType } from "react";
import { motion } from "framer-motion";
import {
  Bike,
  Search,
  SlidersHorizontal,
  MapPin,
  Clock,
  Wallet,
  QrCode,
} from "lucide-react";
import { scooters } from "@/lib/mock-data";
import { BatteryBadge } from "@/components/BatteryBadge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/app/book")({
  head: () => ({ meta: [{ title: "Book a scooter · VoltCampus" }] }),
  component: Book,
});

function Book() {
  const [selected, setSelected] = useState(scooters[0]);
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
      <div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Book a scooter
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Select the closest ride and unlock in seconds.
            </p>
          </div>
          <Button variant="secondary" className="rounded-2xl px-4 py-2">
            Nearby stations
          </Button>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by number or station…"
              className="rounded-2xl border border-border bg-muted/50 pl-9"
            />
          </div>
          <Button variant="outline" className="rounded-2xl px-4 py-2">
            <SlidersHorizontal className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {scooters.map((s, i) => (
            <motion.button
              key={s.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              onClick={() => setSelected(s)}
              className={`text-left rounded-3xl border bg-card p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-elevated ${selected.id === s.id ? "ring-2 ring-primary/40 bg-primary/5" : ""}`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold">{s.number}</p>
                  <p className="text-xs text-muted-foreground">
                    {s.station} · {s.distance} km
                  </p>
                </div>
                <BatteryBadge value={s.battery} />
              </div>
              <div className="mt-4 grid h-24 place-items-center rounded-2xl bg-gradient-surface">
                <Bike className="h-12 w-12 text-primary" />
              </div>
              <div className="mt-4 flex items-center justify-between text-sm">
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-semibold ${s.available ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}`}
                >
                  {s.available ? "Available" : "In use"}
                </span>
                <span className="font-bold">KSh {s.price}/min</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Detail card */}
      <motion.aside
        key={selected.id}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="sticky top-24 h-fit rounded-3xl border bg-card p-6 shadow-elevated"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">{selected.number}</h2>
          <BatteryBadge value={selected.battery} />
        </div>
        <div className="mt-4 grid h-44 place-items-center rounded-2xl bg-gradient-surface">
          <Bike className="h-24 w-24 text-primary animate-scoot" />
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
          <Stat
            icon={MapPin}
            label="Distance"
            value={`${selected.distance} km`}
          />
          <Stat icon={Bike} label="Range" value={`${selected.range} km`} />
          <Stat icon={Clock} label="Est. time" value="14 min" />
          <Stat
            icon={Wallet}
            label="Est. cost"
            value={`KSh ${selected.price * 14}`}
          />
        </dl>

        <div className="mt-5 space-y-2">
          <Link
            to="/app/ride"
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-hero py-3 text-sm font-semibold text-white shadow-soft"
          >
            <QrCode className="h-4 w-4" /> Scan & unlock
          </Link>
          <Button variant="outline" className="w-full rounded-2xl">
            Reserve for 10 min
          </Button>
        </div>

        <div className="mt-5 rounded-2xl bg-muted/60 p-4 text-xs text-muted-foreground">
          <p className="font-semibold text-foreground">Ride instructions</p>
          <ol className="mt-2 list-decimal space-y-1 pl-4">
            <li>Tap "Scan & unlock" and point camera at QR code.</li>
            <li>Kick-start to engage motor. Keep both hands on bars.</li>
            <li>Dock at any VoltCampus station to end ride.</li>
          </ol>
        </div>
      </motion.aside>
    </div>
  );
}

// Default export for route composition
export default Book;

function Stat({
  icon: Icon,
  label,
  value,
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl bg-muted/50 p-3">
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Icon className="h-3.5 w-3.5" /> {label}
      </div>
      <p className="mt-1 font-bold">{value}</p>
    </div>
  );
}
