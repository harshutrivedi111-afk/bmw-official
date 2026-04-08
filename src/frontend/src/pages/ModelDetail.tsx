import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { BMW_MODELS } from "@/data/bmw-models";
import { getModelColors, getModelTrims } from "@/services/backend";
import type { ColorVariant, TrimVariant } from "@/types";
import { Link, useNavigate, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  CheckCircle,
  ChevronRight,
  Clock,
  Fuel,
  Gauge,
  Settings2,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";

// ─── Sub-components ─────────────────────────────────────────────────────────

function ColorSwatch({
  color,
  selected,
  onSelect,
}: {
  color: ColorVariant;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className="relative flex flex-col items-center gap-1.5 group"
      aria-label={`Select color ${color.name}`}
      data-ocid={`color-swatch-${color.id}`}
    >
      <span
        className={`w-9 h-9 rounded-full block transition-smooth ${
          selected
            ? "ring-2 ring-primary ring-offset-2 ring-offset-background scale-110 shadow-elevated"
            : "ring-1 ring-border group-hover:ring-primary/60 group-hover:scale-105"
        }`}
        style={{ backgroundColor: color.hexCode }}
        title={color.name}
      />
      {selected && (
        <span className="text-[10px] text-primary font-semibold whitespace-nowrap max-w-[56px] text-center leading-tight">
          {color.name}
        </span>
      )}
    </button>
  );
}

function TrimCard({
  trim,
  selected,
  onSelect,
  basePrice,
}: {
  trim: TrimVariant;
  selected: boolean;
  onSelect: () => void;
  basePrice: number;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`w-full text-left p-4 rounded border transition-smooth ${
        selected
          ? "border-primary bg-primary/10 shadow-elevated"
          : "border-border bg-card hover:border-primary/50 hover:bg-card/80"
      }`}
      data-ocid={`trim-card-${trim.id}`}
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="font-display font-bold text-foreground text-sm truncate">
              {trim.name}
            </p>
            {selected && (
              <CheckCircle size={14} className="text-primary flex-shrink-0" />
            )}
          </div>
          <p className="text-xs text-muted-foreground mt-0.5 leading-snug">
            {trim.description}
          </p>
        </div>
        <div className="text-right flex-shrink-0">
          <p className="font-display font-black text-foreground text-sm">
            ${(basePrice + trim.priceModifier).toLocaleString()}
          </p>
          {trim.priceModifier > 0 && (
            <p className="text-xs text-primary font-medium">
              +${trim.priceModifier.toLocaleString()}
            </p>
          )}
          {trim.priceModifier === 0 && (
            <p className="text-xs text-muted-foreground">Base</p>
          )}
        </div>
      </div>
      <ul className="mt-3 grid grid-cols-1 gap-1">
        {trim.features.slice(0, 4).map((f) => (
          <li
            key={f}
            className="flex items-center gap-2 text-xs text-muted-foreground"
          >
            <span
              className={`w-1 h-1 rounded-full flex-shrink-0 ${
                selected ? "bg-primary" : "bg-muted-foreground/50"
              }`}
            />
            {f}
          </li>
        ))}
        {trim.features.length > 4 && (
          <li className="text-xs text-primary mt-0.5">
            +{trim.features.length - 4} more features
          </li>
        )}
      </ul>
    </button>
  );
}

// ─── Spec tile ───────────────────────────────────────────────────────────────

