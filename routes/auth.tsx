import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { VoltLogo } from "@/components/VoltLogo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, Lock, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [{ title: "Sign in · VoltCampus" }] }),
  component: AuthPage,
});

function AuthPage() {
  const nav = useNavigate();

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.1fr_0.95fr]">
      <section className="relative hidden overflow-hidden rounded-[2.5rem] bg-gradient-hero p-12 text-white lg:block">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 20%, white 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative flex h-full flex-col justify-between">
          <VoltLogo className="text-white" />
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/70">
              VoltCampus
            </p>
            <h1 className="mt-6 text-5xl font-bold leading-tight">
              Sign in to book your next ride
            </h1>
            <p className="mt-4 max-w-md text-white/80">
              Access campus scooters, track your wallet, and unlock with a QR
              code — all in one modern campus mobility app.
            </p>
          </div>
          <div className="grid gap-4 text-sm text-white/80">
            <div className="rounded-3xl bg-white/10 p-5 shadow-soft">
              <p className="font-semibold">Fast reservations</p>
              <p className="mt-2 text-xs">
                Find and reserve scooters near campus in seconds.
              </p>
            </div>
            <div className="rounded-3xl bg-white/10 p-5 shadow-soft">
              <p className="font-semibold">Secure campus access</p>
              <p className="mt-2 text-xs">
                Sign in with your university email to keep rides safe.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="flex items-center justify-center bg-background px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden mb-10 flex items-center justify-center">
            <VoltLogo />
          </div>
          <div className="overflow-hidden rounded-[2rem] border border-border bg-card p-8 shadow-soft">
            <div className="rounded-[1.5rem] bg-background/90 p-7 shadow-elevated">
              <div className="flex flex-col gap-6">
                <div>
                  <h2 className="text-3xl font-bold tracking-tight">
                    Sign in to VoltCampus
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Use your university credentials to continue to book and
                    ride.
                  </p>
                </div>
                <div className="rounded-3xl bg-muted/60 p-4 text-sm text-muted-foreground">
                  <p className="font-semibold text-foreground">
                    Need an account?
                  </p>
                  <p className="mt-2">
                    Create one with your campus email and start booking rides
                    right away.
                  </p>
                </div>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  nav({ to: "/app" });
                }}
                className="mt-8 space-y-4"
              >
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

                <div className="flex justify-between text-sm text-muted-foreground">
                  <button
                    type="button"
                    className="font-medium text-primary hover:text-primary/80"
                  >
                    Forgot password?
                  </button>
                  <Link
                    to="/signup"
                    className="font-medium text-primary hover:text-primary/80"
                  >
                    Create account
                  </Link>
                </div>

                <Button
                  type="submit"
                  className="w-full rounded-2xl bg-gradient-hero py-5 text-base font-semibold"
                >
                  Sign in and book ride <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </form>

              <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
                <div className="h-px flex-1 bg-border" />
                or continue with
                <div className="h-px flex-1 bg-border" />
              </div>

              <Button
                variant="outline"
                className="w-full rounded-2xl py-5"
                onClick={() => nav({ to: "/app" })}
              >
                <svg className="mr-2 h-4 w-4" viewBox="0 0 48 48">
                  <path
                    fill="#FFC107"
                    d="M43.6 20.5H42V20H24v8h11.3C33.7 32.6 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34.6 6.1 29.6 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.3-.4-3.5z"
                  />
                  <path
                    fill="#FF3D00"
                    d="m6.3 14.1 6.6 4.8C14.7 15.1 19 12 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7C34.6 6.1 29.6 4 24 4 16.3 4 9.7 8.3 6.3 14.1z"
                  />
                  <path
                    fill="#4CAF50"
                    d="M24 44c5.4 0 10.3-2.1 14-5.4l-6.5-5.5c-2 1.4-4.6 2.3-7.5 2.3-5.3 0-9.7-3.4-11.3-8.1l-6.5 5C9.5 39.6 16.1 44 24 44z"
                  />
                  <path
                    fill="#1976D2"
                    d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.1-4.1 5.5l6.5 5.5C42.6 35.5 44 30 44 24c0-1.3-.1-2.3-.4-3.5z"
                  />
                </svg>
                Continue with Google
              </Button>

              <p className="mt-6 text-center text-xs text-muted-foreground">
                <Link to="/" className="hover:text-foreground">
                  ← Back to home
                </Link>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default AuthPage;
