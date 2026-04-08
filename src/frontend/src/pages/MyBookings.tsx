import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { getModelById } from "@/data/bmw-models";
import { useAuth } from "@/hooks/use-auth";
import { cancelBooking, getMyBookings } from "@/services/backend";
import type { Booking, BookingStatus } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

// Status config: label, tailwind classes
const STATUS_CONFIG: Record<
  BookingStatus,
  { label: string; classes: string; icon: React.ReactNode }
> = {
  pending: {
    label: "Pending",
    classes: "bg-yellow-500/15 text-yellow-400 border border-yellow-500/30",
    icon: <Clock size={11} />,
  },
  confirmed: {
    label: "Confirmed",
    classes: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30",
    icon: <CheckCircle2 size={11} />,
  },
  cancelled: {
    label: "Cancelled",
    classes: "bg-red-500/15 text-red-400 border border-red-500/30",
    icon: <XCircle size={11} />,
  },
  completed: {
    label: "Completed",
    classes: "bg-blue-500/15 text-blue-400 border border-blue-500/30",
    icon: <CheckCircle2 size={11} />,
  },
};

function StatusBadge({ status }: { status: BookingStatus }) {
  const config = STATUS_CONFIG[status] ?? STATUS_CONFIG.pending;
  return (
    <Badge
      className={`flex items-center gap-1 text-xs uppercase tracking-wider font-medium px-2.5 py-1 rounded-sm ${config.classes}`}
    >
      {config.icon}
      {config.label}
    </Badge>
  );
}

