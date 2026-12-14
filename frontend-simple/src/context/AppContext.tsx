import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { DEMO_USER, getTodayDate } from "../data/mockData";
import type { Booking, BusTrip, Passenger, Seat, User } from "../types";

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
  login: (email: string, password: string) => { ok: boolean; message?: string };
  register: (name: string, email: string, mobile: string, password: string) => { ok: boolean; message?: string };
  logout: () => void;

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

  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem(STORAGE_BOOKINGS_KEY);
    return saved ? (JSON.parse(saved) as Booking[]) : [];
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
    localStorage.setItem(STORAGE_BOOKINGS_KEY, JSON.stringify(bookings));
  }, [bookings]);

  function getRegisteredUsers(): Array<User & { password: string }> {
    const raw = localStorage.getItem(STORAGE_USERS_DB_KEY);
    if (!raw) return [DEMO_USER];
    return JSON.parse(raw) as Array<User & { password: string }>;
  }

  function login(email: string, password: string) {
    const users = getRegisteredUsers();
    const found = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password,
    );
    if (!found) {
      return { ok: false, message: "Invalid email or password." };
    }
    const { password: _pwd, ...safeUser } = found;
    setUser(safeUser);
    return { ok: true };
  }

  function register(name: string, email: string, mobile: string, password: string) {
    const users = getRegisteredUsers();
    const exists = users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (exists) {
      return { ok: false, message: "An account with this email already exists." };
    }
    const newUser = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      mobile: mobile.trim(),
      password,
    };
    localStorage.setItem(STORAGE_USERS_DB_KEY, JSON.stringify([...users, newUser]));
    const { password: _pwd, ...safeUser } = newUser;
    setUser(safeUser);
    return { ok: true };
  }

  function logout() {
    setUser(null);
    setDraft(emptyDraft);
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
    if (!draft.trip) {
      throw new Error("No bus selected.");
    }
    const baseFare = draft.selectedSeats.reduce((sum, s) => sum + s.price, 0);
    const taxes = Math.round(baseFare * 0.05);

    const newBooking: Booking = {
      id: `SB-${Math.floor(100000 + Math.random() * 900000)}`,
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

  return (
    <AppContext.Provider
      value={{
        user,
        login,
        register,
        logout,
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
