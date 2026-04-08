import type { backendInterface, BmwModel, ColorVariant, TrimVariant, Booking } from "../backend";
import { BookingStatus } from "../backend";

const mockModels: BmwModel[] = [
  {
    id: BigInt(1),
    name: "BMW M3 Competition",
    description: "The iconic sports sedan with M TwinPower Turbo technology and precision handling.",
    series: "3 Series",
    category: "Sports Sedan",
    basePrice: BigInt(73900),
    imageUrls: [
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800",
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800",
    ],
    specs: {
      engine: "3.0L M TwinPower Turbo Inline-6",
      horsepower: BigInt(503),
      torque: "479 lb-ft",
      acceleration: "3.8s 0-60 mph",
      topSpeed: "180 mph",
      transmission: "8-Speed M Steptronic",
      drivetrain: "M xDrive AWD",
      fuelType: "Premium Gasoline",
    },
  },
  {
    id: BigInt(2),
    name: "BMW X5 M",
    description: "The ultimate performance SAV combining luxury with unparalleled M performance.",
    series: "X5",
    category: "Sports Activity Vehicle",
    basePrice: BigInt(105100),
    imageUrls: [
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800",
      "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800",
    ],
    specs: {
      engine: "4.4L M TwinPower Turbo V8",
      horsepower: BigInt(617),
      torque: "553 lb-ft",
      acceleration: "3.7s 0-60 mph",
      topSpeed: "177 mph",
      transmission: "8-Speed M Steptronic",
      drivetrain: "M xDrive AWD",
      fuelType: "Premium Gasoline",
    },
  },
  {
    id: BigInt(3),
    name: "BMW 7 Series",
    description: "The pinnacle of BMW luxury — an executive sedan redefining what driving can be.",
    series: "7 Series",
    category: "Luxury Sedan",
    basePrice: BigInt(93300),
    imageUrls: [
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800",
    ],
    specs: {
      engine: "3.0L TwinPower Turbo Inline-6",
      horsepower: BigInt(375),
      torque: "398 lb-ft",
      acceleration: "5.0s 0-60 mph",
      topSpeed: "155 mph",
      transmission: "8-Speed Steptronic",
      drivetrain: "xDrive AWD",
      fuelType: "Premium Gasoline",
    },
  },
  {
    id: BigInt(4),
    name: "BMW M8 Coupe",
    description: "A stunning Gran Coupe combining breathtaking design with extraordinary performance.",
    series: "8 Series",
    category: "Gran Coupe",
    basePrice: BigInt(130000),
    imageUrls: [
      "https://images.unsplash.com/photo-1537984822441-cff4bed3e6b4?w=800",
    ],
    specs: {
      engine: "4.4L M TwinPower Turbo V8",
      horsepower: BigInt(617),
      torque: "553 lb-ft",
      acceleration: "3.0s 0-60 mph",
      topSpeed: "190 mph",
      transmission: "8-Speed M Steptronic",
      drivetrain: "M xDrive AWD",
      fuelType: "Premium Gasoline",
    },
  },
];

const mockColors: Record<number, ColorVariant[]> = {
  1: [
    { id: BigInt(1), modelId: BigInt(1), name: "Alpine White", hexCode: "#F0F0F0", imageUrl: "" },
    { id: BigInt(2), modelId: BigInt(1), name: "Black Sapphire", hexCode: "#1A1A2E", imageUrl: "" },
    { id: BigInt(3), modelId: BigInt(1), name: "BMW M Blue", hexCode: "#1C69D4", imageUrl: "" },
    { id: BigInt(4), modelId: BigInt(1), name: "Sao Paulo Yellow", hexCode: "#E8C84A", imageUrl: "" },
    { id: BigInt(5), modelId: BigInt(1), name: "Isle of Man Green", hexCode: "#3B6B35", imageUrl: "" },
  ],
  2: [
    { id: BigInt(6), modelId: BigInt(2), name: "Carbon Black", hexCode: "#1C1C1C", imageUrl: "" },
    { id: BigInt(7), modelId: BigInt(2), name: "Donington Grey", hexCode: "#6B6B6B", imageUrl: "" },
    { id: BigInt(8), modelId: BigInt(2), name: "Tanzanite Blue", hexCode: "#2C3E7A", imageUrl: "" },
    { id: BigInt(9), modelId: BigInt(2), name: "Frozen Dark Silver", hexCode: "#8C8C8C", imageUrl: "" },
  ],
  3: [
    { id: BigInt(10), modelId: BigInt(3), name: "Mineral White", hexCode: "#E8E8E0", imageUrl: "" },
    { id: BigInt(11), modelId: BigInt(3), name: "Sophisto Grey", hexCode: "#707070", imageUrl: "" },
    { id: BigInt(12), modelId: BigInt(3), name: "Phytonic Blue", hexCode: "#3A5B7A", imageUrl: "" },
    { id: BigInt(13), modelId: BigInt(3), name: "Black Sapphire", hexCode: "#1A1A2E", imageUrl: "" },
  ],
  4: [
    { id: BigInt(14), modelId: BigInt(4), name: "Frozen Marina Bay Blue", hexCode: "#1E5B8A", imageUrl: "" },
    { id: BigInt(15), modelId: BigInt(4), name: "Frozen Dark Black", hexCode: "#0D0D0D", imageUrl: "" },
    { id: BigInt(16), modelId: BigInt(4), name: "Frozen Brilliant White", hexCode: "#F5F5F5", imageUrl: "" },
  ],
};

