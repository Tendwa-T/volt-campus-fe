import { Link } from "@tanstack/react-router";
import type React from "react";
import { QrCode } from "lucide-react";

export function MobileNavQr({ to }: { to: string }) {
  return (
    <Link
      to={to}
      className="-mt-7 grid h-14 w-14 place-items-center rounded-full bg-gradient-hero text-white shadow-elevated animate-pulse-ring"
      aria-label="QR"
    >
      <QrCode className="h-6 w-6" />
    </Link>
  );
}
