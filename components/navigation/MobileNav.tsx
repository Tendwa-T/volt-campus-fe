import { Link } from "@tanstack/react-router";
import type { ComponentType } from "react";
import type { LucideProps } from "lucide-react";
import { isNavActive, type NavItem } from "./PrimaryNav";
import type React from "react";

export function MobileNav({
  pathname,
  items,
  className,
}: {
  pathname: string;
  items: NavItem[];
  className?: string;
}) {
  return (
    <nav
      className={
        className ??
        "fixed bottom-0 left-0 right-0 z-40 border-t bg-card/95 backdrop-blur-lg md:hidden"
      }
    >
      <div className="relative mx-auto flex max-w-md items-end justify-around px-4 py-2">
        {items.map((n) => {
          const active = isNavActive(pathname, n);
          const Icon = n.icon;
          return (
            <Link
              key={n.to}
              to={n.to}
              className={
                "flex w-16 flex-col items-center gap-0.5 rounded-xl py-1.5 text-[11px] font-semibold " +
                (active ? "text-primary" : "text-muted-foreground")
              }
            >
              <Icon className="h-5 w-5" />
              <span>{n.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
