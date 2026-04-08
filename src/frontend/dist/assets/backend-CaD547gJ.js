import { B as BMW_MODELS } from "./bmw-models-CuRZ2OT-.js";
const bookingStore = [];
let nextBookingId = 1;
async function getModelColors(modelId) {
  const model = BMW_MODELS.find((m) => m.id === modelId);
  return Promise.resolve((model == null ? void 0 : model.colors) ?? []);
}
async function getModelTrims(modelId) {
  const model = BMW_MODELS.find((m) => m.id === modelId);
  return Promise.resolve((model == null ? void 0 : model.trims) ?? []);
}
async function createBooking(request, principalId) {
  const booking = {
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
    createdAt: Date.now()
  };
  bookingStore.push(booking);
  return Promise.resolve(booking.id);
}
async function getMyBookings(principalId) {
  return Promise.resolve(
    bookingStore.filter((b) => b.customerId === principalId)
  );
}
async function cancelBooking(id, principalId) {
  const booking = bookingStore.find(
    (b) => b.id === id && b.customerId === principalId
  );
  if (!booking) return Promise.resolve(false);
  booking.status = "cancelled";
  return Promise.resolve(true);
}
export {
  getModelTrims as a,
  getMyBookings as b,
  createBooking as c,
  cancelBooking as d,
  getModelColors as g
};
