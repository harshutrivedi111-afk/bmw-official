import { c as createLucideIcon, j as jsxRuntimeExports, b as cn, r as reactExports, a as useNavigate, d as useSearch, e as useAuth, B as Button, L as Link, U as User, f as ue } from "./index-DGAVQA3V.js";
import { P as Primitive } from "./index-CZVYD6V_.js";
import { B as BMW_MODELS } from "./bmw-models-CuRZ2OT-.js";
import { c as createBooking } from "./backend-CaD547gJ.js";
import { A as ArrowLeft } from "./arrow-left-B7nlx0db.js";
import { m as motion } from "./proxy-IDSuwyCe.js";
import { M as Mail } from "./mail-CmSQi8yd.js";
import { C as Calendar } from "./calendar-CO0qbA8M.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",
      key: "5owen"
    }
  ],
  ["circle", { cx: "7", cy: "17", r: "2", key: "u2ysq9" }],
  ["path", { d: "M9 17h6", key: "r8uit2" }],
  ["circle", { cx: "17", cy: "17", r: "2", key: "axvx0g" }]
];
const Car = createLucideIcon("car", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
];
const Lock = createLucideIcon("lock", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z"
    }
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
];
const MapPin = createLucideIcon("map-pin", __iconNode$1);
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
      d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
      key: "9njp5v"
    }
  ]
];
const Phone = createLucideIcon("phone", __iconNode);
function Input({ className, type, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "input",
    {
      type,
      "data-slot": "input",
      className: cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        className
      ),
      ...props
    }
  );
}
var NAME = "Label";
var Label$1 = reactExports.forwardRef((props, forwardedRef) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.label,
    {
      ...props,
      ref: forwardedRef,
      onMouseDown: (event) => {
        var _a;
        const target = event.target;
        if (target.closest("button, input, select, textarea")) return;
        (_a = props.onMouseDown) == null ? void 0 : _a.call(props, event);
        if (!event.defaultPrevented && event.detail > 1) event.preventDefault();
      }
    }
  );
});
Label$1.displayName = NAME;
var Root = Label$1;
function Label({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "label",
      className: cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      ),
      ...props
    }
  );
}
function Textarea({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "textarea",
    {
      "data-slot": "textarea",
      className: cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      ),
      ...props
    }
  );
}
function validateForm(form) {
  const errors = {};
  if (!form.customerName.trim()) errors.customerName = "Full name is required.";
  if (!form.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!form.phone.trim()) errors.phone = "Phone number is required.";
  if (!form.address.trim()) errors.address = "Delivery address is required.";
  if (!form.preferredDate)
    errors.preferredDate = "Preferred delivery date is required.";
  return errors;
}
function BookingPage() {
  const navigate = useNavigate();
  const search = useSearch({ strict: false });
  const { isAuthenticated, login, principalId } = useAuth();
  const modelId = search.modelId ? Number(search.modelId) : BMW_MODELS[0].id;
  const colorId = search.colorId ? Number(search.colorId) : null;
  const trimId = search.trimId ? Number(search.trimId) : null;
  const model = BMW_MODELS.find((m) => m.id === modelId) ?? BMW_MODELS[0];
  const activeColor = colorId ? model.colors.find((c) => c.id === colorId) ?? model.colors[0] : model.colors[0];
  const activeTrim = trimId ? model.trims.find((t) => t.id === trimId) ?? model.trims[0] : model.trims[0];
  const totalPrice = model.basePrice + ((activeTrim == null ? void 0 : activeTrim.priceModifier) ?? 0);
  const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
  const [form, setForm] = reactExports.useState({
    customerName: "",
    email: "",
    phone: "",
    address: "",
    preferredDate: ""
  });
  const [errors, setErrors] = reactExports.useState({});
  const [touched, setTouched] = reactExports.useState({});
  const [submitting, setSubmitting] = reactExports.useState(false);
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const next = { ...form, [name]: value };
      const newErrors = validateForm(next);
      setErrors((prev) => ({
        ...prev,
        [name]: newErrors[name]
      }));
    }
  }
  function handleBlur(e) {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const newErrors = validateForm(form);
    setErrors((prev) => ({
      ...prev,
      [name]: newErrors[name]
    }));
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (!isAuthenticated) {
      login();
      return;
    }
    setTouched({
      customerName: true,
      email: true,
      phone: true,
      address: true,
      preferredDate: true
    });
    const validationErrors = validateForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSubmitting(true);
    try {
      const request = {
        modelId: model.id,
        colorId: activeColor.id,
        trimId: (activeTrim == null ? void 0 : activeTrim.id) ?? model.trims[0].id,
        customerName: form.customerName,
        email: form.email,
        phone: form.phone,
        address: form.address,
        preferredDate: form.preferredDate
      };
      const bookingId = await createBooking(
        request,
        principalId ?? "anonymous"
      );
      navigate({
        to: "/booking/confirmation",
        search: {
          bookingId: String(bookingId),
          modelName: `BMW ${model.name}`,
          colorName: activeColor.name,
          colorHex: activeColor.hexCode,
          trimName: (activeTrim == null ? void 0 : activeTrim.name) ?? "",
          totalPrice: String(totalPrice),
          customerName: form.customerName,
          email: form.email,
          preferredDate: form.preferredDate
        }
      });
    } catch {
      ue.error("Booking failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-b border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-screen-xl mx-auto px-6 py-3 flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          asChild: true,
          variant: "ghost",
          size: "sm",
          className: "gap-2 text-muted-foreground hover:text-foreground",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 14 }),
            "Models"
          ] })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/40", children: "/" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground font-medium", children: "Reserve Your BMW" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-screen-xl mx-auto px-6 py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45 },
        className: "max-w-4xl mx-auto",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-trim text-primary mb-2", children: "Configure & Reserve" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-black text-4xl lg:text-5xl text-foreground mb-10 uppercase tracking-tight", children: "Book Your BMW" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 12 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.1, duration: 0.4 },
              className: "bg-card border border-border rounded-lg p-5 mb-10 flex flex-col sm:flex-row gap-5 items-start",
              "data-ocid": "config-summary",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: model.imageUrls[0],
                    alt: `BMW ${model.name}`,
                    className: "w-full sm:w-48 h-28 object-cover rounded flex-shrink-0"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-trim text-muted-foreground mb-1", children: "Your Configuration" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-xl text-foreground mb-3", children: [
                    "BMW ",
                    model.name
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4 text-sm", children: [
                    activeColor && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "w-5 h-5 rounded-full border-2 border-border shadow-sm flex-shrink-0",
                          style: { backgroundColor: activeColor.hexCode }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: activeColor.name })
                    ] }),
                    activeTrim && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Car,
                        {
                          size: 14,
                          className: "text-muted-foreground flex-shrink-0"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                        activeTrim.name,
                        " Variant"
                      ] })
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:text-right flex-shrink-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-trim text-muted-foreground mb-1", children: "Total Price" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-black text-2xl text-foreground", children: [
                    "$",
                    totalPrice.toLocaleString()
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Starting from" })
                ] })
              ]
            }
          ),
          !isAuthenticated ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, scale: 0.97 },
              animate: { opacity: 1, scale: 1 },
              transition: { delay: 0.15, duration: 0.4 },
              className: "bg-card border border-primary/30 rounded-lg p-10 text-center",
              "data-ocid": "login-gate",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { size: 28, className: "text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-xl text-foreground mb-2", children: "Sign In to Continue" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-sm mx-auto mb-7", children: "Internet Identity authentication is required to securely complete your BMW reservation and track bookings." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    onClick: login,
                    size: "lg",
                    className: "bg-primary hover:bg-primary/90 text-primary-foreground font-medium uppercase tracking-wider px-10",
                    "data-ocid": "btn-login-to-book",
                    children: "Sign In to Book"
                  }
                )
              ]
            }
          ) : (
            /* Booking Form */
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.form,
              {
                initial: { opacity: 0, y: 12 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.2, duration: 0.4 },
                onSubmit: handleSubmit,
                noValidate: true,
                className: "space-y-8",
                "data-ocid": "booking-form",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-lg p-6 space-y-5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-trim text-muted-foreground border-b border-border pb-3", children: "Customer Details" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Label,
                        {
                          htmlFor: "customerName",
                          className: "flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wider mb-2",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(User, { size: 12 }),
                            " Full Name",
                            " ",
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          id: "customerName",
                          name: "customerName",
                          value: form.customerName,
                          onChange: handleChange,
                          onBlur: handleBlur,
                          placeholder: "e.g. James Anderson",
                          "aria-invalid": !!errors.customerName,
                          "aria-describedby": errors.customerName ? "error-name" : void 0,
                          className: `bg-card border-input ${errors.customerName ? "border-destructive focus-visible:ring-destructive" : ""}`,
                          "data-ocid": "input-name"
                        }
                      ),
                      errors.customerName && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          id: "error-name",
                          className: "text-destructive text-xs mt-1.5 flex items-center gap-1",
                          children: errors.customerName
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          Label,
                          {
                            htmlFor: "email",
                            className: "flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wider mb-2",
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 12 }),
                              " Email",
                              " ",
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                            ]
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Input,
                          {
                            id: "email",
                            name: "email",
                            type: "email",
                            value: form.email,
                            onChange: handleChange,
                            onBlur: handleBlur,
                            placeholder: "james@example.com",
                            "aria-invalid": !!errors.email,
                            "aria-describedby": errors.email ? "error-email" : void 0,
                            className: `bg-card border-input ${errors.email ? "border-destructive focus-visible:ring-destructive" : ""}`,
                            "data-ocid": "input-email"
                          }
                        ),
                        errors.email && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "p",
                          {
                            id: "error-email",
                            className: "text-destructive text-xs mt-1.5",
                            children: errors.email
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          Label,
                          {
                            htmlFor: "phone",
                            className: "flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wider mb-2",
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { size: 12 }),
                              " Phone",
                              " ",
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                            ]
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Input,
                          {
                            id: "phone",
                            name: "phone",
                            type: "tel",
                            value: form.phone,
                            onChange: handleChange,
                            onBlur: handleBlur,
                            placeholder: "+1 (555) 000-0000",
                            "aria-invalid": !!errors.phone,
                            "aria-describedby": errors.phone ? "error-phone" : void 0,
                            className: `bg-card border-input ${errors.phone ? "border-destructive focus-visible:ring-destructive" : ""}`,
                            "data-ocid": "input-phone"
                          }
                        ),
                        errors.phone && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "p",
                          {
                            id: "error-phone",
                            className: "text-destructive text-xs mt-1.5",
                            children: errors.phone
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Label,
                        {
                          htmlFor: "address",
                          className: "flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wider mb-2",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 12 }),
                            " Delivery Address",
                            " ",
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Textarea,
                        {
                          id: "address",
                          name: "address",
                          value: form.address,
                          onChange: handleChange,
                          onBlur: handleBlur,
                          placeholder: "Street address, city, state, ZIP code",
                          rows: 3,
                          "aria-invalid": !!errors.address,
                          "aria-describedby": errors.address ? "error-address" : void 0,
                          className: `bg-card border-input resize-none ${errors.address ? "border-destructive focus-visible:ring-destructive" : ""}`,
                          "data-ocid": "input-address"
                        }
                      ),
                      errors.address && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          id: "error-address",
                          className: "text-destructive text-xs mt-1.5",
                          children: errors.address
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xs", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Label,
                        {
                          htmlFor: "preferredDate",
                          className: "flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wider mb-2",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 12 }),
                            " Preferred Delivery Date",
                            " ",
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          id: "preferredDate",
                          name: "preferredDate",
                          type: "date",
                          value: form.preferredDate,
                          onChange: handleChange,
                          onBlur: handleBlur,
                          min: today,
                          "aria-invalid": !!errors.preferredDate,
                          "aria-describedby": errors.preferredDate ? "error-date" : void 0,
                          className: `bg-card border-input ${errors.preferredDate ? "border-destructive focus-visible:ring-destructive" : ""}`,
                          "data-ocid": "input-date"
                        }
                      ),
                      errors.preferredDate && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          id: "error-date",
                          className: "text-destructive text-xs mt-1.5",
                          children: errors.preferredDate
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-4 items-center", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        type: "submit",
                        size: "lg",
                        disabled: submitting,
                        className: "w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground font-medium uppercase tracking-wider px-12 transition-smooth",
                        "data-ocid": "btn-submit-booking",
                        children: submitting ? "Submitting…" : "Confirm Booking"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "No deposit required. Our team will contact you within 24 hours." })
                  ] })
                ]
              }
            )
          )
        ]
      }
    ) })
  ] });
}
export {
  BookingPage
};
