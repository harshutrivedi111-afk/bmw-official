import { c as createLucideIcon, d as useSearch, j as jsxRuntimeExports, U as User, B as Button, L as Link } from "./index-DGAVQA3V.js";
import { S as Separator } from "./separator-D4thHbVk.js";
import { M as Mail } from "./mail-CmSQi8yd.js";
import { C as Calendar } from "./calendar-CO0qbA8M.js";
import { m as motion } from "./proxy-IDSuwyCe.js";
import { C as CircleCheck } from "./circle-check-CFht_Btj.js";
import { A as ArrowRight } from "./arrow-right-DIqfagiG.js";
import "./index-CZVYD6V_.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
      key: "vktsd0"
    }
  ],
  ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
];
const Tag = createLucideIcon("tag", __iconNode);
function BookingConfirmationPage() {
  const search = useSearch({ strict: false });
  const bookingId = search.bookingId ? String(search.bookingId) : "—";
  const modelName = search.modelName ? String(search.modelName) : "Your BMW";
  const colorName = search.colorName ? String(search.colorName) : "";
  const colorHex = search.colorHex ? String(search.colorHex) : "#cccccc";
  const trimName = search.trimName ? String(search.trimName) : "";
  const totalPrice = search.totalPrice ? Number(search.totalPrice) : null;
  const customerName = search.customerName ? String(search.customerName) : "Customer";
  const email = search.email ? String(search.email) : "";
  const preferredDate = search.preferredDate ? String(search.preferredDate) : "";
  const formattedDate = preferredDate ? (/* @__PURE__ */ new Date(`${preferredDate}T00:00:00`)).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  }) : "—";
  const referenceId = `BMW-${String(bookingId).padStart(6, "0")}`;
  const summaryRows = [
    {
      key: "model",
      label: "Model",
      value: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: modelName }),
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { size: 14, className: "text-primary" })
    },
    ...colorName ? [
      {
        key: "color",
        label: "Color",
        value: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2 justify-end", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "w-4 h-4 rounded-full border border-border inline-block",
              style: { backgroundColor: colorHex }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: colorName })
        ] }),
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "w-3.5 h-3.5 rounded-full border border-border inline-block",
            style: { backgroundColor: colorHex }
          }
        )
      }
    ] : [],
    ...trimName ? [
      {
        key: "trim",
        label: "Variant",
        value: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: trimName }),
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { size: 14, className: "text-muted-foreground" })
      }
    ] : [],
    ...totalPrice !== null ? [
      {
        key: "price",
        label: "Total Price",
        value: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-black text-lg text-foreground", children: [
          "$",
          totalPrice.toLocaleString()
        ] }),
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { size: 14, className: "text-muted-foreground" })
      }
    ] : [],
    {
      key: "customer",
      label: "Customer",
      value: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: customerName }),
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { size: 14, className: "text-muted-foreground" })
    },
    ...email ? [
      {
        key: "email",
        label: "Email",
        value: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground text-sm", children: email }),
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 14, className: "text-muted-foreground" })
      }
    ] : [],
    {
      key: "date",
      label: "Delivery Date",
      value: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: formattedDate }),
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 14, className: "text-muted-foreground" })
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-background min-h-[85vh] flex items-center justify-center px-6 py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-lg w-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { scale: 0.5, opacity: 0 },
        animate: { scale: 1, opacity: 1 },
        transition: {
          type: "spring",
          stiffness: 300,
          damping: 20,
          duration: 0.6
        },
        className: "flex justify-center mb-6",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-24 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 48, className: "text-primary" }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.2, duration: 0.45 },
        className: "text-center mb-8",
        "data-ocid": "booking-confirmation",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-trim text-primary mb-3 tracking-[0.25em]", children: "Reservation Complete" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-black text-4xl text-foreground mb-3 uppercase tracking-tight", children: "Booking Confirmed!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground leading-relaxed", children: [
            "Your",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: modelName }),
            " ",
            "has been successfully reserved. Our BMW specialist will contact you within 24 hours to confirm your appointment."
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.35, duration: 0.45 },
        className: "bg-card border border-border rounded-lg overflow-hidden mb-8",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary/8 border-b border-border px-5 py-4 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-trim text-muted-foreground", children: "Booking Reference" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-foreground text-lg mt-0.5", children: referenceId })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-trim text-primary bg-primary/10 border border-primary/20 rounded px-3 py-1", children: "Confirmed" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-4 space-y-3.5", children: summaryRows.map((row, rowIndex) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2 text-sm text-muted-foreground flex-shrink-0", children: [
                row.icon,
                row.label
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-right min-w-0 break-words", children: row.value })
            ] }),
            rowIndex < summaryRows.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "mt-3.5" })
          ] }, row.key)) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.5, duration: 0.4 },
        className: "flex flex-col sm:flex-row gap-4",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              asChild: true,
              size: "lg",
              className: "flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-medium uppercase tracking-wider transition-smooth",
              "data-ocid": "btn-view-bookings",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/bookings", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 16, className: "mr-2" }),
                "View My Bookings"
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              asChild: true,
              variant: "outline",
              size: "lg",
              className: "flex-1 font-medium uppercase tracking-wider border-border hover:bg-card transition-smooth",
              "data-ocid": "btn-back-to-models",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", children: [
                "Back to Models",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16, className: "ml-2" })
              ] })
            }
          )
        ]
      }
    )
  ] }) });
}
export {
  BookingConfirmationPage
};
