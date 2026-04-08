import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, B as Button, L as Link } from "./index-DGAVQA3V.js";
import { C as Clock, B as Badge } from "./badge-Y6khGYXM.js";
import { B as BMW_MODELS } from "./bmw-models-CuRZ2OT-.js";
import { m as motion } from "./proxy-IDSuwyCe.js";
import { G as Gauge, Z as Zap } from "./zap-CHwtsd_s.js";
import { A as ArrowRight } from "./arrow-right-DIqfagiG.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]];
const ChevronDown = createLucideIcon("chevron-down", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]];
const ChevronUp = createLucideIcon("chevron-up", __iconNode);
function ModelCard({
  model,
  index
}) {
  const displayColors = model.colors.slice(0, 4);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 28 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0.45, delay: index * 0.07 },
      className: "group",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/models/$id",
          params: { id: String(model.id) },
          "data-ocid": `model-card-${model.id}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded overflow-hidden hover:border-primary/60 transition-smooth hover:shadow-elevated flex flex-col h-full", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden aspect-video", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: model.imageUrls[0],
                  alt: `BMW ${model.name}`,
                  className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-3 left-3 flex gap-2", children: [
                model.isMPerformance && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-primary text-primary-foreground text-[10px] font-bold tracking-wider uppercase px-2 py-0.5", children: "M Performance" }),
                model.isElectric && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-accent text-accent-foreground text-[10px] font-bold tracking-wider uppercase px-2 py-0.5", children: "Electric" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 flex flex-col flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-trim text-muted-foreground mb-1", children: model.category }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-bold text-xl text-foreground mb-1 group-hover:text-primary transition-colors duration-200 truncate", children: [
                "BMW ",
                model.name
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-3", children: model.series }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1.5 mb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-[10px] text-muted-foreground bg-muted/50 border border-border px-2 py-0.5 rounded-sm font-medium", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Gauge, { size: 10, className: "text-primary" }),
                  model.specs.horsepower,
                  " hp"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-[10px] text-muted-foreground bg-muted/50 border border-border px-2 py-0.5 rounded-sm font-medium", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 10, className: "text-primary" }),
                  model.specs.acceleration,
                  "s"
                ] }),
                model.specs.range ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-[10px] text-muted-foreground bg-muted/50 border border-border px-2 py-0.5 rounded-sm font-medium", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { size: 10, className: "text-primary" }),
                  model.specs.range,
                  " km"
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center gap-1 text-[10px] text-muted-foreground bg-muted/50 border border-border px-2 py-0.5 rounded-sm font-medium", children: model.specs.drivetrain })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mb-4", children: [
                displayColors.map((color) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    title: color.name,
                    className: "w-[22px] h-[22px] rounded-full border border-border/60 flex-shrink-0 ring-0 hover:ring-2 hover:ring-primary/60 transition-all duration-150 cursor-pointer",
                    style: { backgroundColor: color.hexCode }
                  },
                  color.id
                )),
                model.colors.length > 4 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-muted-foreground font-medium pl-1", children: [
                  "+",
                  model.colors.length - 4
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-auto flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-trim text-muted-foreground", children: "Starting from" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-foreground text-lg leading-tight", children: [
                    "$",
                    model.basePrice.toLocaleString()
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary text-xs font-semibold uppercase tracking-wider flex items-center gap-1 group-hover:gap-2 transition-all duration-200", children: [
                  "Configure & Buy ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 13 })
                ] })
              ] })
            ] })
          ] })
        }
      )
    }
  );
}
const CATEGORY_FILTERS = ["All", "Sedan", "SUV", "M", "Electric"];
function FilterBar({
  activeCategory,
  onCategoryChange,
  sortOrder,
  onSortChange,
  resultCount
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10",
      "data-ocid": "filter-bar",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: CATEGORY_FILTERS.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => onCategoryChange(cat),
            "data-ocid": `filter-${cat.toLowerCase()}`,
            className: `text-trim px-4 py-1.5 rounded border transition-smooth cursor-pointer ${activeCategory === cat ? "bg-primary text-primary-foreground border-primary" : "bg-transparent text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"}`,
            children: cat
          },
          cat
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
            resultCount,
            " model",
            resultCount !== 1 ? "s" : ""
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: onSortChange,
              "data-ocid": "sort-price",
              className: "flex items-center gap-1.5 text-xs text-muted-foreground border border-border px-3 py-1.5 rounded hover:border-primary/50 hover:text-foreground transition-smooth cursor-pointer",
              children: [
                "Price",
                sortOrder === "asc" ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { size: 13 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 13 })
              ]
            }
          )
        ] })
      ]
    }
  );
}
function FeaturedBanner({ model }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 24 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0.55 },
      className: "relative rounded overflow-hidden mb-16 border border-border",
      "data-ocid": "featured-model-banner",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "relative w-full overflow-hidden",
            style: { aspectRatio: "16/5" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: "/assets/generated/bmw-m3-featured-panoramic.dim_1600x500.jpg",
                  alt: `BMW ${model.name} featured`,
                  className: "w-full h-full object-cover"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-background via-background/65 to-transparent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center px-8 md:px-14", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-lg", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-trim text-primary mb-3", children: "Featured Model" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-black text-3xl md:text-5xl text-foreground uppercase tracking-tight leading-none mb-3", children: [
            "BMW ",
            model.name
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed mb-6 max-w-sm line-clamp-2", children: model.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-4 mb-6", children: [
            {
              Icon: Gauge,
              val: `${model.specs.horsepower} HP`,
              lbl: "Power"
            },
            {
              Icon: Clock,
              val: `${model.specs.acceleration}s`,
              lbl: "0–100"
            },
            {
              Icon: Zap,
              val: model.specs.range ? `${model.specs.range} km` : `${model.specs.topSpeed} km/h`,
              lbl: model.specs.range ? "Range" : "Top Speed"
            }
          ].map(({ Icon, val, lbl }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 14, className: "text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-sm text-foreground leading-tight", children: val }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: lbl })
            ] })
          ] }, lbl)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                asChild: true,
                size: "sm",
                className: "bg-primary hover:bg-primary/90 text-primary-foreground font-medium uppercase tracking-wider",
                "data-ocid": "featured-configure-cta",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/models/$id", params: { id: String(model.id) }, children: "Configure & Buy" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                asChild: true,
                variant: "outline",
                size: "sm",
                className: "font-medium uppercase tracking-wider",
                "data-ocid": "featured-book-cta",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/booking", children: "Book Test Drive" })
              }
            )
          ] })
        ] }) })
      ]
    }
  );
}
const FEATURED_M3 = BMW_MODELS.find((m) => m.id === 5) ?? BMW_MODELS[4];
function HomePage() {
  const [activeCategory, setActiveCategory] = reactExports.useState("All");
  const [sortOrder, setSortOrder] = reactExports.useState("asc");
  const filteredModels = reactExports.useMemo(() => {
    let result = [...BMW_MODELS];
    if (activeCategory === "Sedan") {
      result = result.filter(
        (m) => m.category.toLowerCase().includes("sedan") && !m.isMPerformance
      );
    } else if (activeCategory === "SUV") {
      result = result.filter(
        (m) => m.category.toLowerCase().includes("activity") || m.category.toLowerCase().includes("suv")
      );
    } else if (activeCategory === "M") {
      result = result.filter((m) => m.isMPerformance);
    } else if (activeCategory === "Electric") {
      result = result.filter((m) => m.isElectric);
    }
    result.sort(
      (a, b) => sortOrder === "asc" ? a.basePrice - b.basePrice : b.basePrice - a.basePrice
    );
    return result;
  }, [activeCategory, sortOrder]);
  const scrollToCatalog = () => {
    var _a;
    (_a = document.getElementById("model-catalog")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative min-h-[92vh] flex items-center overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute inset-0 bg-cover bg-center",
          style: {
            backgroundImage: `url('/assets/generated/bmw-hero.dim_1920x900.jpg')`
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-background via-background/75 to-transparent" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 max-w-screen-2xl mx-auto px-6 py-24 w-full", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: -40 },
          animate: { opacity: 1, x: 0 },
          transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
          className: "max-w-2xl",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, scale: 0.8 },
                animate: { opacity: 1, scale: 1 },
                transition: { duration: 0.5, delay: 0.1 },
                className: "mb-8",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: "/assets/generated/bmw-logo-emblem-transparent.dim_200x200.png",
                    alt: "BMW",
                    className: "w-20 h-20 object-contain drop-shadow-lg"
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.p,
              {
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                transition: { duration: 0.4, delay: 0.2 },
                className: "text-trim text-primary mb-4 tracking-[0.35em]",
                children: "Sheer Driving Pleasure"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.h1,
              {
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.6, delay: 0.25 },
                className: "font-display font-black text-6xl md:text-8xl text-foreground leading-none mb-4 uppercase tracking-tight",
                children: [
                  "THE ULTIMATE",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "DRIVING" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                  "MACHINE"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.p,
              {
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                transition: { duration: 0.5, delay: 0.45 },
                className: "text-muted-foreground text-lg leading-relaxed mb-10 max-w-md",
                children: "Discover the complete BMW lineup. Configure your perfect car, choose from exclusive colour variants, and book your dream BMW today."
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 10 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.4, delay: 0.55 },
                className: "flex flex-wrap gap-4",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "lg",
                      onClick: scrollToCatalog,
                      className: "bg-primary hover:bg-primary/90 text-primary-foreground font-medium uppercase tracking-wider px-10",
                      "data-ocid": "hero-cta-explore",
                      children: "Explore Models"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      asChild: true,
                      variant: "outline",
                      size: "lg",
                      className: "font-medium uppercase tracking-wider px-8",
                      "data-ocid": "hero-cta-book",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/booking", children: "Book a Test Drive" })
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                transition: { duration: 0.4, delay: 0.7 },
                className: "flex gap-8 mt-12 pt-8 border-t border-border/40",
                children: [
                  { value: "8", label: "Models" },
                  { value: "50+", label: "Colour Variants" },
                  { value: "617", label: "Max HP" },
                  { value: "630km", label: "Max EV Range" }
                ].map(({ value, label }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-black text-2xl text-primary leading-tight", children: value }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: label })
                ] }, label))
              }
            )
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 bg-muted/20", "data-ocid": "section-featured", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-screen-2xl mx-auto px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.4 },
          className: "mb-8",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-trim text-primary mb-2", children: "Spotlight" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-3xl text-foreground", children: "Born on the Track" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FeaturedBanner, { model: FEATURED_M3 })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        id: "model-catalog",
        className: "py-20 bg-background",
        "data-ocid": "section-catalog",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-screen-2xl mx-auto px-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.4 },
              className: "mb-10",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-trim text-primary mb-2", children: "Full Lineup" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-4xl text-foreground", children: "The Complete BMW Range" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-2 max-w-xl", children: "Choose your BMW. Configure colours and variants. Book yours today." })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            FilterBar,
            {
              activeCategory,
              onCategoryChange: setActiveCategory,
              sortOrder,
              onSortChange: () => setSortOrder((s) => s === "asc" ? "desc" : "asc"),
              resultCount: filteredModels.length
            }
          ),
          filteredModels.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "text-center py-24 text-muted-foreground",
              "data-ocid": "catalog-empty",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-4xl mb-4", children: "—" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: "No models match this filter." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    className: "mt-6",
                    onClick: () => setActiveCategory("All"),
                    children: "Show All Models"
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
              "data-ocid": "model-grid",
              children: filteredModels.map((model, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ModelCard, { model, index: i }, model.id))
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-24 bg-primary/10 border-y border-primary/20",
        "data-ocid": "section-cta",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-screen-2xl mx-auto px-6 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, scale: 0.97 },
            whileInView: { opacity: 1, scale: 1 },
            viewport: { once: true },
            transition: { duration: 0.45 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: "/assets/generated/bmw-logo-emblem-transparent.dim_200x200.png",
                  alt: "BMW",
                  className: "w-14 h-14 object-contain mx-auto mb-6 opacity-80"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-trim text-primary mb-4 tracking-[0.25em]", children: "Reserve Your BMW Today" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-5xl text-foreground mb-4 uppercase tracking-tight", children: "Your Dream Car Awaits" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg mb-10 max-w-md mx-auto leading-relaxed", children: "Configure your perfect BMW, select from exclusive colour variants, and let our experts guide you home." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap justify-center gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    asChild: true,
                    size: "lg",
                    className: "bg-primary hover:bg-primary/90 text-primary-foreground font-medium uppercase tracking-wider px-10",
                    "data-ocid": "cta-book-now",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/booking", children: "Book a Test Drive" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "lg",
                    variant: "outline",
                    onClick: scrollToCatalog,
                    className: "font-medium uppercase tracking-wider px-8",
                    "data-ocid": "cta-explore-models",
                    children: "Explore Models"
                  }
                )
              ] })
            ]
          }
        ) })
      }
    )
  ] });
}
export {
  HomePage
};
