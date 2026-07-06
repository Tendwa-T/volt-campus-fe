import type { ComponentType } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Plus,
  Smartphone,
  CreditCard,
  Download,
  ArrowUpRight,
  ArrowDownLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { trips } from "@/lib/mock-data";

export const Route = createFileRoute("/app/wallet")({
  head: () => ({ meta: [{ title: "Wallet · VoltCampus" }] }),
  component: Wallet,
});

function Wallet() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
      <div className="space-y-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl bg-gradient-hero p-7 text-white shadow-elevated"
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm text-white/85">Wallet balance</p>
              <p className="mt-2 text-5xl font-bold tracking-tight">KSh 420</p>
            </div>
            <div className="rounded-3xl bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-white/85">
              Active
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <Button className="rounded-2xl bg-white text-primary hover:bg-white/95">
              <Plus className="mr-1 h-4 w-4" /> Top up
            </Button>
            <Button
              variant="outline"
              className="rounded-2xl border-white/40 bg-transparent text-white hover:bg-white/10"
            >
              Transfer
            </Button>
          </div>
        </motion.div>

        <div className="rounded-3xl border bg-card p-6 shadow-soft">
          <h3 className="font-bold">Payment methods</h3>
          <div className="mt-4 space-y-3">
            <Method
              icon={Smartphone}
              title="M-Pesa"
              sub="+254 712 ••• 045"
              tone="bg-success/10 text-success"
            />
            <Method
              icon={CreditCard}
              title="Visa"
              sub="•••• 4231 · Expires 09/27"
              tone="bg-secondary/10 text-secondary"
            />
          </div>
          <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed py-3 text-sm font-semibold text-muted-foreground hover:bg-muted/50">
            <Plus className="h-4 w-4" /> Add new method
          </button>
        </div>
      </div>

      <div className="rounded-3xl border bg-card p-6 shadow-soft">
        <div className="flex items-center justify-between">
          <h3 className="font-bold">Transaction history</h3>
          <button className="text-xs font-semibold text-primary">Filter</button>
        </div>
        <div className="mt-4 divide-y">
          <Txn
            type="up"
            title="Top up · M-Pesa"
            date="Today · 08:50"
            amount={500}
          />
          {trips.map((t) => (
            <Txn
              key={t.id}
              type="down"
              title={`Ride · ${t.scooter}`}
              date={t.date}
              amount={t.amount}
              downloadable
            />
          ))}
          <Txn type="up" title="Top up · Visa" date="Last week" amount={1000} />
        </div>
      </div>
    </div>
  );
}

// Default export for route composition
export default Wallet;

function Method({
  icon: Icon,
  title,
  sub,
  tone,
}: {
  icon: ComponentType<{ className?: string }>;
  title: string;
  sub: string;
  tone: string;
}) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-muted/40 p-3">
      <div className="flex items-center gap-3">
        <div className={`grid h-10 w-10 place-items-center rounded-xl ${tone}`}>
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-semibold">{title}</p>
          <p className="text-xs text-muted-foreground">{sub}</p>
        </div>
      </div>
      <button className="text-xs font-semibold text-muted-foreground">
        Manage
      </button>
    </div>
  );
}

function Txn({
  type,
  title,
  date,
  amount,
  downloadable,
}: {
  type: "up" | "down";
  title: string;
  date: string;
  amount: number;
  downloadable?: boolean;
}) {
  return (
    <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3 py-3">
      <div
        className={`grid h-9 w-9 place-items-center rounded-xl ${type === "up" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}`}
      >
        {type === "up" ? (
          <ArrowDownLeft className="h-4 w-4" />
        ) : (
          <ArrowUpRight className="h-4 w-4" />
        )}
      </div>
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold">{title}</p>
        <p className="text-xs text-muted-foreground">{date}</p>
      </div>
      <div className="flex items-center gap-2">
        <p
          className={`text-sm font-bold ${type === "up" ? "text-success" : ""}`}
        >
          {type === "up" ? "+" : "−"} KSh {amount}
        </p>
        {downloadable && (
          <button className="grid h-7 w-7 place-items-center rounded-lg bg-muted text-muted-foreground">
            <Download className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
