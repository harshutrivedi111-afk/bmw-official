export interface ModelSpecs {
  engine: string;
  horsepower: number;
  torque: number;
  acceleration: number; // 0-100 km/h in seconds
  topSpeed: number; // km/h
  drivetrain: string;
  transmission: string;
  fuelType: string;
  range?: number; // km, for EVs
}

export interface ColorVariant {
  id: number;
  modelId: number;
  name: string;
  hexCode: string;
  imageUrl: string;
}

export interface TrimVariant {
  id: number;
  modelId: number;
  name: string;
  description: string;
  priceModifier: number;
  features: string[];
}

export interface BmwModel {
  id: number;
  name: string;
  series: string;
  category: string;
  basePrice: number;
  description: string;
  specs: ModelSpecs;
  imageUrls: string[];
  colors: ColorVariant[];
  trims: TrimVariant[];
  isElectric?: boolean;
  isMPerformance?: boolean;
}

export type BookingStatus = "pending" | "confirmed" | "cancelled" | "completed";

export interface Booking {
  id: number;
  customerId: string;
  modelId: number;
  colorId: number;
  trimId: number;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  preferredDate: string;
  status: BookingStatus;
  createdAt: number;
}

export interface BookingRequest {
  modelId: number;
  colorId: number;
  trimId: number;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  preferredDate: string;
}

export interface ConfiguratorState {
  model: BmwModel | null;
  selectedColor: ColorVariant | null;
  selectedTrim: TrimVariant | null;
}
