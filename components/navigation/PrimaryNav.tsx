import { Link } from "@tanstack/react-router";
import type { ComponentType } from "react";
import type { LucideProps } from "lucide-react";

export type NavItem = {
  to: string;
  label: string;
  icon: ComponentType<LucideProps>;
  exact?: boolean;
};

export function isNavActive(pathname: string, item: NavItem) {
  return item.exact ? pathname === item.to : pathname.startsWith(item.to);
}

export function PrimaryNav({
  pathname,
  items,
  className,
}: {
  pathname: string;
  items: NavItem[];
  className?: string;
}) {
  return (
    <nav className={className}>
      {items.map((n) => {
        const active = isNavActive(pathname, n);
        const Icon = n.icon;
        return (
          <Link
            key={n.to}
            to={n.to}
            className={
              "flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition " +
              (active
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-muted")
            }
          >
            <Icon className="h-4 w-4" /> {n.label}
          </Link>
        );
      })}
    </nav>
  );
}
