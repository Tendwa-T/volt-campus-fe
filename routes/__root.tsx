import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
// Removed lovable-error-reporting dependency; use console logging instead.

function NotFoundComponent() {
  return (
    <div className="grid min-h-screen place-items-center bg-gradient-surface px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-gradient-hero">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          This dock is empty. Try heading back to base.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-2xl bg-gradient-hero px-5 py-2.5 text-sm font-semibold text-white shadow-soft"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    console.error("Root boundary error:", error, {
      boundary: "tanstack_root_error_component",
    });
  }, [error]);
  return (
    <div className="grid min-h-screen place-items-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold">Something shorted out</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          We hit a bump in the ride. Try again.
        </p>
        <button
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="mt-6 rounded-2xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
        >
          Try again
        </button>
      </div>
    </div>
  );
}

// Export the root component as default so `routeTree` can import it for composition.
export default RootComponent;

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()(
  {
    head: () => ({
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { title: "VoltCampus — Powering Smart Campus Mobility" },
        {
          name: "description",
          content:
            "Dock-based electric scooter sharing for university campuses. Ride smart. Ride electric. Ride VoltCampus.",
        },
        {
          property: "og:title",
          content: "VoltCampus — Powering Smart Campus Mobility",
        },
        {
          property: "og:description",
          content:
            "Dock-based electric scooter sharing for university campuses.",
        },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [
        { rel: "stylesheet", href: appCss },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossOrigin: "anonymous",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Exo:ital,wght@0,100..900;1,100..900&display=swap",
        },
      ],
    }),
    shellComponent: RootShell,
    component: RootComponent,
    notFoundComponent: NotFoundComponent,
    errorComponent: ErrorComponent,
  },
);

function RootShell({ children }: { children: ReactNode }) {
  // For client-side rendering we must not render `<html>`/`<body>` tags
  // inside the existing document. Render a fragment that places the
  // route `HeadContent` and the route `Scripts` appropriately.
  return (
    <>
      <HeadContent />
      <div>
        {children}
        <Scripts />
      </div>
    </>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
