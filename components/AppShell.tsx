import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { Home, Map, Wallet, User, QrCode, Bike } from "lucide-react";
import { VoltLogo } from "./VoltLogo";

const nav = [
  { to: "/app", label: "Home", icon: Home, exact: true },
  { to: "/app/book", label: "Book", icon: Bike, exact: false },
  { to: "/app/stations", label: "Map", icon: Map, exact: false },
  { to: "/app/wallet", label: "Wallet", icon: Wallet, exact: false },
];

export function AppShell() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="min-h-screen bg-gradient-surface pb-24 md:pb-0">
      <header className="sticky top-0 z-30 border-b border-border/80 bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:justify-between md:px-6">
          <div className="flex items-center justify-between gap-3">
            <Link to="/app">
              <VoltLogo />
            </Link>
            <Link
              to="/app/book"
              className="inline-flex items-center gap-2 rounded-2xl bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary/90 md:hidden"
            >
              Book ride
            </Link>
          </div>
          <nav className="hidden items-center gap-3 md:flex">
            {nav.map((n) => {
              const active = n.exact
                ? pathname === n.to
                : pathname.startsWith(n.to);
              return (
                <Link
                  key={n.to}
                  to={n.to}
                  className={`flex items-center gap-2 rounded-2xl px-3 py-2 text-sm font-semibold transition ${active ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted"}`}
                >
                  <n.icon className="h-4 w-4" /> {n.label}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-3">
            <Link
              to="/app/book"
              className="hidden rounded-2xl bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary/90 md:inline-flex"
            >
              Book ride
            </Link>
            <Link
              to="/app/ride"
              className="hidden rounded-2xl bg-secondary/10 px-4 py-2 text-sm font-semibold text-secondary transition hover:bg-secondary/20 md:inline-flex"
            >
              Scan QR
            </Link>
            <Link
              to="/app/ride"
              className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-hero text-white shadow-soft md:hidden"
            >
              <QrCode className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 md:px-6 md:py-10">
        <div className="rounded-[2.5rem] bg-card p-4 shadow-soft md:p-8">
          <div className="overflow-hidden rounded-[2rem] bg-background p-6 shadow-elevated md:p-8">
            <Outlet />
          </div>
        </div>
      </main>

      {/* Mobile bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 border-t bg-card/95 backdrop-blur-lg md:hidden">
        <div className="relative mx-auto flex max-w-md items-end justify-around px-4 py-2">
          {nav.slice(0, 2).map((n) => (
            <NavBtn
              key={n.to}
              n={n}
              active={n.exact ? pathname === n.to : pathname.startsWith(n.to)}
            />
          ))}
          <Link
            to="/app/ride"
            className="-mt-7 grid h-14 w-14 place-items-center rounded-full bg-gradient-hero text-white shadow-elevated animate-pulse-ring"
          >
            <QrCode className="h-6 w-6" />
          </Link>
          {nav.slice(2).map((n) => (
            <NavBtn
              key={n.to}
              n={n}
              active={n.exact ? pathname === n.to : pathname.startsWith(n.to)}
            />
          ))}
        </div>
      </nav>
    </div>
  );
}

function NavBtn({ n, active }: { n: (typeof nav)[number]; active: boolean }) {
  return (
    <Link
      to={n.to}
      className={`flex w-16 flex-col items-center gap-0.5 rounded-xl py-1.5 text-[11px] font-semibold ${active ? "text-primary" : "text-muted-foreground"}`}
    >
      <n.icon className="h-5 w-5" />
      {n.label}
    </Link>
  );
}
