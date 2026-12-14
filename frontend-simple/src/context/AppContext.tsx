import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  BUS_TRIPS,
  DEMO_ADMIN,
  DEMO_USER,
  INITIAL_BOOKINGS,
  INITIAL_ROUTES,
  INITIAL_USERS,
  getTodayDate,
} from "../data/mockData";
import type { Booking, BusRoute, BusTrip, Passenger, Seat, User } from "../types";

interface BookingDraft {
  trip: BusTrip | null;
  journeyDate: string;
  boardingPoint: string;
  droppingPoint: string;
  selectedSeats: Seat[];
  passengers: Passenger[];
}

interface AppContextType {
  user: User | null;
  login: (email: string, password: string) => { ok: boolean; user?: User; message?: string };
  register: (name: string, email: string, mobile: string, password: string) => { ok: boolean; message?: string };
  logout: () => void;

  users: User[];
  toggleUserStatus: (userId: number) => void;

  routes: BusRoute[];
  addRoute: (route: Omit<BusRoute, "id">) => void;
  deleteRoute: (routeId: number) => void;

  trips: BusTrip[];
  addTrip: (trip: Omit<BusTrip, "id">) => void;
  toggleTripActive: (tripId: number) => void;
  deleteTrip: (tripId: number) => void;

  draft: BookingDraft;
  startBooking: (trip: BusTrip, journeyDate: string) => void;
  setStopPoints: (boardingPoint: string, droppingPoint: string) => void;
  toggleSeat: (seat: Seat) => void;
  savePassengers: (passengers: Passenger[]) => void;
  clearDraft: () => void;

  bookings: Booking[];
  confirmBooking: (paymentMethod: Booking["paymentMethod"]) => Booking;
  cancelBooking: (bookingId: string) => void;
}

const STORAGE_USER_KEY = "smartbus_simple_user";
const STORAGE_USERS_DB_KEY = "smartbus_simple_users_db";
const STORAGE_ROUTES_KEY = "smartbus_simple_routes";
const STORAGE_TRIPS_KEY = "smartbus_simple_trips";
const STORAGE_BOOKINGS_KEY = "smartbus_simple_bookings";

