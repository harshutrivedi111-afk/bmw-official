import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, u as useParams, a as useNavigate, B as Button, L as Link } from "./index-DGAVQA3V.js";
import { B as Badge, C as Clock } from "./badge-Y6khGYXM.js";
import { S as Separator } from "./separator-D4thHbVk.js";
import { B as BMW_MODELS } from "./bmw-models-CuRZ2OT-.js";
import { g as getModelColors, a as getModelTrims } from "./backend-CaD547gJ.js";
import { A as ArrowLeft } from "./arrow-left-B7nlx0db.js";
import { M as MotionConfigContext, i as isHTMLElement, u as useConstant, P as PresenceContext, a as usePresence, b as useIsomorphicLayoutEffect, L as LayoutGroupContext, m as motion } from "./proxy-IDSuwyCe.js";
import { G as Gauge, Z as Zap } from "./zap-CHwtsd_s.js";
import "./index-CZVYD6V_.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const CircleCheckBig = createLucideIcon("circle-check-big", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["line", { x1: "3", x2: "15", y1: "22", y2: "22", key: "xegly4" }],
  ["line", { x1: "4", x2: "14", y1: "9", y2: "9", key: "xcnuvu" }],
  ["path", { d: "M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18", key: "16j0yd" }],
  [
    "path",
    {
      d: "M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5",
      key: "7cu91f"
    }
  ]
];
const Fuel = createLucideIcon("fuel", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M20 7h-9", key: "3s1dr2" }],
  ["path", { d: "M14 17H5", key: "gfn3mx" }],
  ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
  ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
];
const Settings2 = createLucideIcon("settings-2", __iconNode);
function setRef(ref, value) {
  if (typeof ref === "function") {
    return ref(value);
  } else if (ref !== null && ref !== void 0) {
    ref.current = value;
  }
}
function composeRefs(...refs) {
  return (node) => {
    let hasCleanup = false;
    const cleanups = refs.map((ref) => {
      const cleanup = setRef(ref, node);
      if (!hasCleanup && typeof cleanup === "function") {
        hasCleanup = true;
      }
      return cleanup;
    });
    if (hasCleanup) {
      return () => {
        for (let i = 0; i < cleanups.length; i++) {
          const cleanup = cleanups[i];
          if (typeof cleanup === "function") {
            cleanup();
          } else {
            setRef(refs[i], null);
          }
        }
      };
    }
  };
}
function useComposedRefs(...refs) {
  return reactExports.useCallback(composeRefs(...refs), refs);
}
class PopChildMeasure extends reactExports.Component {
  getSnapshotBeforeUpdate(prevProps) {
    const element = this.props.childRef.current;
    if (isHTMLElement(element) && prevProps.isPresent && !this.props.isPresent && this.props.pop !== false) {
      const parent = element.offsetParent;
      const parentWidth = isHTMLElement(parent) ? parent.offsetWidth || 0 : 0;
      const parentHeight = isHTMLElement(parent) ? parent.offsetHeight || 0 : 0;
      const computedStyle = getComputedStyle(element);
      const size = this.props.sizeRef.current;
      size.height = parseFloat(computedStyle.height);
      size.width = parseFloat(computedStyle.width);
      size.top = element.offsetTop;
      size.left = element.offsetLeft;
      size.right = parentWidth - size.width - size.left;
      size.bottom = parentHeight - size.height - size.top;
    }
    return null;
  }
  /**
   * Required with getSnapshotBeforeUpdate to stop React complaining.
   */
  componentDidUpdate() {
  }
  render() {
    return this.props.children;
  }
}
function PopChild({ children, isPresent, anchorX, anchorY, root, pop }) {
  var _a;
  const id = reactExports.useId();
  const ref = reactExports.useRef(null);
  const size = reactExports.useRef({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
  });
  const { nonce } = reactExports.useContext(MotionConfigContext);
  const childRef = ((_a = children.props) == null ? void 0 : _a.ref) ?? (children == null ? void 0 : children.ref);
  const composedRef = useComposedRefs(ref, childRef);
  reactExports.useInsertionEffect(() => {
    const { width, height, top, left, right, bottom } = size.current;
    if (isPresent || pop === false || !ref.current || !width || !height)
      return;
    const x = anchorX === "left" ? `left: ${left}` : `right: ${right}`;
    const y = anchorY === "bottom" ? `bottom: ${bottom}` : `top: ${top}`;
    ref.current.dataset.motionPopId = id;
    const style = document.createElement("style");
    if (nonce)
      style.nonce = nonce;
    const parent = root ?? document.head;
    parent.appendChild(style);
    if (style.sheet) {
      style.sheet.insertRule(`
          [data-motion-pop-id="${id}"] {
            position: absolute !important;
            width: ${width}px !important;
            height: ${height}px !important;
            ${x}px !important;
            ${y}px !important;
          }
        `);
    }
    return () => {
      var _a2;
      (_a2 = ref.current) == null ? void 0 : _a2.removeAttribute("data-motion-pop-id");
      if (parent.contains(style)) {
        parent.removeChild(style);
      }
    };
  }, [isPresent]);
  return jsxRuntimeExports.jsx(PopChildMeasure, { isPresent, childRef: ref, sizeRef: size, pop, children: pop === false ? children : reactExports.cloneElement(children, { ref: composedRef }) });
}
const PresenceChild = ({ children, initial, isPresent, onExitComplete, custom, presenceAffectsLayout, mode, anchorX, anchorY, root }) => {
  const presenceChildren = useConstant(newChildrenMap);
  const id = reactExports.useId();
  let isReusedContext = true;
  let context = reactExports.useMemo(() => {
    isReusedContext = false;
    return {
      id,
      initial,
      isPresent,
      custom,
      onExitComplete: (childId) => {
        presenceChildren.set(childId, true);
        for (const isComplete of presenceChildren.values()) {
          if (!isComplete)
            return;
        }
        onExitComplete && onExitComplete();
      },
      register: (childId) => {
        presenceChildren.set(childId, false);
        return () => presenceChildren.delete(childId);
      }
    };
  }, [isPresent, presenceChildren, onExitComplete]);
  if (presenceAffectsLayout && isReusedContext) {
    context = { ...context };
  }
  reactExports.useMemo(() => {
    presenceChildren.forEach((_, key) => presenceChildren.set(key, false));
  }, [isPresent]);
  reactExports.useEffect(() => {
    !isPresent && !presenceChildren.size && onExitComplete && onExitComplete();
  }, [isPresent]);
  children = jsxRuntimeExports.jsx(PopChild, { pop: mode === "popLayout", isPresent, anchorX, anchorY, root, children });
  return jsxRuntimeExports.jsx(PresenceContext.Provider, { value: context, children });
};
function newChildrenMap() {
  return /* @__PURE__ */ new Map();
}
const getChildKey = (child) => child.key || "";
function onlyElements(children) {
  const filtered = [];
  reactExports.Children.forEach(children, (child) => {
    if (reactExports.isValidElement(child))
      filtered.push(child);
  });
  return filtered;
}
const AnimatePresence = ({ children, custom, initial = true, onExitComplete, presenceAffectsLayout = true, mode = "sync", propagate = false, anchorX = "left", anchorY = "top", root }) => {
  const [isParentPresent, safeToRemove] = usePresence(propagate);
  const presentChildren = reactExports.useMemo(() => onlyElements(children), [children]);
  const presentKeys = propagate && !isParentPresent ? [] : presentChildren.map(getChildKey);
  const isInitialRender = reactExports.useRef(true);
  const pendingPresentChildren = reactExports.useRef(presentChildren);
  const exitComplete = useConstant(() => /* @__PURE__ */ new Map());
  const exitingComponents = reactExports.useRef(/* @__PURE__ */ new Set());
  const [diffedChildren, setDiffedChildren] = reactExports.useState(presentChildren);
  const [renderedChildren, setRenderedChildren] = reactExports.useState(presentChildren);
  useIsomorphicLayoutEffect(() => {
    isInitialRender.current = false;
    pendingPresentChildren.current = presentChildren;
    for (let i = 0; i < renderedChildren.length; i++) {
      const key = getChildKey(renderedChildren[i]);
      if (!presentKeys.includes(key)) {
        if (exitComplete.get(key) !== true) {
          exitComplete.set(key, false);
        }
      } else {
        exitComplete.delete(key);
        exitingComponents.current.delete(key);
      }
    }
  }, [renderedChildren, presentKeys.length, presentKeys.join("-")]);
  const exitingChildren = [];
  if (presentChildren !== diffedChildren) {
    let nextChildren = [...presentChildren];
    for (let i = 0; i < renderedChildren.length; i++) {
      const child = renderedChildren[i];
      const key = getChildKey(child);
      if (!presentKeys.includes(key)) {
        nextChildren.splice(i, 0, child);
        exitingChildren.push(child);
      }
    }
    if (mode === "wait" && exitingChildren.length) {
      nextChildren = exitingChildren;
    }
    setRenderedChildren(onlyElements(nextChildren));
    setDiffedChildren(presentChildren);
    return null;
  }
  const { forceRender } = reactExports.useContext(LayoutGroupContext);
  return jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: renderedChildren.map((child) => {
    const key = getChildKey(child);
    const isPresent = propagate && !isParentPresent ? false : presentChildren === renderedChildren || presentKeys.includes(key);
    const onExit = () => {
      if (exitingComponents.current.has(key)) {
        return;
      }
      if (exitComplete.has(key)) {
        exitingComponents.current.add(key);
        exitComplete.set(key, true);
      } else {
        return;
      }
      let isEveryExitComplete = true;
      exitComplete.forEach((isExitComplete) => {
        if (!isExitComplete)
          isEveryExitComplete = false;
      });
      if (isEveryExitComplete) {
        forceRender == null ? void 0 : forceRender();
        setRenderedChildren(pendingPresentChildren.current);
        propagate && (safeToRemove == null ? void 0 : safeToRemove());
        onExitComplete && onExitComplete();
      }
    };
    return jsxRuntimeExports.jsx(PresenceChild, { isPresent, initial: !isInitialRender.current || initial ? void 0 : false, custom, presenceAffectsLayout, mode, root, onExitComplete: isPresent ? void 0 : onExit, anchorX, anchorY, children: child }, key);
  }) });
};
function ColorSwatch({
  color,
  selected,
  onSelect
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick: onSelect,
      className: "relative flex flex-col items-center gap-1.5 group",
      "aria-label": `Select color ${color.name}`,
      "data-ocid": `color-swatch-${color.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `w-9 h-9 rounded-full block transition-smooth ${selected ? "ring-2 ring-primary ring-offset-2 ring-offset-background scale-110 shadow-elevated" : "ring-1 ring-border group-hover:ring-primary/60 group-hover:scale-105"}`,
            style: { backgroundColor: color.hexCode },
            title: color.name
          }
        ),
        selected && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-primary font-semibold whitespace-nowrap max-w-[56px] text-center leading-tight", children: color.name })
      ]
    }
  );
}
function TrimCard({
  trim,
  selected,
  onSelect,
  basePrice
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick: onSelect,
      className: `w-full text-left p-4 rounded border transition-smooth ${selected ? "border-primary bg-primary/10 shadow-elevated" : "border-border bg-card hover:border-primary/50 hover:bg-card/80"}`,
      "data-ocid": `trim-card-${trim.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 mb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground text-sm truncate", children: trim.name }),
              selected && /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { size: 14, className: "text-primary flex-shrink-0" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 leading-snug", children: trim.description })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right flex-shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-black text-foreground text-sm", children: [
              "$",
              (basePrice + trim.priceModifier).toLocaleString()
            ] }),
            trim.priceModifier > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-primary font-medium", children: [
              "+$",
              trim.priceModifier.toLocaleString()
            ] }),
            trim.priceModifier === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Base" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "mt-3 grid grid-cols-1 gap-1", children: [
          trim.features.slice(0, 4).map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "li",
            {
              className: "flex items-center gap-2 text-xs text-muted-foreground",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `w-1 h-1 rounded-full flex-shrink-0 ${selected ? "bg-primary" : "bg-muted-foreground/50"}`
                  }
                ),
                f
              ]
            },
            f
          )),
          trim.features.length > 4 && /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "text-xs text-primary mt-0.5", children: [
            "+",
            trim.features.length - 4,
            " more features"
          ] })
        ] })
      ]
    }
  );
}
function SpecTile({
  icon: Icon,
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded p-4 flex flex-col gap-1.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 15, className: "text-primary" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-trim text-muted-foreground text-[10px] tracking-widest uppercase", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground text-sm leading-snug", children: value })
  ] });
}
function ModelDetailPage() {
  const { id } = useParams({ from: "/models/$id" });
  const navigate = useNavigate();
  const model = reactExports.useMemo(
    () => BMW_MODELS.find((m) => m.id === Number(id)),
    [id]
  );
  const [colors, setColors] = reactExports.useState((model == null ? void 0 : model.colors) ?? []);
  const [trims, setTrims] = reactExports.useState((model == null ? void 0 : model.trims) ?? []);
  const [selectedColor, setSelectedColor] = reactExports.useState(null);
  const [selectedTrim, setSelectedTrim] = reactExports.useState(null);
  const [activeImageIdx, setActiveImageIdx] = reactExports.useState(0);
  reactExports.useEffect(() => {
    if (!model) return;
    getModelColors(model.id).then(setColors);
    getModelTrims(model.id).then(setTrims);
  }, [model]);
  const activeColor = selectedColor ?? colors[0] ?? null;
  const activeTrim = selectedTrim ?? trims[0] ?? null;
  const heroImageSrc = reactExports.useMemo(() => {
    if ((activeColor == null ? void 0 : activeColor.imageUrl) && activeColor.imageUrl !== (model == null ? void 0 : model.imageUrls[0])) {
      return activeColor.imageUrl;
    }
    return (model == null ? void 0 : model.imageUrls[activeImageIdx]) ?? (model == null ? void 0 : model.imageUrls[0]) ?? "";
  }, [activeColor, activeImageIdx, model]);
  const totalPrice = reactExports.useMemo(
    () => model ? model.basePrice + ((activeTrim == null ? void 0 : activeTrim.priceModifier) ?? 0) : 0,
    [model, activeTrim]
  );
  if (!model) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center min-h-[60vh] gap-4 px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg", children: "Model not found." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, variant: "outline", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 14, className: "mr-2" }),
        "Back to Models"
      ] }) })
    ] });
  }
  function handleBookNow() {
    navigate({
      to: "/booking",
      search: {
        modelId: String(model.id),
        colorId: String((activeColor == null ? void 0 : activeColor.id) ?? ""),
        trimId: String((activeTrim == null ? void 0 : activeTrim.id) ?? "")
      }
    });
  }
  const specRows = [
    { label: "Engine", value: model.specs.engine },
    { label: "Horsepower", value: `${model.specs.horsepower} HP` },
    { label: "Torque", value: `${model.specs.torque} Nm` },
    { label: "0–100 km/h", value: `${model.specs.acceleration}s` },
    { label: "Top Speed", value: `${model.specs.topSpeed} km/h` },
    { label: "Drivetrain", value: model.specs.drivetrain },
    { label: "Transmission", value: model.specs.transmission },
    {
      label: model.isElectric ? "Range" : "Fuel Type",
      value: model.isElectric ? `${model.specs.range} km` : model.specs.fuelType
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-b border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-screen-2xl mx-auto px-6 py-3 flex items-center gap-2 text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/",
          className: "text-muted-foreground hover:text-foreground transition-colors",
          "data-ocid": "breadcrumb-home",
          children: "Home"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 12, className: "text-muted-foreground/50" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/",
          className: "text-muted-foreground hover:text-foreground transition-colors",
          "data-ocid": "breadcrumb-models",
          children: "Models"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 12, className: "text-muted-foreground/50" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground font-medium", children: [
        "BMW ",
        model.name
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-screen-2xl mx-auto px-4 sm:px-6 py-8 lg:py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-[1fr_400px] xl:grid-cols-[1fr_440px] gap-8 lg:gap-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.45 },
            className: "relative rounded overflow-hidden aspect-[16/9] mb-3 bg-card border border-border",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.img,
                {
                  src: heroImageSrc,
                  alt: `BMW ${model.name} — ${(activeColor == null ? void 0 : activeColor.name) ?? ""}`,
                  className: "w-full h-full object-cover",
                  initial: { opacity: 0, scale: 1.03 },
                  animate: { opacity: 1, scale: 1 },
                  exit: { opacity: 0, scale: 0.97 },
                  transition: { duration: 0.35 }
                },
                heroImageSrc
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent pointer-events-none" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-4 left-4 flex gap-2", children: [
                model.isMPerformance && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-primary text-primary-foreground uppercase tracking-widest text-[10px] font-black px-2.5 py-1", children: "M Performance" }),
                model.isElectric && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-accent text-accent-foreground uppercase tracking-widest text-[10px] font-black px-2.5 py-1", children: "Electric" })
              ] }),
              activeColor && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-4 right-4 flex items-center gap-2 bg-background/80 backdrop-blur-sm rounded px-3 py-1.5 border border-border/50", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "w-3 h-3 rounded-full flex-shrink-0",
                    style: { backgroundColor: activeColor.hexCode }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-foreground font-medium", children: activeColor.name })
              ] })
            ]
          }
        ),
        model.imageUrls.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 mb-8 overflow-x-auto pb-1", children: model.imageUrls.map((url, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => {
              setActiveImageIdx(idx);
              setSelectedColor(null);
            },
            className: `flex-shrink-0 w-20 h-14 rounded overflow-hidden border-2 transition-smooth ${activeImageIdx === idx && !selectedColor ? "border-primary opacity-100" : "border-border opacity-60 hover:opacity-90 hover:border-primary/50"}`,
            "data-ocid": `thumb-${idx}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: url,
                alt: `BMW ${model.name} view ${idx + 1}`,
                className: "w-full h-full object-cover"
              }
            )
          },
          url
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.15, duration: 0.4 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2 flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-black", children: "1" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-trim text-muted-foreground text-xs", children: "Model Overview" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 mb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: "text-xs uppercase tracking-wider",
                    children: model.series
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: "text-xs uppercase tracking-wider",
                    children: model.category
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-black text-3xl sm:text-4xl text-foreground mb-3 leading-tight", children: [
                "BMW ",
                model.name
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed mb-6", children: model.description }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SpecTile,
                  {
                    icon: Gauge,
                    label: "Power",
                    value: `${model.specs.horsepower} HP`
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SpecTile,
                  {
                    icon: Clock,
                    label: "0–100 km/h",
                    value: `${model.specs.acceleration}s`
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SpecTile,
                  {
                    icon: Zap,
                    label: model.isElectric ? "Range" : "Torque",
                    value: model.isElectric ? `${model.specs.range} km` : `${model.specs.torque} Nm`
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SpecTile,
                  {
                    icon: Fuel,
                    label: "Top Speed",
                    value: `${model.specs.topSpeed} km/h`
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded overflow-hidden", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-3 border-b border-border bg-muted/30 flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Settings2, { size: 13, className: "text-primary" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-trim text-muted-foreground text-[10px]", children: "Technical Specifications" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: specRows.map(({ label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center justify-between px-5 py-2.5 text-sm",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: label }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: value })
                    ]
                  },
                  label
                )) })
              ] })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sticky top-20", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: 20 },
            animate: { opacity: 1, x: 0 },
            transition: { delay: 0.2, duration: 0.45 },
            className: "bg-card border border-border rounded overflow-hidden",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-5 border-b border-border bg-muted/20", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-trim text-muted-foreground text-[10px] mb-1", children: "Configure Your" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-black text-xl text-foreground leading-tight", children: [
                  "BMW ",
                  model.name
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [
                  model.series,
                  " · ",
                  model.category
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-5 space-y-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "color-selector", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[10px] font-black", children: "2" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-trim text-muted-foreground text-[10px]", children: "Choose Exterior Color" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-3 items-start", children: colors.map((color) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    ColorSwatch,
                    {
                      color,
                      selected: (activeColor == null ? void 0 : activeColor.id) === color.id,
                      onSelect: () => {
                        setSelectedColor(color);
                        setActiveImageIdx(0);
                      }
                    },
                    color.id
                  )) }),
                  activeColor && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-3 text-sm text-foreground font-medium", children: [
                    "Selected:",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: activeColor.name })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "trim-selector", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[10px] font-black", children: "3" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-trim text-muted-foreground text-[10px]", children: "Choose Variant" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: trims.map((trim) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    TrimCard,
                    {
                      trim,
                      selected: (activeTrim == null ? void 0 : activeTrim.id) === trim.id,
                      onSelect: () => setSelectedTrim(trim),
                      basePrice: model.basePrice
                    },
                    trim.id
                  )) })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-5 border-t border-border bg-muted/10", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 mb-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-sm", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Base Price" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground", children: [
                      "$",
                      model.basePrice.toLocaleString()
                    ] })
                  ] }),
                  activeTrim && activeTrim.priceModifier > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-sm", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: activeTrim.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary", children: [
                      "+$",
                      activeTrim.priceModifier.toLocaleString()
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-2" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-trim text-muted-foreground text-[10px]", children: "Total Price" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-black text-2xl text-primary", children: [
                      "$",
                      totalPrice.toLocaleString()
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    onClick: handleBookNow,
                    size: "lg",
                    className: "w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold uppercase tracking-widest text-sm h-12",
                    "data-ocid": "btn-book-model",
                    children: "Book This Configuration"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground text-center mt-3 leading-snug", children: "No deposit required · Free cancellation up to 48 hrs" })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 px-5 py-4 bg-muted/20 border border-border rounded flex flex-wrap gap-3 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "w-2.5 h-2.5 rounded-full",
                style: { backgroundColor: (activeColor == null ? void 0 : activeColor.hexCode) ?? "#888" }
              }
            ),
            (activeColor == null ? void 0 : activeColor.name) ?? "—"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "·" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: (activeTrim == null ? void 0 : activeTrim.name) ?? "—" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "·" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary font-semibold", children: [
            "$",
            totalPrice.toLocaleString()
          ] })
        ] })
      ] }) })
    ] }) })
  ] });
}
export {
  ModelDetailPage
};
