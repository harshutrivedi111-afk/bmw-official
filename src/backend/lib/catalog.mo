import List "mo:core/List";
import CatalogTypes "../types/catalog";

module {
  public type BmwModel = CatalogTypes.BmwModel;
  public type ColorVariant = CatalogTypes.ColorVariant;
  public type TrimVariant = CatalogTypes.TrimVariant;
  public type ModelId = CatalogTypes.ModelId;

  public func getAll(models : List.List<BmwModel>) : [BmwModel] {
    models.toArray()
  };

  public func getById(models : List.List<BmwModel>, id : ModelId) : ?BmwModel {
    models.find(func(m) { m.id == id })
  };

  public func getColors(colors : List.List<ColorVariant>, modelId : ModelId) : [ColorVariant] {
    colors.filter(func(c) { c.modelId == modelId }).toArray()
  };

  public func getTrims(trims : List.List<TrimVariant>, modelId : ModelId) : [TrimVariant] {
    trims.filter(func(t) { t.modelId == modelId }).toArray()
  };

  public func seedModels(models : List.List<BmwModel>, colors : List.List<ColorVariant>, trims : List.List<TrimVariant>) {
    // Only seed if empty
    if (not models.isEmpty()) { return };

    // ─────────────────────────────────────────────
    // BMW Models
    // ─────────────────────────────────────────────
    models.add({
      id = 1;
      name = "BMW 3 Series";
      series = "3 Series";
      category = "Sedan";
      basePrice = 43300;
      description = "The iconic sports sedan that defines the ultimate driving machine. The BMW 3 Series combines dynamic performance with everyday practicality.";
      specs = {
        engine = "2.0L TwinPower Turbo 4-Cylinder";
        horsepower = 255;
        torque = "295 lb-ft";
        transmission = "8-Speed Steptronic Automatic";
        drivetrain = "Rear-Wheel Drive";
        acceleration = "5.6 sec (0-60 mph)";
        topSpeed = "155 mph (electronically limited)";
        fuelType = "Gasoline";
      };
      imageUrls = [
        "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200",
        "https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=1200",
        "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=1200",
      ];
    });

    models.add({
      id = 2;
      name = "BMW 5 Series";
      series = "5 Series";
      category = "Sedan";
      basePrice = 56800;
      description = "The benchmark of the executive class. The BMW 5 Series combines luxury, technology, and driving dynamics in perfect harmony.";
      specs = {
        engine = "3.0L TwinPower Turbo 6-Cylinder";
        horsepower = 335;
        torque = "368 lb-ft";
        transmission = "8-Speed Steptronic Automatic";
        drivetrain = "Rear-Wheel Drive";
        acceleration = "4.8 sec (0-60 mph)";
        topSpeed = "155 mph (electronically limited)";
        fuelType = "Gasoline";
      };
      imageUrls = [
        "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=1200",
        "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200",
        "https://images.unsplash.com/photo-1536700503339-1e4b06520771?w=1200",
      ];
    });

    models.add({
      id = 3;
      name = "BMW X3";
      series = "X Series";
      category = "SUV";
      basePrice = 48900;
      description = "The sports activity vehicle that combines versatility with driving excitement. The BMW X3 is ready for every adventure.";
      specs = {
        engine = "2.0L TwinPower Turbo 4-Cylinder";
        horsepower = 248;
        torque = "258 lb-ft";
        transmission = "8-Speed Steptronic Automatic";
        drivetrain = "xDrive All-Wheel Drive";
        acceleration = "6.0 sec (0-60 mph)";
        topSpeed = "130 mph";
        fuelType = "Gasoline";
      };
      imageUrls = [
        "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200",
        "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1200",
        "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200",
      ];
    });

    models.add({
      id = 4;
      name = "BMW X5";
      series = "X Series";
      category = "SUV";
      basePrice = 65400;
      description = "The pinnacle of SAV engineering. The BMW X5 offers commanding presence, exceptional versatility, and exhilarating performance.";
      specs = {
        engine = "3.0L TwinPower Turbo 6-Cylinder";
        horsepower = 335;
        torque = "368 lb-ft";
        transmission = "8-Speed Steptronic Automatic";
        drivetrain = "xDrive All-Wheel Drive";
        acceleration = "5.3 sec (0-60 mph)";
        topSpeed = "155 mph (electronically limited)";
        fuelType = "Gasoline";
      };
      imageUrls = [
        "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200",
        "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?w=1200",
        "https://images.unsplash.com/photo-1543796076-c8ac1971616b?w=1200",
      ];
    });

    models.add({
      id = 5;
      name = "BMW M3";
      series = "M Series";
      category = "Sports Sedan";
      basePrice = 76900;
      description = "The ultimate expression of driving performance. The BMW M3 Competition is a high-performance icon engineered for the track and road alike.";
      specs = {
        engine = "3.0L M TwinPower Turbo 6-Cylinder";
        horsepower = 503;
        torque = "479 lb-ft";
        transmission = "8-Speed M Steptronic with Drivelogic";
        drivetrain = "Rear-Wheel Drive";
        acceleration = "3.8 sec (0-60 mph)";
        topSpeed = "180 mph (with M Driver's Package)";
        fuelType = "Gasoline";
      };
      imageUrls = [
        "https://images.unsplash.com/photo-1617654697886-3d43a57b76d0?w=1200",
        "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200",
        "https://images.unsplash.com/photo-1627369559238-a36caa2c5fbd?w=1200",
      ];
    });

    models.add({
      id = 6;
      name = "BMW M5";
      series = "M Series";
      category = "Sports Sedan";
      basePrice = 107900;
      description = "The super-sedan that dominates every road. The BMW M5 Competition delivers breathtaking performance with four-door practicality.";
      specs = {
        engine = "4.4L M TwinPower Turbo V8";
        horsepower = 617;
        torque = "553 lb-ft";
        transmission = "8-Speed M Steptronic with Drivelogic";
        drivetrain = "M xDrive All-Wheel Drive";
        acceleration = "3.1 sec (0-60 mph)";
        topSpeed = "190 mph (with M Driver's Package)";
        fuelType = "Gasoline";
      };
      imageUrls = [
        "https://images.unsplash.com/photo-1556800572-1b8aeef2c54f?w=1200",
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200",
        "https://images.unsplash.com/photo-1502161254066-6c74afbf07aa?w=1200",
      ];
    });

    models.add({
      id = 7;
      name = "BMW iX";
      series = "i Series";
      category = "Electric SUV";
      basePrice = 88100;
      description = "The future of luxury electric mobility. The BMW iX combines sustainable technology with breathtaking design and impressive range.";
      specs = {
        engine = "Dual Electric Motor";
        horsepower = 516;
        torque = "564 lb-ft";
        transmission = "Single-Speed Automatic";
        drivetrain = "All-Wheel Drive";
        acceleration = "4.4 sec (0-60 mph)";
        topSpeed = "124 mph";
        fuelType = "Electric";
      };
      imageUrls = [
        "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=1200",
        "https://images.unsplash.com/photo-1617654697886-3d43a57b76d0?w=1200",
        "https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=1200",
      ];
    });

    models.add({
      id = 8;
      name = "BMW i4";
      series = "i Series";
      category = "Electric Sedan";
      basePrice = 67300;
      description = "The electric gran coupe that redefines what a sports car can be. The BMW i4 M50 delivers electric performance with stunning gran coupe style.";
      specs = {
        engine = "Dual Electric Motor";
        horsepower = 536;
        torque = "586 lb-ft";
        transmission = "Single-Speed Automatic";
        drivetrain = "All-Wheel Drive";
        acceleration = "3.7 sec (0-60 mph)";
        topSpeed = "140 mph";
        fuelType = "Electric";
      };
      imageUrls = [
        "https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=1200",
        "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200",
        "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=1200",
      ];
    });

    // ─────────────────────────────────────────────
    // Colors (shared palette across all 8 models)
    // colorId scheme: (modelId - 1) * 6 + colorIndex (1-6)
    // ─────────────────────────────────────────────
    let colorNames : [Text] = [
      "Alpine White",
      "Black Sapphire",
      "Portimao Blue",
      "Mineral Grey",
      "San Marino Blue",
      "Tanzanite Blue",
    ];
    let colorHexes : [Text] = ["#FFFFFF", "#1A1A2E", "#1C69D4", "#8B8B8B", "#2B4B8C", "#1B3A6B"];

    var modelIdx = 1;
    while (modelIdx <= 8) {
      var colorIdx = 0;
      while (colorIdx < 6) {
        colors.add({
          id = (modelIdx - 1) * 6 + colorIdx + 1;
          modelId = modelIdx;
          name = colorNames[colorIdx];
          hexCode = colorHexes[colorIdx];
          imageUrl = "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800";
        });
        colorIdx += 1;
      };
      modelIdx += 1;
    };

    // ─────────────────────────────────────────────
    // Trims (3 per model)
    // trimId scheme: (modelId - 1) * 3 + trimIndex (1-3)
    // ─────────────────────────────────────────────
    let trimDefs : [(Text, Text, Nat, [Text])] = [
      (
        "Standard",
        "The essential BMW experience with premium features as standard.",
        0,
        [
          "LED Headlights",
          "10.25\" Central Display",
          "BMW Live Cockpit",
          "Parking Assistant",
          "Automatic Climate Control",
          "Leather Steering Wheel",
        ],
      ),
      (
        "M Sport",
        "Enhanced aerodynamics and sporty design elements for a more athletic presence.",
        3000,
        [
          "M Sport Exterior Package",
          "M Sport Suspension",
          "18\" M Alloy Wheels",
          "Sport Seats",
          "M Sport Steering Wheel",
          "Ambient Lighting",
          "Harman Kardon Sound System",
        ],
      ),
      (
        "M Sport Pro",
        "The pinnacle of BMW M Sport — track-inspired performance for the road.",
        7000,
        [
          "M Sport Pro Exterior",
          "M Adaptive Suspension",
          "19\" M Alloy Wheels",
          "Merino Leather Sport Seats",
          "M Carbon Fibre Trim",
          "Head-Up Display",
          "Bowers & Wilkins Diamond Sound System",
          "Driving Assistant Professional",
          "M Sport Brakes",
        ],
      ),
    ];

    var mIdx = 1;
    while (mIdx <= 8) {
      var tIdx = 0;
      while (tIdx < 3) {
        let (tName, tDesc, tPrice, tFeatures) = trimDefs[tIdx];
        trims.add({
          id = (mIdx - 1) * 3 + tIdx + 1;
          modelId = mIdx;
          name = tName;
          description = tDesc;
          priceModifier = tPrice;
          features = tFeatures;
        });
        tIdx += 1;
      };
      mIdx += 1;
    };
  };
};
