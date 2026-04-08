import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type BookingId = bigint;
export interface TrimVariant {
    id: TrimId;
    features: Array<string>;
    priceModifier: bigint;
    name: string;
    description: string;
    modelId: ModelId;
}
export type Timestamp = bigint;
export type ModelId = bigint;
export interface BookingRequest {
    customerName: string;
    trimId: TrimId;
    email: string;
    preferredDate: string;
    address: string;
    phone: string;
    modelId: ModelId;
    colorId: ColorId;
}
export interface BmwModel {
    id: ModelId;
    imageUrls: Array<string>;
    name: string;
    description: string;
    series: string;
    specs: ModelSpecs;
    category: string;
    basePrice: bigint;
}
export interface Booking {
    id: BookingId;
    customerName: string;
    status: BookingStatus;
    createdAt: Timestamp;
    trimId: TrimId;
    email: string;
    preferredDate: string;
    address: string;
    customerId: Principal;
    phone: string;
    modelId: ModelId;
    colorId: ColorId;
}
export type ColorId = bigint;
export interface ColorVariant {
    id: ColorId;
    name: string;
    imageUrl: string;
    hexCode: string;
    modelId: ModelId;
}
export type TrimId = bigint;
export interface ModelSpecs {
    drivetrain: string;
    transmission: string;
    fuelType: string;
    torque: string;
    acceleration: string;
    topSpeed: string;
    horsepower: bigint;
    engine: string;
}
export enum BookingStatus {
    cancelled = "cancelled",
    pending = "pending",
    completed = "completed",
    confirmed = "confirmed"
}
export interface backendInterface {
    cancelBooking(id: BookingId): Promise<boolean>;
    createBooking(request: BookingRequest): Promise<BookingId>;
    getModel(id: ModelId): Promise<BmwModel | null>;
    getModelColors(modelId: ModelId): Promise<Array<ColorVariant>>;
    getModelTrims(modelId: ModelId): Promise<Array<TrimVariant>>;
    getModels(): Promise<Array<BmwModel>>;
    getMyBookings(): Promise<Array<Booking>>;
}
