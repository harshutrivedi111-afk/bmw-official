import { c as createLucideIcon, j as jsxRuntimeExports, b as cn, e as useAuth, r as reactExports, B as Button, L as Link, f as ue } from "./index-DGAVQA3V.js";
import { B as Badge, C as Clock } from "./badge-Y6khGYXM.js";
import { g as getModelById } from "./bmw-models-CuRZ2OT-.js";
import { b as getMyBookings, d as cancelBooking } from "./backend-CaD547gJ.js";
import { m as motion } from "./proxy-IDSuwyCe.js";
import { C as Calendar } from "./calendar-CO0qbA8M.js";
import { A as ArrowRight } from "./arrow-right-DIqfagiG.js";
import { C as CircleCheck } from "./circle-check-CFht_Btj.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
const CircleX = createLucideIcon("circle-x", __iconNode);
function Skeleton({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "skeleton",
      className: cn("bg-accent animate-pulse rounded-md", className),
      ...props
    }
  );
}
const STATUS_CONFIG = {
  pending: {
    label: "Pending",
    classes: "bg-yellow-500/15 text-yellow-400 border border-yellow-500/30",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 11 })
  },
  confirmed: {
    label: "Confirmed",
    classes: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 11 })
  },
  cancelled: {
    label: "Cancelled",
    classes: "bg-red-500/15 text-red-400 border border-red-500/30",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 11 })
  },
  completed: {
    label: "Completed",
    classes: "bg-blue-500/15 text-blue-400 border border-blue-500/30",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 11 })
  }
};
function StatusBadge({ status }) {
  const config = STATUS_CONFIG[status] ?? STATUS_CONFIG.pending;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Badge,
    {
      className: `flex items-center gap-1 text-xs uppercase tracking-wider font-medium px-2.5 py-1 rounded-sm ${config.classes}`,
      children: [
        config.icon,
        config.label
      ]
    }
  );
}
function BmwLogo() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      viewBox: "0 0 80 80",
      width: "64",
      height: "64",
      "aria-label": "BMW Logo",
      role: "img",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "circle",
          {
            cx: "40",
            cy: "40",
            r: "38",
            fill: "#1C69D4",
            stroke: "white",
            strokeWidth: "2"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "circle",
          {
            cx: "40",
            cy: "40",
            r: "28",
            fill: "none",
            stroke: "white",
            strokeWidth: "2"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M40 12 A28 28 0 0 1 68 40 L40 40 Z", fill: "white" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M40 68 A28 28 0 0 1 12 40 L40 40 Z", fill: "white" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 40 A28 28 0 0 1 40 12 L40 40 Z", fill: "#1C69D4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M68 40 A28 28 0 0 1 40 68 L40 40 Z", fill: "#1C69D4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "circle",
          {
            cx: "40",
            cy: "40",
            r: "28",
            fill: "none",
            stroke: "white",
            strokeWidth: "2"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "circle",
          {
            cx: "40",
            cy: "40",
            r: "38",
            fill: "none",
            stroke: "white",
            strokeWidth: "2"
          }
        )
      ]
    }
  ) });
}
function formatPrice(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(amount);
}
function formatDate(dateStr) {
  try {
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  } catch {
    return dateStr;
  }
}
function MyBookingsPage() {
  const { isAuthenticated, login, principalId } = useAuth();
  const [bookings, setBookings] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(true);
  const [cancelling, setCancelling] = reactExports.useState(null);
  const loadBookings = reactExports.useCallback(async () => {
    if (!principalId) return;
    setLoading(true);
    try {
      const data = await getMyBookings(principalId);
      setBookings(data.slice().sort((a, b) => b.createdAt - a.createdAt));
    } finally {
      setLoading(false);
    }
  }, [principalId]);
  reactExports.useEffect(() => {
    if (isAuthenticated && principalId) {
      loadBookings();
    } else {
      setLoading(false);
    }
  }, [isAuthenticated, principalId, loadBookings]);
  async function handleCancel(id) {
    if (!principalId) return;
    setCancelling(id);
    const ok = await cancelBooking(id, principalId);
    setCancelling(null);
    if (ok) {
      ue.success("Booking cancelled successfully.");
      await loadBookings();
    } else {
      ue.error("Unable to cancel this booking. Please try again.");
    }
  }
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center min-h-[70vh] gap-8 px-6 text-center",
        "data-ocid": "bookings-auth-gate",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(BmwLogo, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-3xl text-foreground mb-3 uppercase tracking-tight", children: "View Your Bookings" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed", children: "Sign in with your Internet Identity to access your BMW test drive reservations and track their status." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: login,
              size: "lg",
              className: "bg-primary hover:bg-primary/90 text-primary-foreground font-medium uppercase tracking-widest px-10 rounded-none h-12 transition-smooth",
              "data-ocid": "btn-sign-in-bookings",
              children: "Sign In to Continue"
            }
          )
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background min-h-screen", "data-ocid": "bookings-page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-b border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-screen-xl mx-auto px-6 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-widest font-medium", children: "My Account" }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-screen-xl mx-auto px-6 py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-trim text-primary mb-2", children: "My BMW" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-black text-4xl md:text-5xl text-foreground uppercase tracking-tight", children: "My Bookings" })
          ] }),
          loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", "data-ocid": "bookings-loading", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 w-full rounded-none" }, i)) }) : bookings.length === 0 ? (
            // ─── Empty state ───────────────────────────────────────────────
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, scale: 0.97 },
                animate: { opacity: 1, scale: 1 },
                transition: { duration: 0.35 },
                className: "flex flex-col items-center text-center py-24 gap-6",
                "data-ocid": "bookings-empty",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 28, className: "text-muted-foreground" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-2xl text-foreground mb-2 uppercase", children: "No Bookings Yet" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-xs", children: "Configure your perfect BMW and book a test drive. We'll reserve your preferred time slot." })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      asChild: true,
                      size: "lg",
                      className: "bg-primary hover:bg-primary/90 text-primary-foreground font-medium uppercase tracking-widest px-8 rounded-none h-12 transition-smooth",
                      "data-ocid": "btn-start-configuring",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", children: [
                        "Start Configuring ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16, className: "ml-2" })
                      ] })
                    }
                  )
                ]
              }
            )
          ) : (
            // ─── Bookings list ─────────────────────────────────────────────
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "bookings-list", children: bookings.map((booking, i) => {
              const model = getModelById(booking.modelId);
              const color = model == null ? void 0 : model.colors.find(
                (c) => c.id === booking.colorId
              );
              const trim = model == null ? void 0 : model.trims.find((t) => t.id === booking.trimId);
              const totalPrice = ((model == null ? void 0 : model.basePrice) ?? 0) + ((trim == null ? void 0 : trim.priceModifier) ?? 0);
              const status = booking.status;
              return /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { opacity: 0, x: -20 },
                  animate: { opacity: 1, x: 0 },
                  transition: { duration: 0.35, delay: i * 0.06 },
                  className: "bg-card border border-border rounded-none hover:border-primary/40 transition-smooth group",
                  "data-ocid": `booking-row-${booking.id}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-0", children: [
                    model && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sm:w-44 flex-shrink-0 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: model.imageUrls[0],
                        alt: `BMW ${model.name}`,
                        className: "w-full h-32 sm:h-full object-cover transition-smooth group-hover:scale-105"
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 flex-col sm:flex-row items-start sm:items-center gap-4 p-5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-trim text-muted-foreground mb-1", children: [
                          "Ref: BMW-",
                          String(booking.id).padStart(5, "0")
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-bold text-lg text-foreground mb-1 truncate", children: [
                          "BMW ",
                          (model == null ? void 0 : model.name) ?? `Model #${booking.modelId}`,
                          trim && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-normal ml-2 text-sm", children: trim.name })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3 text-xs text-muted-foreground", children: [
                          color && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "span",
                              {
                                className: "w-3.5 h-3.5 rounded-full border border-border inline-block flex-shrink-0",
                                style: { backgroundColor: color.hexCode },
                                "aria-hidden": "true"
                              }
                            ),
                            color.name
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 11 }),
                            formatDate(booking.preferredDate)
                          ] })
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-start sm:items-end gap-2.5 flex-shrink-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-xl text-foreground", children: formatPrice(totalPrice) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status }),
                        (status === "pending" || status === "confirmed") && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "button",
                            onClick: () => handleCancel(booking.id),
                            disabled: cancelling === booking.id,
                            className: "text-xs text-muted-foreground hover:text-destructive transition-colors duration-200 underline underline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed",
                            "aria-label": `Cancel booking BMW-${String(booking.id).padStart(5, "0")}`,
                            "data-ocid": `btn-cancel-${booking.id}`,
                            children: cancelling === booking.id ? "Cancelling…" : "Cancel booking"
                          }
                        )
                      ] })
                    ] })
                  ] })
                },
                booking.id
              );
            }) })
          )
        ]
      }
    ) })
  ] });
}
export {
  MyBookingsPage
};
