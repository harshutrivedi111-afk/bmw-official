import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { BMW_MODELS } from "@/data/bmw-models";
import { useAuth } from "@/hooks/use-auth";
import { createBooking } from "@/services/backend";
import type { BookingRequest } from "@/types";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import {
  ArrowLeft,
  Calendar,
  Car,
  Lock,
  Mail,
  MapPin,
  Phone,
  User,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

interface BookingFormData {
  customerName: string;
  email: string;
  phone: string;
  address: string;
  preferredDate: string;
}

interface FormErrors {
  customerName?: string;
  email?: string;
  phone?: string;
  address?: string;
  preferredDate?: string;
}

function validateForm(form: BookingFormData): FormErrors {
  const errors: FormErrors = {};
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

export function BookingPage() {
  const navigate = useNavigate();
  const search = useSearch({ strict: false }) as Record<string, unknown>;
  const { isAuthenticated, login, principalId } = useAuth();

  const modelId = search.modelId ? Number(search.modelId) : BMW_MODELS[0].id;
  const colorId = search.colorId ? Number(search.colorId) : null;
  const trimId = search.trimId ? Number(search.trimId) : null;

  const model = BMW_MODELS.find((m) => m.id === modelId) ?? BMW_MODELS[0];
  const activeColor = colorId
    ? (model.colors.find((c) => c.id === colorId) ?? model.colors[0])
    : model.colors[0];
  const activeTrim = trimId
    ? (model.trims.find((t) => t.id === trimId) ?? model.trims[0])
    : model.trims[0];

  const totalPrice = model.basePrice + (activeTrim?.priceModifier ?? 0);
  const today = new Date().toISOString().split("T")[0];

  const [form, setForm] = useState<BookingFormData>({
    customerName: "",
    email: "",
    phone: "",
    address: "",
    preferredDate: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitting, setSubmitting] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const next = { ...form, [name]: value };
      const newErrors = validateForm(next);
      setErrors((prev) => ({
        ...prev,
        [name]: newErrors[name as keyof FormErrors],
      }));
    }
  }

  function handleBlur(
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const newErrors = validateForm(form);
    setErrors((prev) => ({
      ...prev,
      [name]: newErrors[name as keyof FormErrors],
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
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
      preferredDate: true,
    });
    const validationErrors = validateForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      const request: BookingRequest = {
        modelId: model.id,
        colorId: activeColor.id,
        trimId: activeTrim?.id ?? model.trims[0].id,
        customerName: form.customerName,
        email: form.email,
        phone: form.phone,
        address: form.address,
        preferredDate: form.preferredDate,
      };
      const bookingId = await createBooking(
        request,
        principalId ?? "anonymous",
      );
      navigate({
        to: "/booking/confirmation",
        search: {
          bookingId: String(bookingId),
          modelName: `BMW ${model.name}`,
          colorName: activeColor.name,
          colorHex: activeColor.hexCode,
          trimName: activeTrim?.name ?? "",
          totalPrice: String(totalPrice),
          customerName: form.customerName,
          email: form.email,
          preferredDate: form.preferredDate,
        } as Record<string, string>,
      });
    } catch {
      toast.error("Booking failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-background min-h-screen">
      {/* Breadcrumb */}
      <div className="border-b border-border bg-card">
        <div className="max-w-screen-xl mx-auto px-6 py-3 flex items-center gap-3">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="gap-2 text-muted-foreground hover:text-foreground"
          >
            <Link to="/">
              <ArrowLeft size={14} />
              Models
            </Link>
          </Button>
          <span className="text-muted-foreground/40">/</span>
          <span className="text-sm text-foreground font-medium">
            Reserve Your BMW
          </span>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-4xl mx-auto"
        >
          <p className="text-trim text-primary mb-2">Configure & Reserve</p>
          <h1 className="font-display font-black text-4xl lg:text-5xl text-foreground mb-10 uppercase tracking-tight">
            Book Your BMW
          </h1>

          {/* Config Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="bg-card border border-border rounded-lg p-5 mb-10 flex flex-col sm:flex-row gap-5 items-start"
            data-ocid="config-summary"
          >
            <img
              src={model.imageUrls[0]}
              alt={`BMW ${model.name}`}
              className="w-full sm:w-48 h-28 object-cover rounded flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="text-trim text-muted-foreground mb-1">
                Your Configuration
              </p>
              <h2 className="font-display font-bold text-xl text-foreground mb-3">
                BMW {model.name}
              </h2>
              <div className="flex flex-wrap gap-4 text-sm">
                {activeColor && (
                  <div className="flex items-center gap-2">
                    <div
                      className="w-5 h-5 rounded-full border-2 border-border shadow-sm flex-shrink-0"
                      style={{ backgroundColor: activeColor.hexCode }}
                    />
                    <span className="text-muted-foreground">
                      {activeColor.name}
                    </span>
                  </div>
                )}
                {activeTrim && (
                  <div className="flex items-center gap-2">
                    <Car
                      size={14}
                      className="text-muted-foreground flex-shrink-0"
                    />
                    <span className="text-muted-foreground">
                      {activeTrim.name} Variant
                    </span>
                  </div>
                )}
              </div>
            </div>
            <div className="sm:text-right flex-shrink-0">
              <p className="text-trim text-muted-foreground mb-1">
                Total Price
              </p>
              <p className="font-display font-black text-2xl text-foreground">
                ${totalPrice.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Starting from
              </p>
            </div>
          </motion.div>

          {/* Not logged in gate */}
          {!isAuthenticated ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.4 }}
              className="bg-card border border-primary/30 rounded-lg p-10 text-center"
              data-ocid="login-gate"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
                <Lock size={28} className="text-primary" />
              </div>
              <h3 className="font-display font-bold text-xl text-foreground mb-2">
                Sign In to Continue
              </h3>
              <p className="text-muted-foreground text-sm max-w-sm mx-auto mb-7">
                Internet Identity authentication is required to securely
                complete your BMW reservation and track bookings.
              </p>
              <Button
                onClick={login}
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium uppercase tracking-wider px-10"
                data-ocid="btn-login-to-book"
              >
                Sign In to Book
              </Button>
            </motion.div>
          ) : (
            /* Booking Form */
            <motion.form
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              onSubmit={handleSubmit}
              noValidate
              className="space-y-8"
              data-ocid="booking-form"
            >
              <div className="bg-card border border-border rounded-lg p-6 space-y-5">
                <p className="text-trim text-muted-foreground border-b border-border pb-3">
                  Customer Details
                </p>

                {/* Full Name */}
                <div>
                  <Label
                    htmlFor="customerName"
                    className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wider mb-2"
                  >
                    <User size={12} /> Full Name{" "}
                    <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="customerName"
                    name="customerName"
                    value={form.customerName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="e.g. James Anderson"
                    aria-invalid={!!errors.customerName}
                    aria-describedby={
                      errors.customerName ? "error-name" : undefined
                    }
                    className={`bg-card border-input ${errors.customerName ? "border-destructive focus-visible:ring-destructive" : ""}`}
                    data-ocid="input-name"
                  />
                  {errors.customerName && (
                    <p
                      id="error-name"
                      className="text-destructive text-xs mt-1.5 flex items-center gap-1"
                    >
                      {errors.customerName}
                    </p>
                  )}
                </div>

                {/* Email + Phone row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <Label
                      htmlFor="email"
                      className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wider mb-2"
                    >
                      <Mail size={12} /> Email{" "}
                      <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="james@example.com"
                      aria-invalid={!!errors.email}
                      aria-describedby={
                        errors.email ? "error-email" : undefined
                      }
                      className={`bg-card border-input ${errors.email ? "border-destructive focus-visible:ring-destructive" : ""}`}
                      data-ocid="input-email"
                    />
                    {errors.email && (
                      <p
                        id="error-email"
                        className="text-destructive text-xs mt-1.5"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label
                      htmlFor="phone"
                      className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wider mb-2"
                    >
                      <Phone size={12} /> Phone{" "}
                      <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="+1 (555) 000-0000"
                      aria-invalid={!!errors.phone}
                      aria-describedby={
                        errors.phone ? "error-phone" : undefined
                      }
                      className={`bg-card border-input ${errors.phone ? "border-destructive focus-visible:ring-destructive" : ""}`}
                      data-ocid="input-phone"
                    />
                    {errors.phone && (
                      <p
                        id="error-phone"
                        className="text-destructive text-xs mt-1.5"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Delivery Address */}
                <div>
                  <Label
                    htmlFor="address"
                    className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wider mb-2"
                  >
                    <MapPin size={12} /> Delivery Address{" "}
                    <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="address"
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Street address, city, state, ZIP code"
                    rows={3}
                    aria-invalid={!!errors.address}
                    aria-describedby={
                      errors.address ? "error-address" : undefined
                    }
                    className={`bg-card border-input resize-none ${errors.address ? "border-destructive focus-visible:ring-destructive" : ""}`}
                    data-ocid="input-address"
                  />
                  {errors.address && (
                    <p
                      id="error-address"
                      className="text-destructive text-xs mt-1.5"
                    >
                      {errors.address}
                    </p>
                  )}
                </div>

                {/* Preferred Delivery Date */}
                <div className="max-w-xs">
                  <Label
                    htmlFor="preferredDate"
                    className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wider mb-2"
                  >
                    <Calendar size={12} /> Preferred Delivery Date{" "}
                    <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="preferredDate"
                    name="preferredDate"
                    type="date"
                    value={form.preferredDate}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    min={today}
                    aria-invalid={!!errors.preferredDate}
                    aria-describedby={
                      errors.preferredDate ? "error-date" : undefined
                    }
                    className={`bg-card border-input ${errors.preferredDate ? "border-destructive focus-visible:ring-destructive" : ""}`}
                    data-ocid="input-date"
                  />
                  {errors.preferredDate && (
                    <p
                      id="error-date"
                      className="text-destructive text-xs mt-1.5"
                    >
                      {errors.preferredDate}
                    </p>
                  )}
                </div>
              </div>

              {/* Submit */}
              <div className="flex flex-col sm:flex-row gap-4 items-center">
                <Button
                  type="submit"
                  size="lg"
                  disabled={submitting}
                  className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground font-medium uppercase tracking-wider px-12 transition-smooth"
                  data-ocid="btn-submit-booking"
                >
                  {submitting ? "Submitting…" : "Confirm Booking"}
                </Button>
                <p className="text-xs text-muted-foreground">
                  No deposit required. Our team will contact you within 24
                  hours.
                </p>
              </div>
            </motion.form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
