import {
  createFileRoute,
  Link,
  Outlet,
  useRouterState,
} from "@tanstack/react-router";
import {
  LayoutDashboard,
  Bike,
  MapPin,
  CreditCard,
  Users,
  Wrench,
  FileBarChart,
  Settings,
  Bell,
  Search,
} from "lucide-react";
import { VoltLogo } from "@/components/VoltLogo";
import { Input } from "@/components/ui/input";

const nav = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/admin/scooters", label: "Scooters", icon: Bike },
  { to: "/admin/stations", label: "Stations", icon: MapPin },
  { to: "/admin/bookings", label: "Bookings", icon: CreditCard },
  { to: "/admin/users", label: "Users", icon: Users },
  { to: "/admin/maintenance", label: "Maintenance", icon: Wrench },
  { to: "/admin/reports", label: "Reports", icon: FileBarChart },
  { to: "/admin/settings", label: "Settings", icon: Settings },
];

export const Route = createFileRoute("/admin")({
  component: AdminShell,
});

function AdminShell() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="min-h-screen bg-gradient-surface">
      <div className="flex">
        {/* Sidebar */}
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r bg-sidebar p-5 lg:block">
          <Link to="/">
            <VoltLogo />
          </Link>
          <p className="mt-1 ml-11 text-[10px] font-semibold uppercase tracking-wider text-primary">
            Admin
          </p>
          <nav className="mt-8 space-y-1">
            {nav.map((n) => {
              const active = n.exact
                ? pathname === n.to
                : pathname.startsWith(n.to);
              return (
                <Link
                  key={n.to}
                  to={n.to}
                  className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold transition ${active ? "bg-primary text-primary-foreground shadow-soft" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
                >
                  <n.icon className="h-4 w-4" /> {n.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-8 rounded-2xl bg-gradient-hero p-4 text-white shadow-soft">
            <p className="text-xs font-semibold">System health</p>
            <p className="mt-1 text-xl font-bold">All systems live</p>
            <p className="mt-0.5 text-xs text-white/80">Fleet uptime 99.4%</p>
          </div>
        </aside>

        <div className="flex-1">
          <header className="sticky top-0 z-30 border-b bg-background/85 backdrop-blur-lg">
            <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-8">
              <div className="lg:hidden">
                <VoltLogo />
              </div>
              <div className="relative hidden flex-1 max-w-md lg:block">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search scooters, users, rides…"
                  className="rounded-2xl pl-9 bg-muted/50 border-transparent"
                />
              </div>
              <div className="flex items-center gap-2">
                <button className="relative grid h-10 w-10 place-items-center rounded-2xl border bg-card">
                  <Bell className="h-4 w-4" />
                  <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-destructive" />
                </button>
                <div className="flex items-center gap-2 rounded-2xl border bg-card p-1.5 pr-3">
                  <div className="grid h-7 w-7 place-items-center rounded-xl bg-gradient-hero text-xs font-bold text-white">
                    SA
                  </div>
                  <div className="hidden text-xs sm:block">
                    <p className="font-bold leading-none">Admin</p>
                    <p className="text-muted-foreground">Ops · VoltCampus</p>
                  </div>
                </div>
              </div>
            </div>
          </header>
          <main className="p-4 md:p-8">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}

// Default export for route composition
export default AdminShell;
