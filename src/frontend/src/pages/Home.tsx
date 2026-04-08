import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BMW_MODELS } from "@/data/bmw-models";
import type { BmwModel } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Clock,
  Gauge,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";

// ─── Model Card ────────────────────────────────────────────────────────────────

function ModelCard({
  model,
  index,
}: {
  model: BmwModel;
  index: number;
}) {
  const displayColors = model.colors.slice(0, 4);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.07 }}
      className="group"
    >
      <Link
        to="/models/$id"
        params={{ id: String(model.id) }}
        data-ocid={`model-card-${model.id}`}
      >
        <div className="bg-card border border-border rounded overflow-hidden hover:border-primary/60 transition-smooth hover:shadow-elevated flex flex-col h-full">
          {/* Image */}
          <div className="relative overflow-hidden aspect-video">
            <img
              src={model.imageUrls[0]}
              alt={`BMW ${model.name}`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            <div className="absolute top-3 left-3 flex gap-2">
              {model.isMPerformance && (
                <Badge className="bg-primary text-primary-foreground text-[10px] font-bold tracking-wider uppercase px-2 py-0.5">
                  M Performance
                </Badge>
              )}
              {model.isElectric && (
                <Badge className="bg-accent text-accent-foreground text-[10px] font-bold tracking-wider uppercase px-2 py-0.5">
                  Electric
                </Badge>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="p-5 flex flex-col flex-1">
            <p className="text-trim text-muted-foreground mb-1">
              {model.category}
            </p>
            <h3 className="font-display font-bold text-xl text-foreground mb-1 group-hover:text-primary transition-colors duration-200 truncate">
              BMW {model.name}
            </h3>
            <p className="text-xs text-muted-foreground mb-3">{model.series}</p>

            {/* Key Specs Chips */}
            <div className="flex flex-wrap gap-1.5 mb-4">
              <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground bg-muted/50 border border-border px-2 py-0.5 rounded-sm font-medium">
                <Gauge size={10} className="text-primary" />
                {model.specs.horsepower} hp
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground bg-muted/50 border border-border px-2 py-0.5 rounded-sm font-medium">
                <Clock size={10} className="text-primary" />
                {model.specs.acceleration}s
              </span>
              {model.specs.range ? (
                <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground bg-muted/50 border border-border px-2 py-0.5 rounded-sm font-medium">
                  <Zap size={10} className="text-primary" />
                  {model.specs.range} km
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground bg-muted/50 border border-border px-2 py-0.5 rounded-sm font-medium">
                  {model.specs.drivetrain}
                </span>
              )}
            </div>

            {/* Color Swatches */}
            <div className="flex items-center gap-1.5 mb-4">
              {displayColors.map((color) => (
                <span
                  key={color.id}
                  title={color.name}
                  className="w-[22px] h-[22px] rounded-full border border-border/60 flex-shrink-0 ring-0 hover:ring-2 hover:ring-primary/60 transition-all duration-150 cursor-pointer"
                  style={{ backgroundColor: color.hexCode }}
                />
              ))}
              {model.colors.length > 4 && (
                <span className="text-[10px] text-muted-foreground font-medium pl-1">
                  +{model.colors.length - 4}
                </span>
              )}
            </div>

            <div className="mt-auto flex items-center justify-between">
              <div>
                <p className="text-[10px] text-trim text-muted-foreground">
                  Starting from
                </p>
                <p className="font-display font-bold text-foreground text-lg leading-tight">
                  ${model.basePrice.toLocaleString()}
                </p>
              </div>
              <span className="text-primary text-xs font-semibold uppercase tracking-wider flex items-center gap-1 group-hover:gap-2 transition-all duration-200">
                Configure &amp; Buy <ArrowRight size={13} />
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

// ─── Filter Bar ────────────────────────────────────────────────────────────────

type Category = "All" | "Sedan" | "SUV" | "M" | "Electric";
type SortOrder = "asc" | "desc";

const CATEGORY_FILTERS: Category[] = ["All", "Sedan", "SUV", "M", "Electric"];

function FilterBar({
  activeCategory,
  onCategoryChange,
  sortOrder,
  onSortChange,
  resultCount,
}: {
  activeCategory: Category;
  onCategoryChange: (c: Category) => void;
  sortOrder: SortOrder;
  onSortChange: () => void;
  resultCount: number;
}) {
  return (
    <div
      className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10"
      data-ocid="filter-bar"
    >
      <div className="flex flex-wrap gap-2">
        {CATEGORY_FILTERS.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => onCategoryChange(cat)}
            data-ocid={`filter-${cat.toLowerCase()}`}
            className={`text-trim px-4 py-1.5 rounded border transition-smooth cursor-pointer ${
              activeCategory === cat
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-transparent text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <span className="text-xs text-muted-foreground">
          {resultCount} model{resultCount !== 1 ? "s" : ""}
        </span>
        <button
          type="button"
          onClick={onSortChange}
          data-ocid="sort-price"
          className="flex items-center gap-1.5 text-xs text-muted-foreground border border-border px-3 py-1.5 rounded hover:border-primary/50 hover:text-foreground transition-smooth cursor-pointer"
        >
          Price
          {sortOrder === "asc" ? (
            <ChevronUp size={13} />
          ) : (
            <ChevronDown size={13} />
          )}
        </button>
      </div>
    </div>
  );
}

// ─── Featured Banner ───────────────────────────────────────────────────────────

function FeaturedBanner({ model }: { model: BmwModel }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55 }}
      className="relative rounded overflow-hidden mb-16 border border-border"
      data-ocid="featured-model-banner"
    >
      <div
        className="relative w-full overflow-hidden"
        style={{ aspectRatio: "16/5" }}
      >
        <img
          src="/assets/generated/bmw-m3-featured-panoramic.dim_1600x500.jpg"
          alt={`BMW ${model.name} featured`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/65 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
      </div>
      <div className="absolute inset-0 flex items-center px-8 md:px-14">
        <div className="max-w-lg">
          <p className="text-trim text-primary mb-3">Featured Model</p>
          <h2 className="font-display font-black text-3xl md:text-5xl text-foreground uppercase tracking-tight leading-none mb-3">
            BMW {model.name}
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-sm line-clamp-2">
            {model.description}
          </p>
          <div className="flex flex-wrap gap-4 mb-6">
            {[
              {
                Icon: Gauge,
                val: `${model.specs.horsepower} HP`,
                lbl: "Power",
              },
              {
                Icon: Clock,
                val: `${model.specs.acceleration}s`,
                lbl: "0–100",
              },
              {
                Icon: Zap,
                val: model.specs.range
                  ? `${model.specs.range} km`
                  : `${model.specs.topSpeed} km/h`,
                lbl: model.specs.range ? "Range" : "Top Speed",
              },
            ].map(({ Icon, val, lbl }) => (
              <div key={lbl} className="flex items-center gap-2">
                <Icon size={14} className="text-primary" />
                <div>
                  <p className="font-display font-bold text-sm text-foreground leading-tight">
                    {val}
                  </p>
                  <p className="text-[10px] text-muted-foreground">{lbl}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-3">
            <Button
              asChild
              size="sm"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium uppercase tracking-wider"
              data-ocid="featured-configure-cta"
            >
              <Link to="/models/$id" params={{ id: String(model.id) }}>
                Configure &amp; Buy
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="sm"
              className="font-medium uppercase tracking-wider"
              data-ocid="featured-book-cta"
            >
              <Link to="/booking">Book Test Drive</Link>
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Home Page ─────────────────────────────────────────────────────────────────

const FEATURED_M3 = BMW_MODELS.find((m) => m.id === 5) ?? BMW_MODELS[4];

export function HomePage() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");

  const filteredModels = useMemo(() => {
    let result = [...BMW_MODELS];
    if (activeCategory === "Sedan") {
      result = result.filter(
        (m) => m.category.toLowerCase().includes("sedan") && !m.isMPerformance,
      );
    } else if (activeCategory === "SUV") {
      result = result.filter(
        (m) =>
          m.category.toLowerCase().includes("activity") ||
          m.category.toLowerCase().includes("suv"),
      );
    } else if (activeCategory === "M") {
      result = result.filter((m) => m.isMPerformance);
    } else if (activeCategory === "Electric") {
      result = result.filter((m) => m.isElectric);
    }
    result.sort((a, b) =>
      sortOrder === "asc"
        ? a.basePrice - b.basePrice
        : b.basePrice - a.basePrice,
    );
    return result;
  }, [activeCategory, sortOrder]);

  const scrollToCatalog = () => {
    document
      .getElementById("model-catalog")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bg-background">
      {/* ── Hero ── */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('/assets/generated/bmw-hero.dim_1920x900.jpg')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/75 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />

        <div className="relative z-10 max-w-screen-2xl mx-auto px-6 py-24 w-full">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            {/* BMW Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-8"
            >
              <img
                src="/assets/generated/bmw-logo-emblem-transparent.dim_200x200.png"
                alt="BMW"
                className="w-20 h-20 object-contain drop-shadow-lg"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="text-trim text-primary mb-4 tracking-[0.35em]"
            >
              Sheer Driving Pleasure
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="font-display font-black text-6xl md:text-8xl text-foreground leading-none mb-4 uppercase tracking-tight"
            >
              THE ULTIMATE
              <br />
              <span className="text-primary">DRIVING</span>
              <br />
              MACHINE
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="text-muted-foreground text-lg leading-relaxed mb-10 max-w-md"
            >
              Discover the complete BMW lineup. Configure your perfect car,
              choose from exclusive colour variants, and book your dream BMW
              today.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.55 }}
              className="flex flex-wrap gap-4"
            >
              <Button
                size="lg"
                onClick={scrollToCatalog}
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium uppercase tracking-wider px-10"
                data-ocid="hero-cta-explore"
              >
                Explore Models
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="font-medium uppercase tracking-wider px-8"
                data-ocid="hero-cta-book"
              >
                <Link to="/booking">Book a Test Drive</Link>
              </Button>
            </motion.div>

            {/* Stats Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.7 }}
              className="flex gap-8 mt-12 pt-8 border-t border-border/40"
            >
              {[
                { value: "8", label: "Models" },
                { value: "50+", label: "Colour Variants" },
                { value: "617", label: "Max HP" },
                { value: "630km", label: "Max EV Range" },
              ].map(({ value, label }) => (
                <div key={label}>
                  <p className="font-display font-black text-2xl text-primary leading-tight">
                    {value}
                  </p>
                  <p className="text-xs text-muted-foreground">{label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Featured Model ── */}
      <section className="py-16 bg-muted/20" data-ocid="section-featured">
        <div className="max-w-screen-2xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="mb-8"
          >
            <p className="text-trim text-primary mb-2">Spotlight</p>
            <h2 className="font-display font-bold text-3xl text-foreground">
              Born on the Track
            </h2>
          </motion.div>
          <FeaturedBanner model={FEATURED_M3} />
        </div>
      </section>

      {/* ── Model Catalog ── */}
      <section
        id="model-catalog"
        className="py-20 bg-background"
        data-ocid="section-catalog"
      >
        <div className="max-w-screen-2xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="mb-10"
          >
            <p className="text-trim text-primary mb-2">Full Lineup</p>
            <h2 className="font-display font-bold text-4xl text-foreground">
              The Complete BMW Range
            </h2>
            <p className="text-muted-foreground mt-2 max-w-xl">
              Choose your BMW. Configure colours and variants. Book yours today.
            </p>
          </motion.div>

          <FilterBar
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            sortOrder={sortOrder}
            onSortChange={() =>
              setSortOrder((s) => (s === "asc" ? "desc" : "asc"))
            }
            resultCount={filteredModels.length}
          />

          {filteredModels.length === 0 ? (
            <div
              className="text-center py-24 text-muted-foreground"
              data-ocid="catalog-empty"
            >
              <p className="text-4xl mb-4">—</p>
              <p className="font-medium">No models match this filter.</p>
              <Button
                variant="outline"
                className="mt-6"
                onClick={() => setActiveCategory("All")}
              >
                Show All Models
              </Button>
            </div>
          ) : (
            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              data-ocid="model-grid"
            >
              {filteredModels.map((model, i) => (
                <ModelCard key={model.id} model={model} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section
        className="py-24 bg-primary/10 border-y border-primary/20"
        data-ocid="section-cta"
      >
        <div className="max-w-screen-2xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <img
              src="/assets/generated/bmw-logo-emblem-transparent.dim_200x200.png"
              alt="BMW"
              className="w-14 h-14 object-contain mx-auto mb-6 opacity-80"
            />
            <p className="text-trim text-primary mb-4 tracking-[0.25em]">
              Reserve Your BMW Today
            </p>
            <h2 className="font-display font-black text-5xl text-foreground mb-4 uppercase tracking-tight">
              Your Dream Car Awaits
            </h2>
            <p className="text-muted-foreground text-lg mb-10 max-w-md mx-auto leading-relaxed">
              Configure your perfect BMW, select from exclusive colour variants,
              and let our experts guide you home.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium uppercase tracking-wider px-10"
                data-ocid="cta-book-now"
              >
                <Link to="/booking">Book a Test Drive</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={scrollToCatalog}
                className="font-medium uppercase tracking-wider px-8"
                data-ocid="cta-explore-models"
              >
                Explore Models
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
