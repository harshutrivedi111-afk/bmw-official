import { Layout } from "@/components/layout/Layout";
import {
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";

// Lazy-loaded pages
const HomePage = lazy(() =>
  import("@/pages/Home").then((m) => ({ default: m.HomePage })),
);
const ModelDetailPage = lazy(() =>
  import("@/pages/ModelDetail").then((m) => ({ default: m.ModelDetailPage })),
);
const BookingPage = lazy(() =>
  import("@/pages/Booking").then((m) => ({ default: m.BookingPage })),
);
const BookingConfirmationPage = lazy(() =>
  import("@/pages/BookingConfirmation").then((m) => ({
    default: m.BookingConfirmationPage,
  })),
);
const MyBookingsPage = lazy(() =>
  import("@/pages/MyBookings").then((m) => ({ default: m.MyBookingsPage })),
);

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

const rootRoute = createRootRoute({
  component: Layout,
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <HomePage />
    </Suspense>
  ),
});

const modelDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/models/$id",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ModelDetailPage />
    </Suspense>
  ),
});

const bookingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/booking",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <BookingPage />
    </Suspense>
  ),
});

const bookingConfirmationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/booking/confirmation",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <BookingConfirmationPage />
    </Suspense>
  ),
});

const myBookingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/bookings",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <MyBookingsPage />
    </Suspense>
  ),
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  modelDetailRoute,
  bookingRoute,
  bookingConfirmationRoute,
  myBookingsRoute,
]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
