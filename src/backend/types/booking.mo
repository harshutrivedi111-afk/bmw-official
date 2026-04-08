import Common "common";

module {
  public type BookingId = Common.BookingId;
  public type ModelId = Common.ModelId;
  public type ColorId = Common.ColorId;
  public type TrimId = Common.TrimId;
  public type Timestamp = Common.Timestamp;

  public type BookingStatus = {
    #pending;
    #confirmed;
    #cancelled;
    #completed;
  };

  public type Booking = {
    id : BookingId;
    customerId : Principal;
    modelId : ModelId;
    colorId : ColorId;
    trimId : TrimId;
    customerName : Text;
    email : Text;
    phone : Text;
    address : Text;
    preferredDate : Text;
    status : BookingStatus;
    createdAt : Timestamp;
  };

  public type BookingRequest = {
    modelId : ModelId;
    colorId : ColorId;
    trimId : TrimId;
    customerName : Text;
    email : Text;
    phone : Text;
    address : Text;
    preferredDate : Text;
  };
};
