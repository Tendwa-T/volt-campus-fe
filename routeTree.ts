import {
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import RootPage from "./routes/__root";
import IndexPage from "./routes/index";
import AppLayoutPage from "./routes/app";
import AppIndexPage from "./routes/app.index";
import AppBookPage from "./routes/app.book";
import AppRidePage from "./routes/app.ride";
import AppStationsPage from "./routes/app.stations";
import AppWalletPage from "./routes/app.wallet";
import AuthPage from "./routes/auth";
import SignupPage from "./routes/signup";
import AdminLayoutPage from "./routes/admin";
import AdminIndexPage from "./routes/admin.index";

const rootRoute = createRootRoute({ component: RootPage });

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: IndexPage,
});

const appLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/app",
  component: AppLayoutPage,
});

const appIndexRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/",
  component: AppIndexPage,
});

const appBookRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/book",
  component: AppBookPage,
});

const appRideRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/ride",
  component: AppRidePage,
});

const appStationsRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/stations",
  component: AppStationsPage,
});

const appWalletRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/wallet",
  component: AppWalletPage,
});

const authRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/auth",
  component: AuthPage,
});

const adminLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: AdminLayoutPage,
});

const adminIndexRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/",
  component: AdminIndexPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  authRoute,
  createRoute({
    getParentRoute: () => rootRoute,
    path: "/signup",
    component: SignupPage,
  }),
  appLayoutRoute.addChildren([
    appIndexRoute,
    appBookRoute,
    appRideRoute,
    appStationsRoute,
    appWalletRoute,
  ]),
  adminLayoutRoute.addChildren([adminIndexRoute]),
]);

export { routeTree };
export const router = createRouter({ routeTree });