const emptyDraft: BookingDraft = {
  trip: null,
  journeyDate: getTodayDate(),
  boardingPoint: "",
  droppingPoint: "",
  selectedSeats: [],
  passengers: [],
};

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem(STORAGE_USER_KEY);
    return saved ? (JSON.parse(saved) as User) : null;
  });

  const [usersDb, setUsersDb] = useState<Array<User & { password: string }>>(() => {
    const raw = localStorage.getItem(STORAGE_USERS_DB_KEY);
    const saved = raw ? (JSON.parse(raw) as Array<User & { password: string }>) : [];
    const defaults = INITIAL_USERS;
    const missing = defaults.filter(
      (d) => !saved.some((u) => u.email.toLowerCase() === d.email.toLowerCase()),
    );
    return [...missing, ...saved].map((u) => ({
      ...u,
      status: u.status ?? "ACTIVE",
      role: u.role ?? "USER",
    }));
  });

  const [routes, setRoutes] = useState<BusRoute[]>(() => {
    const saved = localStorage.getItem(STORAGE_ROUTES_KEY);
    return saved ? (JSON.parse(saved) as BusRoute[]) : INITIAL_ROUTES;
  });

  const [trips, setTrips] = useState<BusTrip[]>(() => {
    const saved = localStorage.getItem(STORAGE_TRIPS_KEY);
    const list = saved ? (JSON.parse(saved) as BusTrip[]) : BUS_TRIPS;
    return list.map((t) => ({ ...t, active: t.active ?? true }));
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem(STORAGE_BOOKINGS_KEY);
    return saved ? (JSON.parse(saved) as Booking[]) : INITIAL_BOOKINGS;
  });

  const [draft, setDraft] = useState<BookingDraft>(emptyDraft);

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_USER_KEY);
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem(STORAGE_USERS_DB_KEY, JSON.stringify(usersDb));
  }, [usersDb]);

  useEffect(() => {
    localStorage.setItem(STORAGE_ROUTES_KEY, JSON.stringify(routes));
  }, [routes]);

  useEffect(() => {
    localStorage.setItem(STORAGE_TRIPS_KEY, JSON.stringify(trips));
  }, [trips]);

  useEffect(() => {
    localStorage.setItem(STORAGE_BOOKINGS_KEY, JSON.stringify(bookings));
  }, [bookings]);

  function login(email: string, password: string) {
    const found = usersDb.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password,
    );
    if (!found) {
      return { ok: false, message: "Invalid email or password." };
    }
    if (found.status === "INACTIVE") {
      return { ok: false, message: "This account is deactivated. Contact Admin." };
    }
    const { password: _pwd, ...safeUser } = found;
    setUser(safeUser);
    return { ok: true, user: safeUser };
  }

  function register(name: string, email: string, mobile: string, password: string) {
    const exists = usersDb.some((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (exists) {
      return { ok: false, message: "An account with this email already exists." };
    }
    const newUser: User & { password: string } = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      mobile: mobile.trim(),
      role: "USER",
      status: "ACTIVE",
      password,
    };
    setUsersDb((prev) => [...prev, newUser]);
    const { password: _pwd, ...safeUser } = newUser;
    setUser(safeUser);
    return { ok: true };
  }

  function logout() {
    setUser(null);
    setDraft(emptyDraft);
  }

  function toggleUserStatus(userId: number) {
    setUsersDb((prev) =>
      prev.map((u) =>
        u.id === userId ? { ...u, status: u.status === "ACTIVE" ? "INACTIVE" : "ACTIVE" } : u,
      ),
    );
  }

  function addRoute(route: Omit<BusRoute, "id">) {
    setRoutes((prev) => [{ ...route, id: Date.now() }, ...prev]);
  }

  function deleteRoute(routeId: number) {
    setRoutes((prev) => prev.filter((r) => r.id !== routeId));
  }

  function addTrip(trip: Omit<BusTrip, "id">) {
    setTrips((prev) => [{ ...trip, id: Date.now() }, ...prev]);
  }

  function toggleTripActive(tripId: number) {
    setTrips((prev) => prev.map((t) => (t.id === tripId ? { ...t, active: !t.active } : t)));
  }

  function deleteTrip(tripId: number) {
    setTrips((prev) => prev.filter((t) => t.id !== tripId));
  }

  function startBooking(trip: BusTrip, journeyDate: string) {
    setDraft({
      trip,
      journeyDate,
      boardingPoint: trip.boardingPoints[0] ?? "",
      droppingPoint: trip.droppingPoints[0] ?? "",
      selectedSeats: [],
      passengers: [],
    });
  }

  function setStopPoints(boardingPoint: string, droppingPoint: string) {
    setDraft((prev) => ({ ...prev, boardingPoint, droppingPoint }));
  }

  function toggleSeat(seat: Seat) {
    if (seat.isBooked) return;
    setDraft((prev) => {
      const exists = prev.selectedSeats.some((s) => s.id === seat.id);
      const selectedSeats = exists
        ? prev.selectedSeats.filter((s) => s.id !== seat.id)
        : [...prev.selectedSeats, seat];
      return { ...prev, selectedSeats };
    });
  }

  function savePassengers(passengers: Passenger[]) {
    setDraft((prev) => ({ ...prev, passengers }));
  }

  function clearDraft() {
    setDraft(emptyDraft);
  }

  function confirmBooking(paymentMethod: Booking["paymentMethod"]): Booking {
    if (!draft.trip || !user) {
      throw new Error("Please select a bus and sign in first.");
    }
    const baseFare = draft.selectedSeats.reduce((sum, s) => sum + s.price, 0);
    const taxes = Math.round(baseFare * 0.05);

    const newBooking: Booking = {
      id: `SB-${Math.floor(100000 + Math.random() * 900000)}`,
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      trip: draft.trip,
      journeyDate: draft.journeyDate,
      boardingPoint: draft.boardingPoint,
      droppingPoint: draft.droppingPoint,
      seats: draft.selectedSeats.map((s) => s.number),
      passengers: draft.passengers,
      totalFare: baseFare + taxes,
      paymentMethod,
      status: "CONFIRMED",
      bookedAt: new Date().toLocaleString(),
    };

    setBookings((prev) => [newBooking, ...prev]);
    setDraft(emptyDraft);
    return newBooking;
  }

  function cancelBooking(bookingId: string) {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: "CANCELLED" } : b)),
    );
  }

  const users: User[] = usersDb.map(({ password: _pwd, ...u }) => u);

  return (
    <AppContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        users,
        toggleUserStatus,
        routes,
        addRoute,
        deleteRoute,
        trips,
        addTrip,
        toggleTripActive,
        deleteTrip,
        draft,
        startBooking,
        setStopPoints,
        toggleSeat,
        savePassengers,
        clearDraft,
        bookings,
        confirmBooking,
        cancelBooking,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}

export { DEMO_USER, DEMO_ADMIN };
