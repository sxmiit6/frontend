import type { Booking, BusRoute, BusTrip, Seat, User } from "../types";

export const CITIES = [
  "Pune",
  "Mumbai",
  "Bangalore",
  "Goa",
  "Nashik",
  "Hyderabad",
];

export const DEMO_USER: User & { password: string } = {
  id: 1,
  name: "Vaishali Dhayarkar",
  email: "traveller@smartbus.in",
  mobile: "9876543210",
  role: "USER",
  status: "ACTIVE",
  password: "user123",
};

export const DEMO_ADMIN: User & { password: string } = {
  id: 2,
  name: "SmartBus Admin",
  email: "admin@smartbus.in",
  mobile: "9822012345",
  role: "ADMIN",
  status: "ACTIVE",
  password: "admin123",
};

export const INITIAL_USERS: Array<User & { password: string }> = [
  DEMO_USER,
  DEMO_ADMIN,
  {
    id: 3,
    name: "Rohit Kulkarni",
    email: "rohit.k@example.com",
    mobile: "9765432101",
    role: "USER",
    status: "ACTIVE",
    password: "user123",
  },
  {
    id: 4,
    name: "Sneha Patil",
    email: "sneha.patil@example.com",
    mobile: "9700112233",
    role: "USER",
    status: "INACTIVE",
    password: "user123",
  },
];

export const INITIAL_ROUTES: BusRoute[] = [
  { id: 1, from: "Pune", to: "Mumbai", distanceKm: 148, duration: "4h 30m", status: "ACTIVE" },
  { id: 2, from: "Mumbai", to: "Pune", distanceKm: 148, duration: "4h 45m", status: "ACTIVE" },
  { id: 3, from: "Pune", to: "Bangalore", distanceKm: 840, duration: "13h 30m", status: "ACTIVE" },
  { id: 4, from: "Mumbai", to: "Goa", distanceKm: 590, duration: "11h 15m", status: "ACTIVE" },
  { id: 5, from: "Pune", to: "Nashik", distanceKm: 210, duration: "4h 30m", status: "INACTIVE" },
];

export const POPULAR_ROUTES = [
  { from: "Pune", to: "Mumbai", price: 450, duration: "4h 30m" },
  { from: "Pune", to: "Bangalore", price: 1200, duration: "13h 30m" },
  { from: "Mumbai", to: "Goa", price: 950, duration: "11h 15m" },
  { from: "Mumbai", to: "Pune", price: 450, duration: "4h 45m" },
];

export const BUS_TRIPS: BusTrip[] = [
  {
    id: 1,
    operator: "Neeta Travels",
    busName: "Neeta Volvo 9600",
    busType: "AC Sleeper",
    from: "Pune",
    to: "Mumbai",
    departureTime: "07:00 AM",
    arrivalTime: "11:30 AM",
    duration: "4h 30m",
    fare: 550,
    rating: 4.6,
    totalSeats: 24,
    boardingPoints: ["Swargate", "Wakad", "Hinjewadi Phase 1"],
    droppingPoints: ["Dadar East", "Bandra", "Borivali"],
    amenities: ["AC", "WiFi", "Charging Point", "Water Bottle"],
    active: true,
  },
  {
    id: 2,
    operator: "Shivneri Express",
    busName: "MSRTC Shivneri",
    busType: "AC Seater",
    from: "Pune",
    to: "Mumbai",
    departureTime: "09:30 AM",
    arrivalTime: "02:00 PM",
    duration: "4h 30m",
    fare: 450,
    rating: 4.4,
    totalSeats: 24,
    boardingPoints: ["Pune Station", "Wakad"],
    droppingPoints: ["Dadar East", "Thane"],
    amenities: ["AC", "Charging Point"],
    active: true,
  },
  {
    id: 3,
    operator: "VRL Travels",
    busName: "VRL Scania Multi-Axle",
    busType: "AC Sleeper",
    from: "Pune",
    to: "Bangalore",
    departureTime: "08:00 PM",
    arrivalTime: "09:30 AM",
    duration: "13h 30m",
    fare: 1200,
    rating: 4.7,
    totalSeats: 24,
    boardingPoints: ["Swargate", "Katraj", "Wakad"],
    droppingPoints: ["Majestic", "Electronic City", "Silk Board"],
    amenities: ["AC", "Blanket", "Charging Point", "Live Tracking"],
    active: true,
  },
  {
    id: 4,
    operator: "Paulo Travels",
    busName: "Paulo Luxury Coach",
    busType: "AC Sleeper",
    from: "Mumbai",
    to: "Goa",
    departureTime: "07:30 PM",
    arrivalTime: "06:45 AM",
    duration: "11h 15m",
    fare: 950,
    rating: 4.5,
    totalSeats: 24,
    boardingPoints: ["Borivali", "Bandra", "Vashi"],
    droppingPoints: ["Mapusa", "Panjim", "Margao"],
    amenities: ["AC", "Blanket", "WiFi", "Charging Point"],
    active: true,
  },
  {
    id: 5,
    operator: "Purple Metrolink",
    busName: "Purple Express",
    busType: "Non-AC Sleeper",
    from: "Mumbai",
    to: "Pune",
    departureTime: "06:00 PM",
    arrivalTime: "10:45 PM",
    duration: "4h 45m",
    fare: 420,
    rating: 4.2,
    totalSeats: 24,
    boardingPoints: ["Dadar", "Sion", "Vashi"],
    droppingPoints: ["Wakad", "Shivajinagar", "Swargate"],
    amenities: ["Charging Point", "Reading Light"],
    active: true,
  },
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: "SB-402198",
    userId: 3,
    userName: "Rohit Kulkarni",
    userEmail: "rohit.k@example.com",
    trip: BUS_TRIPS[0],
    journeyDate: getTodayDate(),
    boardingPoint: "Swargate",
    droppingPoint: "Dadar East",
    seats: ["S2", "S5"],
    passengers: [
      { seatNumber: "S2", name: "Rohit Kulkarni", age: "28", gender: "Male" },
      { seatNumber: "S5", name: "Meera Kulkarni", age: "26", gender: "Female" },
    ],
    totalFare: 1155,
    paymentMethod: "UPI",
    status: "CONFIRMED",
    bookedAt: "14/12/2026, 10:15 AM",
  },
  {
    id: "SB-381045",
    userId: 4,
    userName: "Sneha Patil",
    userEmail: "sneha.patil@example.com",
    trip: BUS_TRIPS[2],
    journeyDate: getTodayDate(),
    boardingPoint: "Wakad",
    droppingPoint: "Majestic",
    seats: ["S9"],
    passengers: [{ seatNumber: "S9", name: "Sneha Patil", age: "25", gender: "Female" }],
    totalFare: 1260,
    paymentMethod: "Card",
    status: "CONFIRMED",
    bookedAt: "13/12/2026, 06:40 PM",
  },
];

/** Generates a simple 24-seat layout (6 rows x 4 columns) for a bus trip. */
export function getSeatsForTrip(trip: BusTrip): Seat[] {
  const preBooked = new Set(["S2", "S5", "S9", "S14", "S19"]);
  return Array.from({ length: trip.totalSeats }, (_, i) => {
    const number = `S${i + 1}`;
    return {
      id: `${trip.id}-${number}`,
      number,
      price: trip.fare,
      isBooked: preBooked.has(number),
    };
  });
}

export function getTodayDate(): string {
  return new Date().toISOString().split("T")[0];
}
