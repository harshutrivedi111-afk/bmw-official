import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Link, useSearch } from "@tanstack/react-router";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Mail,
  Tag,
  User,
} from "lucide-react";
import { motion } from "motion/react";

interface ConfirmationRow {
  key: string;
  label: string;
  value: React.ReactNode;
  icon: React.ReactNode;
}

export function BookingConfirmationPage() {
  const search = useSearch({ strict: false }) as Record<string, unknown>;

  const bookingId = search.bookingId ? String(search.bookingId) : "—";
  const modelName = search.modelName ? String(search.modelName) : "Your BMW";
  const colorName = search.colorName ? String(search.colorName) : "";
  const colorHex = search.colorHex ? String(search.colorHex) : "#cccccc";
  const trimName = search.trimName ? String(search.trimName) : "";
  const totalPrice = search.totalPrice ? Number(search.totalPrice) : null;
  const customerName = search.customerName
    ? String(search.customerName)
    : "Customer";
  const email = search.email ? String(search.email) : "";
  const preferredDate = search.preferredDate
    ? String(search.preferredDate)
    : "";

  const formattedDate = preferredDate
    ? new Date(`${preferredDate}T00:00:00`).toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "—";

  const referenceId = `BMW-${String(bookingId).padStart(6, "0")}`;

  const summaryRows: ConfirmationRow[] = [
    {
      key: "model",
      label: "Model",
      value: <span className="font-medium text-foreground">{modelName}</span>,
      icon: <Tag size={14} className="text-primary" />,
    },
    ...(colorName
      ? [
          {
            key: "color",
            label: "Color",
            value: (
              <span className="flex items-center gap-2 justify-end">
                <span
                  className="w-4 h-4 rounded-full border border-border inline-block"
                  style={{ backgroundColor: colorHex }}
                />
                <span className="text-foreground font-medium">{colorName}</span>
              </span>
            ),
            icon: (
              <span
                className="w-3.5 h-3.5 rounded-full border border-border inline-block"
                style={{ backgroundColor: colorHex }}
              />
            ),
          },
        ]
      : []),
    ...(trimName
      ? [
          {
            key: "trim",
            label: "Variant",
            value: (
              <span className="font-medium text-foreground">{trimName}</span>
            ),
            icon: <Tag size={14} className="text-muted-foreground" />,
          },
        ]
      : []),
    ...(totalPrice !== null
      ? [
          {
            key: "price",
            label: "Total Price",
            value: (
              <span className="font-display font-black text-lg text-foreground">
                ${totalPrice.toLocaleString()}
              </span>
            ),
            icon: <Tag size={14} className="text-muted-foreground" />,
          },
        ]
      : []),
    {
      key: "customer",
      label: "Customer",
      value: (
        <span className="font-medium text-foreground">{customerName}</span>
      ),
      icon: <User size={14} className="text-muted-foreground" />,
    },
    ...(email
      ? [
          {
            key: "email",
            label: "Email",
            value: (
              <span className="font-medium text-foreground text-sm">
                {email}
              </span>
            ),
            icon: <Mail size={14} className="text-muted-foreground" />,
          },
        ]
      : []),
    {
      key: "date",
      label: "Delivery Date",
      value: (
        <span className="font-medium text-foreground">{formattedDate}</span>
      ),
      icon: <Calendar size={14} className="text-muted-foreground" />,
    },
  ];

  return (
    <div className="bg-background min-h-[85vh] flex items-center justify-center px-6 py-16">
      <div className="max-w-lg w-full">
        {/* Success icon */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 20,
            duration: 0.6,
          }}
          className="flex justify-center mb-6"
        >
          <div className="w-24 h-24 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
            <CheckCircle2 size={48} className="text-primary" />
          </div>
        </motion.div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.45 }}
          className="text-center mb-8"
          data-ocid="booking-confirmation"
        >
          <p className="text-trim text-primary mb-3 tracking-[0.25em]">
            Reservation Complete
          </p>
          <h1 className="font-display font-black text-4xl text-foreground mb-3 uppercase tracking-tight">
            Booking Confirmed!
          </h1>
          <p className="text-muted-foreground leading-relaxed">
            Your{" "}
            <span className="text-foreground font-semibold">{modelName}</span>{" "}
            has been successfully reserved. Our BMW specialist will contact you
            within 24 hours to confirm your appointment.
          </p>
        </motion.div>

        {/* Summary card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.45 }}
          className="bg-card border border-border rounded-lg overflow-hidden mb-8"
        >
          {/* Ref number header */}
          <div className="bg-primary/8 border-b border-border px-5 py-4 flex items-center justify-between">
            <div>
              <p className="text-trim text-muted-foreground">
                Booking Reference
              </p>
              <p className="font-mono font-bold text-foreground text-lg mt-0.5">
                {referenceId}
              </p>
            </div>
            <span className="text-trim text-primary bg-primary/10 border border-primary/20 rounded px-3 py-1">
              Confirmed
            </span>
          </div>

          {/* Order summary rows */}
          <div className="px-5 py-4 space-y-3.5">
            {summaryRows.map((row, rowIndex) => (
              <div key={row.key}>
                <div className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-2 text-sm text-muted-foreground flex-shrink-0">
                    {row.icon}
                    {row.label}
                  </span>
                  <div className="text-sm text-right min-w-0 break-words">
                    {row.value}
                  </div>
                </div>
                {rowIndex < summaryRows.length - 1 && (
                  <Separator className="mt-3.5" />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.4 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Button
            asChild
            size="lg"
            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-medium uppercase tracking-wider transition-smooth"
            data-ocid="btn-view-bookings"
          >
            <Link to="/bookings">
              <Calendar size={16} className="mr-2" />
              View My Bookings
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="flex-1 font-medium uppercase tracking-wider border-border hover:bg-card transition-smooth"
            data-ocid="btn-back-to-models"
          >
            <Link to="/">
              Back to Models
              <ArrowRight size={16} className="ml-2" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
