import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import BookingLib "../lib/booking";
import BookingTypes "../types/booking";

mixin (
  bookings : List.List<BookingTypes.Booking>,
  nextBookingId : { var val : Nat },
) {
  public shared ({ caller }) func createBooking(request : BookingTypes.BookingRequest) : async BookingTypes.BookingId {
    if (caller.isAnonymous()) {
      Runtime.trap("Anonymous callers cannot create bookings");
    };
    let (booking, newId) = BookingLib.create(bookings, nextBookingId.val, caller, request);
    nextBookingId.val := newId;
    booking.id
  };

  public query ({ caller }) func getMyBookings() : async [BookingTypes.Booking] {
    BookingLib.getByCustomer(bookings, caller)
  };

  public shared ({ caller }) func cancelBooking(id : BookingTypes.BookingId) : async Bool {
    BookingLib.cancel(bookings, id, caller)
  };
};
