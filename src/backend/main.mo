import List "mo:core/List";
import CatalogLib "lib/catalog";
import CatalogTypes "types/catalog";
import BookingTypes "types/booking";
import CatalogMixin "mixins/catalog-api";
import BookingMixin "mixins/booking-api";

actor {
  let models = List.empty<CatalogTypes.BmwModel>();
  let colors = List.empty<CatalogTypes.ColorVariant>();
  let trims = List.empty<CatalogTypes.TrimVariant>();
  let bookings = List.empty<BookingTypes.Booking>();
  let nextBookingId = { var val : Nat = 1 };

  // Seed catalog data on first initialization
  CatalogLib.seedModels(models, colors, trims);

  include CatalogMixin(models, colors, trims);
  include BookingMixin(bookings, nextBookingId);
};