function SpecTile({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="bg-card border border-border rounded p-4 flex flex-col gap-1.5">
      <Icon size={15} className="text-primary" />
      <p className="text-trim text-muted-foreground text-[10px] tracking-widest uppercase">
        {label}
      </p>
      <p className="font-display font-bold text-foreground text-sm leading-snug">
        {value}
      </p>
    </div>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────

export function ModelDetailPage() {
  const { id } = useParams({ from: "/models/$id" });
  const navigate = useNavigate();
  const model = useMemo(
    () => BMW_MODELS.find((m) => m.id === Number(id)),
    [id],
  );

  const [colors, setColors] = useState<ColorVariant[]>(model?.colors ?? []);
  const [trims, setTrims] = useState<TrimVariant[]>(model?.trims ?? []);
  const [selectedColor, setSelectedColor] = useState<ColorVariant | null>(null);
  const [selectedTrim, setSelectedTrim] = useState<TrimVariant | null>(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    if (!model) return;
    getModelColors(model.id).then(setColors);
    getModelTrims(model.id).then(setTrims);
  }, [model]);

  const activeColor = selectedColor ?? colors[0] ?? null;
  const activeTrim = selectedTrim ?? trims[0] ?? null;

  // If selected color has a distinct image, show it; otherwise show gallery index
  const heroImageSrc = useMemo(() => {
    if (activeColor?.imageUrl && activeColor.imageUrl !== model?.imageUrls[0]) {
      return activeColor.imageUrl;
    }
    return model?.imageUrls[activeImageIdx] ?? model?.imageUrls[0] ?? "";
  }, [activeColor, activeImageIdx, model]);

  const totalPrice = useMemo(
    () => (model ? model.basePrice + (activeTrim?.priceModifier ?? 0) : 0),
    [model, activeTrim],
  );

  if (!model) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 px-6">
        <p className="text-muted-foreground text-lg">Model not found.</p>
        <Button asChild variant="outline">
          <Link to="/">
            <ArrowLeft size={14} className="mr-2" />
            Back to Models
          </Link>
        </Button>
      </div>
    );
  }

  function handleBookNow() {
    navigate({
      to: "/booking",
      search: {
        modelId: String(model!.id),
        colorId: String(activeColor?.id ?? ""),
        trimId: String(activeTrim?.id ?? ""),
      },
    });
  }

  // Full spec rows for the detail table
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
      value: model.isElectric
        ? `${model.specs.range} km`
        : model.specs.fuelType,
    },
  ];

  return (
    <div className="bg-background min-h-screen">
      {/* ── Breadcrumb Bar ─────────────────────────────────────────── */}
      <div className="border-b border-border bg-card">
        <div className="max-w-screen-2xl mx-auto px-6 py-3 flex items-center gap-2 text-sm">
          <Link
            to="/"
            className="text-muted-foreground hover:text-foreground transition-colors"
            data-ocid="breadcrumb-home"
          >
            Home
          </Link>
          <ChevronRight size={12} className="text-muted-foreground/50" />
          <Link
            to="/"
            className="text-muted-foreground hover:text-foreground transition-colors"
            data-ocid="breadcrumb-models"
          >
            Models
          </Link>
          <ChevronRight size={12} className="text-muted-foreground/50" />
          <span className="text-foreground font-medium">BMW {model.name}</span>
        </div>
      </div>

      {/* ── Page Body ──────────────────────────────────────────────── */}
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] xl:grid-cols-[1fr_440px] gap-8 lg:gap-12">
          {/* ── LEFT: Image Preview Panel ─────────────────────────── */}
          <div>
            {/* Hero image */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="relative rounded overflow-hidden aspect-[16/9] mb-3 bg-card border border-border"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={heroImageSrc}
                  src={heroImageSrc}
                  alt={`BMW ${model.name} — ${activeColor?.name ?? ""}`}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.35 }}
                />
              </AnimatePresence>
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent pointer-events-none" />
              {/* Badges */}
              <div className="absolute bottom-4 left-4 flex gap-2">
                {model.isMPerformance && (
                  <Badge className="bg-primary text-primary-foreground uppercase tracking-widest text-[10px] font-black px-2.5 py-1">
                    M Performance
                  </Badge>
                )}
                {model.isElectric && (
                  <Badge className="bg-accent text-accent-foreground uppercase tracking-widest text-[10px] font-black px-2.5 py-1">
                    Electric
                  </Badge>
                )}
              </div>
              {/* Selected color name overlay */}
              {activeColor && (
                <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-background/80 backdrop-blur-sm rounded px-3 py-1.5 border border-border/50">
                  <span
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: activeColor.hexCode }}
                  />
                  <span className="text-xs text-foreground font-medium">
                    {activeColor.name}
                  </span>
                </div>
              )}
            </motion.div>

            {/* Thumbnail strip — show model images */}
            {model.imageUrls.length > 1 && (
              <div className="flex gap-2 mb-8 overflow-x-auto pb-1">
                {model.imageUrls.map((url, idx) => (
                  <button
                    key={url}
                    type="button"
                    onClick={() => {
                      setActiveImageIdx(idx);
                      setSelectedColor(null);
                    }}
                    className={`flex-shrink-0 w-20 h-14 rounded overflow-hidden border-2 transition-smooth ${
                      activeImageIdx === idx && !selectedColor
                        ? "border-primary opacity-100"
                        : "border-border opacity-60 hover:opacity-90 hover:border-primary/50"
                    }`}
                    data-ocid={`thumb-${idx}`}
                  >
                    <img
                      src={url}
                      alt={`BMW ${model.name} view ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* ── Step 1: Model Info ─────────────────────────────── */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.4 }}
            >
              <div className="mb-2 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-black">
                  1
                </span>
                <p className="text-trim text-muted-foreground text-xs">
                  Model Overview
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 mb-3">
                <Badge
                  variant="outline"
                  className="text-xs uppercase tracking-wider"
                >
                  {model.series}
                </Badge>
                <Badge
                  variant="outline"
                  className="text-xs uppercase tracking-wider"
                >
                  {model.category}
                </Badge>
              </div>

              <h1 className="font-display font-black text-3xl sm:text-4xl text-foreground mb-3 leading-tight">
                BMW {model.name}
              </h1>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {model.description}
              </p>

              {/* Quick spec tiles */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                <SpecTile
                  icon={Gauge}
                  label="Power"
                  value={`${model.specs.horsepower} HP`}
                />
                <SpecTile
                  icon={Clock}
                  label="0–100 km/h"
                  value={`${model.specs.acceleration}s`}
                />
                <SpecTile
                  icon={Zap}
                  label={model.isElectric ? "Range" : "Torque"}
                  value={
                    model.isElectric
                      ? `${model.specs.range} km`
                      : `${model.specs.torque} Nm`
                  }
                />
                <SpecTile
                  icon={Fuel}
                  label="Top Speed"
                  value={`${model.specs.topSpeed} km/h`}
                />
              </div>

              {/* Full spec table */}
              <div className="bg-card border border-border rounded overflow-hidden">
                <div className="px-5 py-3 border-b border-border bg-muted/30 flex items-center gap-2">
                  <Settings2 size={13} className="text-primary" />
                  <p className="text-trim text-muted-foreground text-[10px]">
                    Technical Specifications
                  </p>
                </div>
                <div className="divide-y divide-border">
                  {specRows.map(({ label, value }) => (
                    <div
                      key={label}
                      className="flex items-center justify-between px-5 py-2.5 text-sm"
                    >
                      <span className="text-muted-foreground">{label}</span>
                      <span className="text-foreground font-medium">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* ── RIGHT: Configurator Panel ─────────────────────────── */}
          <div>
            <div className="sticky top-20">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.45 }}
                className="bg-card border border-border rounded overflow-hidden"
              >
                {/* Panel Header */}
                <div className="px-6 py-5 border-b border-border bg-muted/20">
                  <p className="text-trim text-muted-foreground text-[10px] mb-1">
                    Configure Your
                  </p>
                  <h2 className="font-display font-black text-xl text-foreground leading-tight">
                    BMW {model.name}
                  </h2>
                  <p className="text-xs text-muted-foreground mt-1">
                    {model.series} · {model.category}
                  </p>
                </div>

                <div className="px-6 py-5 space-y-6">
                  {/* ── Step 2: Color Selection ─────────────────── */}
                  <div data-ocid="color-selector">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[10px] font-black">
                        2
                      </span>
                      <p className="text-trim text-muted-foreground text-[10px]">
                        Choose Exterior Color
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-3 items-start">
                      {colors.map((color) => (
                        <ColorSwatch
                          key={color.id}
                          color={color}
                          selected={activeColor?.id === color.id}
                          onSelect={() => {
                            setSelectedColor(color);
                            setActiveImageIdx(0);
                          }}
                        />
                      ))}
                    </div>
                    {activeColor && (
                      <p className="mt-3 text-sm text-foreground font-medium">
                        Selected:{" "}
                        <span className="text-primary">{activeColor.name}</span>
                      </p>
                    )}
                  </div>

                  <Separator />

                  {/* ── Step 3: Trim/Variant Selection ───────────── */}
                  <div data-ocid="trim-selector">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[10px] font-black">
                        3
                      </span>
                      <p className="text-trim text-muted-foreground text-[10px]">
                        Choose Variant
                      </p>
                    </div>
                    <div className="space-y-3">
                      {trims.map((trim) => (
                        <TrimCard
                          key={trim.id}
                          trim={trim}
                          selected={activeTrim?.id === trim.id}
                          onSelect={() => setSelectedTrim(trim)}
                          basePrice={model.basePrice}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* ── Price Summary + CTA ─────────────────────────── */}
                <div className="px-6 py-5 border-t border-border bg-muted/10">
                  {/* Price breakdown */}
                  <div className="space-y-1.5 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Base Price</span>
                      <span className="text-foreground">
                        ${model.basePrice.toLocaleString()}
                      </span>
                    </div>
                    {activeTrim && activeTrim.priceModifier > 0 && (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">
                          {activeTrim.name}
                        </span>
                        <span className="text-primary">
                          +${activeTrim.priceModifier.toLocaleString()}
                        </span>
                      </div>
                    )}
                    <Separator className="my-2" />
                    <div className="flex items-center justify-between">
                      <span className="text-trim text-muted-foreground text-[10px]">
                        Total Price
                      </span>
                      <span className="font-display font-black text-2xl text-primary">
                        ${totalPrice.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* CTA */}
                  <Button
                    onClick={handleBookNow}
                    size="lg"
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold uppercase tracking-widest text-sm h-12"
                    data-ocid="btn-book-model"
                  >
                    Book This Configuration
                  </Button>
                  <p className="text-[11px] text-muted-foreground text-center mt-3 leading-snug">
                    No deposit required · Free cancellation up to 48 hrs
                  </p>
                </div>
              </motion.div>

              {/* Summary card below sticky panel — visible on scroll */}
              <div className="mt-4 px-5 py-4 bg-muted/20 border border-border rounded flex flex-wrap gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: activeColor?.hexCode ?? "#888" }}
                  />
                  {activeColor?.name ?? "—"}
                </span>
                <span>·</span>
                <span>{activeTrim?.name ?? "—"}</span>
                <span>·</span>
                <span className="text-primary font-semibold">
                  ${totalPrice.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