const mockTrims: Record<number, TrimVariant[]> = {
  1: [
    {
      id: BigInt(1), modelId: BigInt(1), name: "M3 Competition", description: "Baseline M performance with sport seats and M chassis.", features: ["M Sport Seats", "M Chassis Tuning", "19\" M Wheels", "M Sport Exhaust"], priceModifier: BigInt(0),
    },
    {
      id: BigInt(2), modelId: BigInt(1), name: "M3 Competition xDrive", description: "All-wheel drive for ultimate traction in all conditions.", features: ["xDrive AWD", "M Compound Brakes", "20\" M Wheels", "M Carbon Exterior"], priceModifier: BigInt(3700),
    },
    {
      id: BigInt(3), modelId: BigInt(1), name: "M3 CS", description: "Track-focused with carbon fiber weight reduction.", features: ["Carbon Fiber Roof", "CS-specific Aero", "Michelin Pilot Sport Cup 2", "Bucket Seats"], priceModifier: BigInt(25000),
    },
  ],
  2: [
    {
      id: BigInt(4), modelId: BigInt(2), name: "X5 M", description: "Standard M performance SAV.", features: ["M Suspension", "Adaptive M Suspension", "21\" M Wheels", "Harman Kardon Sound"], priceModifier: BigInt(0),
    },
    {
      id: BigInt(5), modelId: BigInt(2), name: "X5 M Competition", description: "Enhanced M performance with competition package.", features: ["Competition Package", "M Carbon Brakes", "22\" M Wheels", "Bowers & Wilkins Audio"], priceModifier: BigInt(9500),
    },
  ],
  3: [
    {
      id: BigInt(6), modelId: BigInt(3), name: "740i", description: "Entry-level 7 Series with all the luxury features.", features: ["Panoramic Sky Lounge LED Roof", "Massage Seats", "Gesture Control", "Parking Assistant Plus"], priceModifier: BigInt(0),
    },
    {
      id: BigInt(7), modelId: BigInt(3), name: "760i xDrive", description: "Top-spec V12 powered with maximum luxury.", features: ["V12 Engine", "Executive Rear Lounge", "Bowers & Wilkins Diamond Audio", "Crystal Gear Selector"], priceModifier: BigInt(42000),
    },
  ],
  4: [
    {
      id: BigInt(8), modelId: BigInt(4), name: "M8 Coupe", description: "Standard M8 with colossal performance.", features: ["Carbon Ceramic Brakes", "M Sport Exhaust", "Merino Leather", "20\" Forged Wheels"], priceModifier: BigInt(0),
    },
    {
      id: BigInt(9), modelId: BigInt(4), name: "M8 Competition Coupe", description: "The ultimate M8 experience with Competition package.", features: ["Competition Suspension", "Sports Seats Pro", "21\" M Forged Wheels", "M Carbon Interior"], priceModifier: BigInt(10000),
    },
  ],
};

const mockBookings: Booking[] = [
  {
    id: BigInt(1001),
    modelId: BigInt(1),
    colorId: BigInt(3),
    trimId: BigInt(2),
    customerName: "John Smith",
    email: "john.smith@example.com",
    phone: "+1 (555) 123-4567",
    address: "123 Main Street, Beverly Hills, CA 90210",
    preferredDate: "2026-06-15",
    status: BookingStatus.confirmed,
    createdAt: BigInt(Date.now() - 7 * 24 * 3600 * 1000),
    customerId: { toText: () => "user-principal-001" } as any,
  },
];

export const mockBackend: backendInterface = {
  getModels: async () => mockModels,

  getModel: async (id: bigint) => {
    return mockModels.find((m) => m.id === id) ?? null;
  },

  getModelColors: async (modelId: bigint) => {
    return mockColors[Number(modelId)] ?? [];
  },

  getModelTrims: async (modelId: bigint) => {
    return mockTrims[Number(modelId)] ?? [];
  },

  createBooking: async (_request) => {
    return BigInt(1002);
  },

  getMyBookings: async () => mockBookings,

  cancelBooking: async (_id) => true,
};
