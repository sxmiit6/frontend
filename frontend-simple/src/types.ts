export interface User {
  id: number;
  name: string;
  email: string;
  mobile: string;
  role: "USER" | "ADMIN";
  status: "ACTIVE" | "INACTIVE";
}

export interface BusRoute {
  id: number;
  from: string;
  to: string;
  distanceKm: number;
  duration: string;
  status: "ACTIVE" | "INACTIVE";
}

export interface BusTrip {
  id: number;
  operator: string;
  busName: string;
  busType: "AC Sleeper" | "AC Seater" | "Non-AC Sleeper";
  from: string;
  to: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  fare: number;
  rating: number;
  totalSeats: number;
  boardingPoints: string[];
  droppingPoints: string[];
  amenities: string[];
  active: boolean;
}

export interface Seat {
  id: string;
  number: string;
  price: number;
  isBooked: boolean;
}

export interface Passenger {
  seatNumber: string;
  name: string;
  age: string;
  gender: "Male" | "Female" | "Other";
}

export interface Booking {
  id: string;
  userId: number;
  userName: string;
  userEmail: string;
  trip: BusTrip;
  journeyDate: string;
  boardingPoint: string;
  droppingPoint: string;
  seats: string[];
  passengers: Passenger[];
  totalFare: number;
  paymentMethod: "UPI" | "Card" | "NetBanking";
  status: "CONFIRMED" | "CANCELLED";
  bookedAt: string;
}