function BmwLogo() {
  return (
    <div className="flex items-center gap-2">
      {/* BMW roundel */}
      <svg
        viewBox="0 0 80 80"
        width="64"
        height="64"
        aria-label="BMW Logo"
        role="img"
      >
        <circle
          cx="40"
          cy="40"
          r="38"
          fill="#1C69D4"
          stroke="white"
          strokeWidth="2"
        />
        <circle
          cx="40"
          cy="40"
          r="28"
          fill="none"
          stroke="white"
          strokeWidth="2"
        />
        {/* Quadrants */}
        <path d="M40 12 A28 28 0 0 1 68 40 L40 40 Z" fill="white" />
        <path d="M40 68 A28 28 0 0 1 12 40 L40 40 Z" fill="white" />
        <path d="M12 40 A28 28 0 0 1 40 12 L40 40 Z" fill="#1C69D4" />
        <path d="M68 40 A28 28 0 0 1 40 68 L40 40 Z" fill="#1C69D4" />
        {/* Inner ring overlay */}
        <circle
          cx="40"
          cy="40"
          r="28"
          fill="none"
          stroke="white"
          strokeWidth="2"
        />
        <circle
          cx="40"
          cy="40"
          r="38"
          fill="none"
          stroke="white"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}

function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

function formatDate(dateStr: string): string {
  try {
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return dateStr;
  }
}

export function MyBookingsPage() {
  const { isAuthenticated, login, principalId } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState<number | null>(null);

  const loadBookings = useCallback(async () => {
    if (!principalId) return;
    setLoading(true);
    try {
      const data = await getMyBookings(principalId);
      // Sort newest first
      setBookings(data.slice().sort((a, b) => b.createdAt - a.createdAt));
    } finally {
      setLoading(false);
    }
  }, [principalId]);

  useEffect(() => {
    if (isAuthenticated && principalId) {
      loadBookings();
    } else {
      setLoading(false);
    }
  }, [isAuthenticated, principalId, loadBookings]);

  async function handleCancel(id: number) {
    if (!principalId) return;
    setCancelling(id);
    const ok = await cancelBooking(id, principalId);
    setCancelling(null);
    if (ok) {
      toast.success("Booking cancelled successfully.");
      await loadBookings();
    } else {
      toast.error("Unable to cancel this booking. Please try again.");
    }
  }

  // ─── Not Authenticated ───────────────────────────────────────────────────
  if (!isAuthenticated) {
    return (
      <div
        className="flex flex-col items-center justify-center min-h-[70vh] gap-8 px-6 text-center"
        data-ocid="bookings-auth-gate"
      >
        <BmwLogo />
        <div className="max-w-sm">
          <h2 className="font-display font-black text-3xl text-foreground mb-3 uppercase tracking-tight">
            View Your Bookings
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Sign in with your Internet Identity to access your BMW test drive
            reservations and track their status.
          </p>
        </div>
        <Button
          onClick={login}
          size="lg"
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium uppercase tracking-widest px-10 rounded-none h-12 transition-smooth"
          data-ocid="btn-sign-in-bookings"
        >
          Sign In to Continue
        </Button>
      </div>
    );
  }

  // ─── Authenticated ───────────────────────────────────────────────────────
  return (
    <div className="bg-background min-h-screen" data-ocid="bookings-page">
      {/* Page sub-header */}
      <div className="border-b border-border bg-card">
        <div className="max-w-screen-xl mx-auto px-6 py-3">
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium">
            My Account
          </p>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Heading */}
          <div className="mb-10">
            <p className="text-trim text-primary mb-2">My BMW</p>
            <h1 className="font-display font-black text-4xl md:text-5xl text-foreground uppercase tracking-tight">
              My Bookings
            </h1>
          </div>

          {/* Loading skeleton */}
          {loading ? (
            <div className="space-y-4" data-ocid="bookings-loading">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-32 w-full rounded-none" />
              ))}
            </div>
          ) : bookings.length === 0 ? (
            // ─── Empty state ───────────────────────────────────────────────
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col items-center text-center py-24 gap-6"
              data-ocid="bookings-empty"
            >
              <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
                <Calendar size={28} className="text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-display font-bold text-2xl text-foreground mb-2 uppercase">
                  No Bookings Yet
                </h3>
                <p className="text-muted-foreground max-w-xs">
                  Configure your perfect BMW and book a test drive. We'll
                  reserve your preferred time slot.
                </p>
              </div>
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium uppercase tracking-widest px-8 rounded-none h-12 transition-smooth"
                data-ocid="btn-start-configuring"
              >
                <Link to="/">
                  Start Configuring <ArrowRight size={16} className="ml-2" />
                </Link>
              </Button>
            </motion.div>
          ) : (
            // ─── Bookings list ─────────────────────────────────────────────
            <div className="space-y-3" data-ocid="bookings-list">
              {bookings.map((booking, i) => {
                const model = getModelById(booking.modelId);
                const color = model?.colors.find(
                  (c) => c.id === booking.colorId,
                );
                const trim = model?.trims.find((t) => t.id === booking.trimId);
                const totalPrice =
                  (model?.basePrice ?? 0) + (trim?.priceModifier ?? 0);
                const status = booking.status as BookingStatus;

                return (
                  <motion.div
                    key={booking.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35, delay: i * 0.06 }}
                    className="bg-card border border-border rounded-none hover:border-primary/40 transition-smooth group"
                    data-ocid={`booking-row-${booking.id}`}
                  >
                    <div className="flex flex-col sm:flex-row gap-0">
                      {/* Car image strip */}
                      {model && (
                        <div className="sm:w-44 flex-shrink-0 overflow-hidden">
                          <img
                            src={model.imageUrls[0]}
                            alt={`BMW ${model.name}`}
                            className="w-full h-32 sm:h-full object-cover transition-smooth group-hover:scale-105"
                          />
                        </div>
                      )}

                      {/* Main content */}
                      <div className="flex flex-1 flex-col sm:flex-row items-start sm:items-center gap-4 p-5">
                        {/* Model info */}
                        <div className="flex-1 min-w-0">
                          {/* Reference */}
                          <p className="text-trim text-muted-foreground mb-1">
                            Ref: BMW-{String(booking.id).padStart(5, "0")}
                          </p>

                          <h3 className="font-display font-bold text-lg text-foreground mb-1 truncate">
                            BMW {model?.name ?? `Model #${booking.modelId}`}
                            {trim && (
                              <span className="text-muted-foreground font-normal ml-2 text-sm">
                                {trim.name}
                              </span>
                            )}
                          </h3>

                          {/* Color + details row */}
                          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                            {color && (
                              <span className="flex items-center gap-1.5">
                                <span
                                  className="w-3.5 h-3.5 rounded-full border border-border inline-block flex-shrink-0"
                                  style={{ backgroundColor: color.hexCode }}
                                  aria-hidden="true"
                                />
                                {color.name}
                              </span>
                            )}
                            <span className="flex items-center gap-1">
                              <Calendar size={11} />
                              {formatDate(booking.preferredDate)}
                            </span>
                          </div>
                        </div>

                        {/* Price + status + action */}
                        <div className="flex flex-col items-start sm:items-end gap-2.5 flex-shrink-0">
                          <p className="font-display font-bold text-xl text-foreground">
                            {formatPrice(totalPrice)}
                          </p>
                          <StatusBadge status={status} />
                          {(status === "pending" || status === "confirmed") && (
                            <button
                              type="button"
                              onClick={() => handleCancel(booking.id)}
                              disabled={cancelling === booking.id}
                              className="text-xs text-muted-foreground hover:text-destructive transition-colors duration-200 underline underline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                              aria-label={`Cancel booking BMW-${String(booking.id).padStart(5, "0")}`}
                              data-ocid={`btn-cancel-${booking.id}`}
                            >
                              {cancelling === booking.id
                                ? "Cancelling…"
                                : "Cancel booking"}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
