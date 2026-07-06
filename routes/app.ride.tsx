import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Pause,
  Play,
  AlertTriangle,
  Phone,
  Square,
  Bike,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/app/ride")({
  head: () => ({ meta: [{ title: "Active ride · VoltCampus" }] }),
  component: Ride,
});

function Ride() {
  const [seconds, setSeconds] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [paused]);
  const mm = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const ss = (seconds % 60).toString().padStart(2, "0");
  const cost = (seconds / 60) * 5;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      {/* Map */}
      <div className="relative h-[420px] overflow-hidden rounded-3xl border bg-card shadow-soft lg:h-[640px]">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/10" />
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 400">
          <defs>
            <pattern
              id="g2"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.06"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#g2)" />
          <motion.path
            d="M 40 340 Q 140 280 200 240 T 360 80"
            stroke="oklch(0.52 0.14 148)"
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3, ease: "easeInOut" }}
          />
        </svg>
        <div className="absolute left-[10%] top-[85%] -translate-x-1/2 -translate-y-1/2">
          <div className="h-4 w-4 rounded-full bg-secondary ring-4 ring-secondary/30 animate-pulse-ring" />
          <p className="mt-1 rounded-full bg-card px-2 py-0.5 text-[10px] font-bold shadow-soft">
            Start
          </p>
        </div>
        <motion.div
          initial={{ left: "10%", top: "85%" }}
          animate={{ left: "90%", top: "20%" }}
          transition={{ duration: 6, ease: "easeInOut" }}
          className="absolute -translate-x-1/2 -translate-y-1/2"
        >
          <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-hero text-white shadow-elevated animate-pulse-ring">
            <Bike className="h-6 w-6" />
          </div>
        </motion.div>
        <div className="absolute right-[8%] top-[18%]">
          <div className="h-4 w-4 rounded-full bg-accent ring-4 ring-accent/30" />
          <p className="mt-1 rounded-full bg-card px-2 py-0.5 text-[10px] font-bold shadow-soft">
            Library
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl bg-gradient-hero p-6 text-white shadow-elevated"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
            Active ride
          </p>
          <p className="mt-2 text-6xl font-bold tabular-nums tracking-tight">
            {mm}:{ss}
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-white/10 p-4">
              <p className="text-xs text-white/80">Current cost</p>
              <p className="mt-2 text-2xl font-bold">KSh {cost.toFixed(0)}</p>
            </div>
            <div className="rounded-3xl bg-white/10 p-4">
              <p className="text-xs text-white/80">Battery</p>
              <p className="mt-2 text-2xl font-bold flex items-center gap-1">
                <Zap className="h-5 w-5" fill="white" /> 89%
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-3">
          <Button
            onClick={() => setPaused((p) => !p)}
            variant="outline"
            className="rounded-2xl py-6 font-semibold"
          >
            {paused ? (
              <>
                <Play className="mr-1.5 h-4 w-4" /> Resume
              </>
            ) : (
              <>
                <Pause className="mr-1.5 h-4 w-4" /> Pause
              </>
            )}
          </Button>
          <Link
            to="/app"
            className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-destructive py-3 text-sm font-semibold text-destructive-foreground"
          >
            <Square className="h-4 w-4" fill="currentColor" /> End ride
          </Link>
        </div>

        <button className="flex w-full items-center justify-between rounded-2xl border border-destructive/20 bg-destructive/10 p-4 text-sm font-semibold text-destructive shadow-soft transition hover:bg-destructive/15">
          <span className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4" /> Emergency
          </span>
          <span className="flex items-center gap-1 text-destructive/90">
            <Phone className="h-3.5 w-3.5" /> Tap to call
          </span>
        </button>

        <button className="w-full rounded-2xl border bg-card p-4 text-sm font-semibold shadow-soft text-left">
          Report a problem
          <p className="mt-0.5 text-xs font-normal text-muted-foreground">
            Flat tire, low brakes, damage…
          </p>
        </button>
      </div>
    </div>
  );
}

// Default export for route composition
export default Ride;
