import List "mo:core/List";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import BookingTypes "../types/booking";

module {
  public type Booking = BookingTypes.Booking;
  public type BookingRequest = BookingTypes.BookingRequest;
  public type BookingId = BookingTypes.BookingId;

  public func create(
    bookings : List.List<Booking>,
    nextId : Nat,
    caller : Principal,
    request : BookingRequest,
  ) : (Booking, Nat) {
    let booking : Booking = {
      id = nextId;
      customerId = caller;
      modelId = request.modelId;
      colorId = request.colorId;
      trimId = request.trimId;
      customerName = request.customerName;
      email = request.email;
      phone = request.phone;
      address = request.address;
      preferredDate = request.preferredDate;
      status = #pending;
      createdAt = Time.now();
    };
    bookings.add(booking);
    (booking, nextId + 1)
  };

  public func getByCustomer(bookings : List.List<Booking>, caller : Principal) : [Booking] {
    bookings.filter(func(b) { Principal.equal(b.customerId, caller) }).toArray()
  };

  public func cancel(bookings : List.List<Booking>, id : BookingId, caller : Principal) : Bool {
    var found = false;
    bookings.mapInPlace(
      func(b) {
        if (b.id == id) {
          if (Principal.equal(b.customerId, caller)) {
            found := true;
            { b with status = #cancelled }
          } else {
            b
          }
        } else {
          b
        }
      }
    );
    found
  };
};
