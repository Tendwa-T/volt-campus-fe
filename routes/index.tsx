import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Zap,
  MapPin,
  Smartphone,
  Leaf,
  Shield,
  Sparkles,
  ChevronRight,
  QrCode,
  BatteryCharging,
  Clock,
  Star,
  ArrowRight,
  Menu,
} from "lucide-react";
import { VoltLogo } from "@/components/VoltLogo";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-scooter.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VoltCampus — Ride Smart. Ride Electric." },
      {
        name: "description",
        content:
          "Dock-based electric scooter sharing built for university campuses. Unlock with a tap, pay with your wallet, charge in smart docks.",
      },
      {
        property: "og:title",
        content: "VoltCampus — Ride Smart. Ride Electric.",
      },
      {
        property: "og:description",
        content: "Powering smart campus mobility with electric scooters.",
      },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Stats />
      <Features />
      <HowItWorks />
      <Pricing />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}

// Export default Landing for route composition in `routeTree.ts`.
export default Landing;

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
        <VoltLogo />
        <nav className="hidden items-center gap-8 md:flex">
          <a
            href="#features"
            className="text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            Features
          </a>
          <a
            href="#how"
            className="text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            How it works
          </a>
          <a
            href="#pricing"
            className="text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            Pricing
          </a>
          <a
            href="#faq"
            className="text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            FAQ
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <Link
            to="/auth"
            className="hidden text-sm font-semibold text-foreground sm:block"
          >
            Sign in
          </Link>
          <Link
            to="/signup"
            className="hidden rounded-2xl border border-border px-4 py-2 text-sm font-semibold text-foreground transition hover:bg-muted sm:inline-flex"
          >
            Sign up
          </Link>
          <Link
            to="/auth"
            className="inline-flex items-center gap-1.5 rounded-2xl bg-gradient-hero px-4 py-2 text-sm font-semibold text-white shadow-soft transition hover:shadow-elevated"
          >
            Book a ride <ArrowRight className="h-4 w-4" />
          </Link>
          <button className="grid h-9 w-9 place-items-center rounded-xl border md:hidden">
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-surface" />
      <div className="absolute -top-32 -right-32 -z-10 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 -z-10 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 md:px-8 md:py-24 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3 py-1 text-xs font-semibold text-primary shadow-soft">
            <Sparkles className="h-3.5 w-3.5" /> World Campus Innovation
            Challenge MVP
          </span>
          <h1 className="mt-5 text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
            Ride Smart. <br />
            Ride Electric. <br />
            <span className="text-gradient-hero">Ride VoltCampus.</span>
          </h1>
          <div className="mt-6 grid gap-3 rounded-3xl border border-border bg-white/80 p-6 shadow-soft md:max-w-xl">
            <p className="text-sm text-muted-foreground">
              VoltCampus combines dock-based scooters, campus wallet payments,
              and a full map of charging stations so students move faster,
              safer, and greener.
            </p>
            <div className="grid gap-2 sm:grid-cols-3">
              <div className="rounded-2xl bg-muted p-3 text-center text-xs font-semibold">
                Fast booking
              </div>
              <div className="rounded-2xl bg-muted p-3 text-center text-xs font-semibold">
                Campus coverage
              </div>
              <div className="rounded-2xl bg-muted p-3 text-center text-xs font-semibold">
                Secure payments
              </div>
            </div>
          </div>
          <p className="mt-6 max-w-lg text-lg text-muted-foreground">
            Dock-based electric scooter sharing for university campuses. Unlock
            with a tap, ride between smart stations, and pay by the minute — all
            from your phone.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/auth"
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-hero px-6 py-3.5 text-sm font-semibold text-white shadow-elevated transition hover:scale-[1.02]"
            >
              Book a ride <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 rounded-2xl border border-border bg-card px-6 py-3.5 text-sm font-semibold shadow-soft transition hover:bg-muted"
            >
              Create account
            </Link>
            <a
              href="#how"
              className="inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold text-muted-foreground hover:text-foreground"
            >
              How it works
            </a>
          </div>
          <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-accent text-accent" /> 4.9 student
              rating
            </div>
            <div className="h-4 w-px bg-border" />
            <div>5 campuses · 240+ rides today</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-3xl shadow-elevated">
            <img
              src={heroImg}
              alt="VoltCampus electric scooter at a smart docking station"
              width={1600}
              height={1200}
              className="aspect-[4/3] w-full object-cover"
            />
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl bg-card/90 p-4 backdrop-blur-lg shadow-soft"
            >
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-success/15 text-success animate-pulse-ring">
                  <BatteryCharging className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">
                    Nearest scooter
                  </p>
                  <p className="text-sm font-bold">VC-001 · 92%</p>
                </div>
              </div>
              <Button size="sm" className="rounded-xl">
                Unlock
              </Button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
            className="absolute -top-6 -right-4 hidden rounded-2xl bg-card p-3 shadow-elevated md:flex md:items-center md:gap-2"
          >
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-accent/20 text-accent-foreground">
              <Zap className="h-4 w-4" fill="currentColor" />
            </div>
            <div className="text-xs">
              <p className="font-bold">+12% battery</p>
              <p className="text-muted-foreground">Smart charging</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    { v: "12k+", l: "Rides this term" },
    { v: "5", l: "Campuses live" },
    { v: "8.4t", l: "CO₂ saved (kg)" },
    { v: "4.9★", l: "Avg. rating" },
  ];
  return (
    <section className="border-y bg-card">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 md:grid-cols-4 md:px-8">
        {stats.map((s) => (
          <div key={s.l} className="text-center">
            <p className="text-3xl font-bold text-gradient-hero md:text-4xl">
              {s.v}
            </p>
            <p className="mt-1 text-xs font-medium text-muted-foreground md:text-sm">
              {s.l}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Features() {
  const feats = [
    {
      icon: QrCode,
      title: "Tap to unlock",
      desc: "Scan the QR on any scooter and you're rolling in seconds. No keys, no hassle.",
    },
    {
      icon: BatteryCharging,
      title: "Smart docks",
      desc: "Auto-charging stations across campus mean a scooter is always ready.",
    },
    {
      icon: MapPin,
      title: "Live campus map",
      desc: "See every scooter, dock, and battery level in real time on your phone.",
    },
    {
      icon: Shield,
      title: "Student-verified",
      desc: "Sign up with your university email and ID. Safe rides, trusted community.",
    },
    {
      icon: Leaf,
      title: "Carbon tracker",
      desc: "Track every gram of CO₂ you save. Compete with friends on the leaderboard.",
    },
    {
      icon: Smartphone,
      title: "M-Pesa & cards",
      desc: "Top up your wallet with M-Pesa, Visa, or campus credit. Pay by the minute.",
    },
  ];
  return (
    <section id="features" className="mx-auto max-w-7xl px-4 py-20 md:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-sm font-semibold text-primary">Features</span>
        <h2 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
          Built for the way students move
        </h2>
        <p className="mt-3 text-muted-foreground">
          Every detail — from unlock to dock — engineered for the rhythm of
          campus life.
        </p>
      </div>
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {feats.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="group rounded-3xl border bg-card p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-elevated"
          >
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-volt text-white shadow-glow">
              <f.icon className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-lg font-bold">{f.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      n: "01",
      title: "Sign up with your campus email",
      desc: "Verify in under a minute with your student ID.",
    },
    {
      n: "02",
      title: "Find a scooter on the map",
      desc: "Tap any nearby dock to reserve a fully charged ride.",
    },
    {
      n: "03",
      title: "Scan, unlock, ride",
      desc: "QR-scan the scooter and zip across campus.",
    },
    {
      n: "04",
      title: "Dock and pay by the minute",
      desc: "Park at any VoltCampus station. We charge it. You go.",
    },
  ];
  return (
    <section id="how" className="bg-gradient-surface py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold text-primary">
            How it works
          </span>
          <h2 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
            From dorm to lecture in four taps
          </h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div
              key={s.n}
              className="relative rounded-3xl border bg-card p-6 shadow-soft"
            >
              <span className="text-5xl font-bold text-gradient-hero">
                {s.n}
              </span>
              <h3 className="mt-3 font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const plans = [
    {
      name: "Pay as you ride",
      price: "KSh 5",
      per: "/ min",
      desc: "No commitment. Unlock fee waived for students.",
      features: [
        "No subscription",
        "Student verified",
        "M-Pesa wallet",
        "Carbon tracker",
      ],
    },
    {
      name: "Campus Pass",
      price: "KSh 1,200",
      per: "/ month",
      desc: "Unlimited 20-minute rides. Best for daily commuters.",
      features: [
        "Unlimited 20-min rides",
        "Priority unlock",
        "Free reservations",
        "Discounted overages",
      ],
      featured: true,
    },
    {
      name: "Term Pack",
      price: "KSh 3,400",
      per: "/ term",
      desc: "Save 30% over the semester.",
      features: [
        "Everything in Campus Pass",
        "Friends-and-family rides",
        "Insurance included",
        "Cancel anytime",
      ],
    },
  ];
  return (
    <section id="pricing" className="mx-auto max-w-7xl px-4 py-20 md:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-sm font-semibold text-primary">Pricing</span>
        <h2 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
          Built for student budgets
        </h2>
      </div>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {plans.map((p) => (
          <div
            key={p.name}
            className={`relative rounded-3xl border p-7 ${p.featured ? "bg-gradient-hero text-white shadow-elevated" : "bg-card shadow-soft"}`}
          >
            {p.featured && (
              <span className="absolute -top-3 right-6 rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
                Most popular
              </span>
            )}
            <h3 className="text-lg font-bold">{p.name}</h3>
            <p
              className={`mt-1 text-sm ${p.featured ? "text-white/80" : "text-muted-foreground"}`}
            >
              {p.desc}
            </p>
            <div className="mt-5 flex items-baseline gap-1">
              <span className="text-4xl font-bold">{p.price}</span>
              <span
                className={
                  p.featured ? "text-white/80" : "text-muted-foreground"
                }
              >
                {p.per}
              </span>
            </div>
            <ul className="mt-6 space-y-2 text-sm">
              {p.features.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <ChevronRight className="h-4 w-4 shrink-0" /> {f}
                </li>
              ))}
            </ul>
            <Link
              to="/app"
              className={`mt-7 inline-flex w-full justify-center rounded-2xl px-5 py-3 text-sm font-semibold transition ${p.featured ? "bg-white text-primary hover:bg-white/95" : "bg-foreground text-background hover:opacity-90"}`}
            >
              Choose plan
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  const ts = [
    {
      name: "Shalom A.",
      role: "Nursing, Y3",
      quote:
        "I get from hostels to clinicals in 4 minutes flat. Total game-changer for early shifts.",
    },
    {
      name: "David K.",
      role: "Engineering, Y2",
      quote:
        "Cheaper than boda, more fun than walking. The map is genuinely beautiful.",
    },
    {
      name: "Priya M.",
      role: "Business, Y4",
      quote:
        "Wallet + M-Pesa works perfectly. I haven't been late to a lecture all semester.",
    },
  ];
  return (
    <section className="bg-card py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold text-primary">
            Loved on campus
          </span>
          <h2 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
            Students are riding the change
          </h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {ts.map((t) => (
            <div
              key={t.name}
              className="rounded-3xl border bg-background p-6 shadow-soft"
            >
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="mt-4 text-foreground">"{t.quote}"</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-hero text-sm font-bold text-white">
                  {t.name[0]}
                </div>
                <div>
                  <p className="text-sm font-bold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    {
      q: "Who can ride a VoltCampus scooter?",
      a: "Any verified student or staff member with a valid university email and ID.",
    },
    {
      q: "How fast can the scooters go?",
      a: "Top speed is governed at 25 km/h on campus paths for safety.",
    },
    {
      q: "What happens if I run out of battery mid-ride?",
      a: "The app routes you to the nearest dock. We waive any overage if the battery is the cause.",
    },
    {
      q: "Is there insurance?",
      a: "Yes — basic ride coverage is included on every trip, with upgraded coverage on Campus Pass.",
    },
  ];
  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 py-20 md:px-8">
      <div className="text-center">
        <span className="text-sm font-semibold text-primary">FAQ</span>
        <h2 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
          Quick answers
        </h2>
      </div>
      <div className="mt-10 space-y-3">
        {faqs.map((f) => (
          <details
            key={f.q}
            className="group rounded-2xl border bg-card p-5 shadow-soft"
          >
            <summary className="flex cursor-pointer items-center justify-between font-semibold">
              {f.q}
              <ChevronRight className="h-4 w-4 transition group-open:rotate-90" />
            </summary>
            <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section id="partners" className="px-4 pb-20 md:px-8">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-hero p-10 text-white shadow-elevated md:p-16">
        <div className="grid items-center gap-8 md:grid-cols-[2fr_1fr]">
          <div>
            <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
              Bring VoltCampus to your university.
            </h2>
            <p className="mt-3 max-w-xl text-white/85">
              We partner with administrations to roll out smart docking, fleet
              ops, and 24/7 support — turnkey, in under 8 weeks.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <Link
              to="/app"
              className="inline-flex justify-center rounded-2xl bg-white px-5 py-3.5 text-sm font-semibold text-primary shadow-soft"
            >
              Open the demo
            </Link>
            <a
              href="mailto:partners@voltcampus.app"
              className="inline-flex justify-center rounded-2xl border border-white/40 px-5 py-3.5 text-sm font-semibold"
            >
              Partner with us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-4 md:px-8">
        <div className="md:col-span-2">
          <VoltLogo />
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            Powering smart campus mobility. Built for students, by students.
            World Campus Innovation Challenge.
          </p>
        </div>
        <div>
          <p className="text-sm font-bold">Product</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>
              <a href="#features">Features</a>
            </li>
            <li>
              <a href="#pricing">Pricing</a>
            </li>
            <li>
              <Link to="/app">Open app</Link>
            </li>
            <li>
              <Link to="/admin">Admin</Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold">Company</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>About</li>
            <li>Partners</li>
            <li>Careers</li>
            <li>Contact</li>
          </ul>
        </div>
      </div>
      <div className="border-t px-4 py-4 text-center text-xs text-muted-foreground md:px-8">
        © {new Date().getFullYear()} VoltCampus. All rights reserved.
      </div>
    </footer>
  );
}
