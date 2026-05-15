import {
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { Layout } from "./components/Layout";
import { useAuthStore } from "./hooks/useAuthStore";

// Lazy pages
const HomePage = lazy(() =>
  import("./pages/Home").then((m) => ({ default: m.HomePage })),
);
const LoginPage = lazy(() =>
  import("./pages/Login").then((m) => ({ default: m.LoginPage })),
);
const RegisterPage = lazy(() =>
  import("./pages/Register").then((m) => ({ default: m.RegisterPage })),
);
const WinGoPage = lazy(() =>
  import("./pages/WinGo").then((m) => ({ default: m.WinGoPage })),
);
const AviatorPage = lazy(() =>
  import("./pages/Aviator").then((m) => ({ default: m.AviatorPage })),
);
const AccountPage = lazy(() =>
  import("./pages/Account").then((m) => ({ default: m.AccountPage })),
);
const WalletPage = lazy(() =>
  import("./pages/Wallet").then((m) => ({ default: m.WalletPage })),
);
const ChickenRoadPage = lazy(() =>
  import("./pages/ChickenRoad").then((m) => ({ default: m.ChickenRoadPage })),
);
const AdminPage = lazy(() =>
  import("./pages/Admin").then((m) => ({ default: m.AdminPage })),
);
const PromotionsPage = lazy(() =>
  import("./pages/Promotions").then((m) => ({ default: m.PromotionsPage })),
);
const ActivityPage = lazy(() =>
  import("./pages/Activity").then((m) => ({ default: m.ActivityPage })),
);
const VIPPage = lazy(() =>
  import("./pages/VIP").then((m) => ({ default: m.VIPPage })),
);
const NotificationsPage = lazy(() =>
  import("./pages/Notifications").then((m) => ({
    default: m.NotificationsPage,
  })),
);
const DepositHistoryPage = lazy(() =>
  import("./pages/DepositHistory").then((m) => ({
    default: m.DepositHistoryPage,
  })),
);
const WithdrawalHistoryPage = lazy(() =>
  import("./pages/WithdrawalHistory").then((m) => ({
    default: m.WithdrawalHistoryPage,
  })),
);
const TransactionHistoryPage = lazy(() =>
  import("./pages/TransactionHistory").then((m) => ({
    default: m.TransactionHistoryPage,
  })),
);

const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen bg-background">
    <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
  </div>
);

// Helper to get auth state (outside React render)
const getAuth = () => useAuthStore.getState();

// Root route with Layout
const rootRoute = createRootRoute({
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <Layout />
    </Suspense>
  ),
});

// Public routes
const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: LoginPage,
  beforeLoad: () => {
    if (getAuth().isAuthenticated()) throw redirect({ to: "/" });
  },
});

const registerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/register",
  component: RegisterPage,
  beforeLoad: () => {
    if (getAuth().isAuthenticated()) throw redirect({ to: "/" });
  },
});

// Protected routes
const wingoRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/wingo",
  component: WinGoPage,
  beforeLoad: () => {
    if (!getAuth().isAuthenticated()) throw redirect({ to: "/login" });
  },
});
const chickenRoadRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/chicken-road",
  component: ChickenRoadPage,
  beforeLoad: () => {
    if (!getAuth().isAuthenticated()) throw redirect({ to: "/login" });
  },
});

const aviatorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/aviator",
  component: AviatorPage,
  beforeLoad: () => {
    if (!getAuth().isAuthenticated()) throw redirect({ to: "/login" });
  },
});

const accountRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/account",
  component: AccountPage,
  beforeLoad: () => {
    if (!getAuth().isAuthenticated()) throw redirect({ to: "/login" });
  },
});

const walletRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/wallet",
  component: WalletPage,
  beforeLoad: () => {
    if (!getAuth().isAuthenticated()) throw redirect({ to: "/login" });
  },
});

const promotionsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/promotions",
  component: PromotionsPage,
});

const activityRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/activity",
  component: ActivityPage,
  beforeLoad: () => {
    if (!getAuth().isAuthenticated()) throw redirect({ to: "/login" });
  },
});

// VIP route (public)
const vipRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/vip",
  component: VIPPage,
});

// Protected history/notification routes
const notificationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/notifications",
  component: NotificationsPage,
  beforeLoad: () => {
    if (!getAuth().isAuthenticated()) throw redirect({ to: "/login" });
  },
});

const depositHistoryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/deposit-history",
  component: DepositHistoryPage,
  beforeLoad: () => {
    if (!getAuth().isAuthenticated()) throw redirect({ to: "/login" });
  },
});

const withdrawalHistoryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/withdrawal-history",
  component: WithdrawalHistoryPage,
  beforeLoad: () => {
    if (!getAuth().isAuthenticated()) throw redirect({ to: "/login" });
  },
});

const transactionHistoryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/transaction-history",
  component: TransactionHistoryPage,
  beforeLoad: () => {
    if (!getAuth().isAuthenticated()) throw redirect({ to: "/login" });
  },
});

// Admin route — auth is handled inside AdminPage (standalone password gate)
const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: AdminPage,
});

const routeTree = rootRoute.addChildren([
  chickenRoadRoute,
  homeRoute,
  loginRoute,
  registerRoute,
  wingoRoute,
  aviatorRoute,
  accountRoute,
  walletRoute,
  promotionsRoute,
  activityRoute,
  adminRoute,
  vipRoute,
  notificationsRoute,
  depositHistoryRoute,
  withdrawalHistoryRoute,
  transactionHistoryRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
