import Common "common";

module {
  public type ModelId = Common.ModelId;
  public type ColorId = Common.ColorId;
  public type TrimId = Common.TrimId;

  public type ModelSpecs = {
    engine : Text;
    horsepower : Nat;
    torque : Text;
    transmission : Text;
    drivetrain : Text;
    acceleration : Text;
    topSpeed : Text;
    fuelType : Text;
  };

  public type BmwModel = {
    id : ModelId;
    name : Text;
    series : Text;
    category : Text;
    basePrice : Nat;
    description : Text;
    specs : ModelSpecs;
    imageUrls : [Text];
  };

  public type ColorVariant = {
    id : ColorId;
    modelId : ModelId;
    name : Text;
    hexCode : Text;
    imageUrl : Text;
  };

  public type TrimVariant = {
    id : TrimId;
    modelId : ModelId;
    name : Text;
    description : Text;
    priceModifier : Nat;
    features : [Text];
  };
};
