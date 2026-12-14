import type { BusTrip, Seat, User } from "../types";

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
  password: "user123",
};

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
