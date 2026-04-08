/**
 * Backend service layer.
 * Since the backend doesn't yet define catalog/booking methods,
 * we return data from local static data. When backend contracts are ready,
 * replace these implementations with real actor calls.
 */
import type { BmwModel, ColorVariant, TrimVariant, Booking, BookingRequest } from "@/types";
import { BMW_MODELS } from "@/data/bmw-models";

// Simulated booking storage (in-memory for demo; in production this uses actor calls)
const bookingStore: Booking[] = [];
let nextBookingId = 1;

export async function getModels(): Promise<BmwModel[]> {
  return Promise.resolve([...BMW_MODELS]);
}

export async function getModel(id: number): Promise<BmwModel | null> {
  const model = BMW_MODELS.find((m) => m.id === id);
  return Promise.resolve(model ?? null);
}

export async function getModelColors(modelId: number): Promise<ColorVariant[]> {
  const model = BMW_MODELS.find((m) => m.id === modelId);
  return Promise.resolve(model?.colors ?? []);
}

export async function getModelTrims(modelId: number): Promise<TrimVariant[]> {
  const model = BMW_MODELS.find((m) => m.id === modelId);
  return Promise.resolve(model?.trims ?? []);
}

export async function createBooking(
  request: BookingRequest,
  principalId: string
): Promise<number> {
  const booking: Booking = {
    id: nextBookingId++,
    customerId: principalId,
    modelId: request.modelId,
    colorId: request.colorId,
    trimId: request.trimId,
    customerName: request.customerName,
    email: request.email,
    phone: request.phone,
    address: request.address,
    preferredDate: request.preferredDate,
    status: "confirmed",
    createdAt: Date.now(),
  };
  bookingStore.push(booking);
  return Promise.resolve(booking.id);
}

export async function getMyBookings(principalId: string): Promise<Booking[]> {
  return Promise.resolve(
    bookingStore.filter((b) => b.customerId === principalId)
  );
}

export async function cancelBooking(
  id: number,
  principalId: string
): Promise<boolean> {
  const booking = bookingStore.find(
    (b) => b.id === id && b.customerId === principalId
  );
  if (!booking) return Promise.resolve(false);
  booking.status = "cancelled";
  return Promise.resolve(true);
}
