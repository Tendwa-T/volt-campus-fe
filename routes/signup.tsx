import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GraduationCap, Mail, Lock, ArrowRight } from "lucide-react";

export default function SignupPage() {
  const nav = useNavigate();
  const [loading, setLoading] = useState(false);

  return (
    <div className="min-h-screen grid lg:grid-cols-[1.05fr_0.95fr]">
      <section className="hidden overflow-hidden rounded-[2.5rem] bg-gradient-hero p-12 text-white lg:block">
        <div className="text-4xl font-black leading-tight">
          Get rolling with VoltCampus
        </div>
        <p className="mt-5 max-w-md text-white/85">
          Create a campus account, reserve scooters, top up your wallet, and
          unlock with QR scan.
        </p>
        <div className="mt-10 grid gap-4 text-sm text-white/80">
          <div className="rounded-3xl bg-white/10 p-5 shadow-soft">
            <p className="font-semibold">Campus-ready</p>
            <p className="mt-2 text-xs">
              Sign up using your university email for secure access.
            </p>
          </div>
          <div className="rounded-3xl bg-white/10 p-5 shadow-soft">
            <p className="font-semibold">Quick bookings</p>
            <p className="mt-2 text-xs">
              Reserve scooters quickly and see real-time station availability.
            </p>
          </div>
          <div className="rounded-3xl bg-white/10 p-5 shadow-soft">
            <p className="font-semibold">Wallet ready</p>
            <p className="mt-2 text-xs">
              Use M-Pesa or card, then scan QR to start your ride.
            </p>
          </div>
        </div>
      </section>

      <div className="flex items-center justify-center bg-background px-6 py-12">
        <div className="w-full max-w-md overflow-hidden rounded-[2rem] border border-border bg-card shadow-soft">
          <div className="bg-background/90 p-8 shadow-elevated">
            <div className="mb-6">
              <h2 className="text-3xl font-bold">Create your account</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Start booking rides, managing your wallet, and scanning QR
                codes.
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setLoading(true);
                setTimeout(() => {
                  nav({ to: "/auth" });
                }, 600);
              }}
              className="mt-6 space-y-5"
            >
              <div>
                <Label htmlFor="name">Full name</Label>
                <div className="relative mt-2">
                  <GraduationCap className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="name"
                    placeholder="Shalom A."
                    className="rounded-2xl border border-border bg-muted/50 pl-9"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="email">University email</Label>
                <div className="relative mt-1.5">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@uni.edu"
                    className="rounded-2xl pl-9"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="password">Password</Label>
                <div className="relative mt-1.5">
                  <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    className="rounded-2xl pl-9"
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full rounded-2xl bg-gradient-hero py-4 text-base font-semibold disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Creating account..." : "Create account"}{" "}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </form>

            <div className="mt-6 rounded-3xl bg-muted/50 p-4 text-sm text-muted-foreground">
              <p className="font-semibold text-foreground">
                Already have an account?
              </p>
              <p className="mt-2">
                Sign in now and reserve your first scooter.
              </p>
            </div>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              <Link
                to="/auth"
                className="font-semibold text-primary hover:text-primary/90"
              >
                Go to sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
