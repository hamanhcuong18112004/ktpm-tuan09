export interface User {
  id: number;
  username: string;
  password?: string;
}

export interface Tour {
  id: number;
  name: string;
  price: number;
  description?: string;
  duration?: string;
  location?: string;
}

export enum BookingStatus {
  PENDING = "PENDING",
  SUCCESS = "SUCCESS",
  FAILED = "FAILED"
}

export interface Booking {
  id: number;
  userId: number;
  tourId: number;
  status: BookingStatus;
  createdAt?: string;
}

export interface Payment {
  id: number;
  bookingId: number;
  success: boolean;
}

export interface BookTourResponse {
  booking: Booking;
  payment: Payment;
  tour: Tour;
}
