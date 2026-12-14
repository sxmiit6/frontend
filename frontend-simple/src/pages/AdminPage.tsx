import { useState, type FormEvent } from "react";
import { BusFront, IndianRupee, Plus, Ticket, Trash2, Users } from "lucide-react";
import { useApp } from "../context/AppContext";
import { CITIES, getSeatsForTrip } from "../data/mockData";
import type { BusTrip } from "../types";

type AdminTab = "dashboard" | "buses" | "routes" | "seats" | "bookings" | "users";

export function AdminPage() {
  const {
    users,
    toggleUserStatus,
    routes,
    addRoute,
    deleteRoute,
    trips,
    addTrip,
    toggleTripActive,
    deleteTrip,
    bookings,
    cancelBooking,
  } = useApp();

  const [tab, setTab] = useState<AdminTab>("dashboard");

  // Add Bus / Schedule form state
  const [operator, setOperator] = useState("");
  const [busName, setBusName] = useState("");
  const [busType, setBusType] = useState<BusTrip["busType"]>("AC Sleeper");
  const [from, setFrom] = useState("Pune");
  const [to, setTo] = useState("Mumbai");
  const [departureTime, setDepartureTime] = useState("08:00 AM");
  const [fare, setFare] = useState("600");

  // Add Route form state
  const [routeFrom, setRouteFrom] = useState("Pune");
  const [routeTo, setRouteTo] = useState("Nagpur");
  const [distanceKm, setDistanceKm] = useState("700");
  const [routeDuration, setRouteDuration] = useState("11h 00m");

  // Seats inspector state
  const [selectedTripId, setSelectedTripId] = useState<number>(() => trips[0]?.id ?? 1);

  // Bookings & Users filters
  const [bookingSearch, setBookingSearch] = useState("");
  const [bookingStatus, setBookingStatus] = useState<"ALL" | "CONFIRMED" | "CANCELLED">("ALL");
  const [userSearch, setUserSearch] = useState("");

  const confirmedBookings = bookings.filter((b) => b.status === "CONFIRMED");
  const totalRevenue = confirmedBookings.reduce((sum, b) => sum + b.totalFare, 0);

  function handleAddBus(e: FormEvent) {
    e.preventDefault();
    addTrip({
      operator: operator.trim(),
      busName: busName.trim() || `${operator.trim()} Coach`,
      busType,
      from,
      to,
      departureTime,
      arrivalTime: "01:00 PM",
      duration: "5h 00m",
      fare: Number(fare) || 500,
      rating: 4.5,
      totalSeats: 24,
      boardingPoints: [`${from} Central`, `${from} Bypass`],
      droppingPoints: [`${to} Central`, `${to} Station`],
      amenities: ["AC", "Charging Point"],
      active: true,
    });
    setOperator("");
    setBusName("");
  }

  function handleAddRoute(e: FormEvent) {
    e.preventDefault();
    addRoute({
      from: routeFrom.trim(),
      to: routeTo.trim(),
      distanceKm: Number(distanceKm) || 150,
      duration: routeDuration.trim() || "4h 00m",
      status: "ACTIVE",
    });
  }

  const filteredBookings = bookings.filter((b) => {
    if (bookingStatus !== "ALL" && b.status !== bookingStatus) return false;
    const term = bookingSearch.trim().toLowerCase();
    if (!term) return true;
    return (
      b.id.toLowerCase().includes(term) ||
      b.userName.toLowerCase().includes(term) ||
      b.trip.from.toLowerCase().includes(term) ||
      b.trip.to.toLowerCase().includes(term)
    );
  });

  const filteredUsers = users.filter((u) => {
    const term = userSearch.trim().toLowerCase();
    if (!term) return true;
    return (
      u.name.toLowerCase().includes(term) ||
      u.email.toLowerCase().includes(term) ||
      u.mobile.includes(term)
    );
  });

  const inspectedTrip = trips.find((t) => t.id === selectedTripId) ?? trips[0];
  const inspectedSeats = inspectedTrip ? getSeatsForTrip(inspectedTrip) : [];

  const tabs: { id: AdminTab; label: string }[] = [
    { id: "dashboard", label: "Dashboard" },
    { id: "buses", label: `Buses & Schedules (${trips.length})` },
    { id: "routes", label: `Routes (${routes.length})` },
    { id: "seats", label: "Seat Layout" },
    { id: "bookings", label: `All Bookings (${bookings.length})` },
    { id: "users", label: `Users (${users.length})` },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Admin Panel</h1>
        <p className="text-sm text-slate-500">
          Manage fleet, routes, seat layouts, all traveller bookings, and user accounts.
        </p>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
              tab === t.id
                ? "bg-teal-600 text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* 1. DASHBOARD */}
      {tab === "dashboard" && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <Users className="h-5 w-5 text-teal-600" />
              <p className="mt-3 text-2xl font-bold">{users.length}</p>
              <p className="text-xs text-slate-500">Registered Users</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <BusFront className="h-5 w-5 text-teal-600" />
              <p className="mt-3 text-2xl font-bold">{trips.length}</p>
              <p className="text-xs text-slate-500">Buses in Fleet</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <Ticket className="h-5 w-5 text-teal-600" />
              <p className="mt-3 text-2xl font-bold">{bookings.length}</p>
              <p className="text-xs text-slate-500">Total Bookings</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <IndianRupee className="h-5 w-5 text-teal-600" />
              <p className="mt-3 text-2xl font-bold text-teal-700">₹{totalRevenue}</p>
              <p className="text-xs text-slate-500">Confirmed Revenue</p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="mb-3 font-bold text-slate-900">Recent Bookings</h2>
            <div className="space-y-2 text-sm">
              {bookings.slice(0, 5).map((b) => (
                <div
                  key={b.id}
                  className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2 last:border-0"
                >
                  <div>
                    <span className="font-semibold">{b.id}</span> — {b.userName} ({b.trip.from} →{" "}
                    {b.trip.to})
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold">₹{b.totalFare}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                        b.status === "CONFIRMED"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-rose-100 text-rose-700"
                      }`}
                    >
                      {b.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. BUSES & SCHEDULES */}
      {tab === "buses" && (
        <div className="space-y-6">
          <form
            onSubmit={handleAddBus}
            className="grid gap-3 rounded-xl border border-slate-200 bg-white p-5 sm:grid-cols-4"
          >
            <h2 className="font-bold text-slate-900 sm:col-span-4">Add Bus & Schedule</h2>
            <input
              type="text"
              required
              placeholder="Operator (e.g. SRS Travels)"
              value={operator}
              onChange={(e) => setOperator(e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Bus Name (optional)"
              value={busName}
              onChange={(e) => setBusName(e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <select
              value={busType}
              onChange={(e) => setBusType(e.target.value as BusTrip["busType"])}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="AC Sleeper">AC Sleeper</option>
              <option value="AC Seater">AC Seater</option>
              <option value="Non-AC Sleeper">Non-AC Sleeper</option>
            </select>
            <input
              type="number"
              required
              min={100}
              placeholder="Fare (₹)"
              value={fare}
              onChange={(e) => setFare(e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <select
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              {CITIES.map((c) => (
                <option key={c} value={c}>
                  From: {c}
                </option>
              ))}
            </select>
            <select
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              {CITIES.map((c) => (
                <option key={c} value={c}>
                  To: {c}
                </option>
              ))}
            </select>
            <input
              type="text"
              required
              placeholder="Departure (e.g. 08:00 AM)"
              value={departureTime}
              onChange={(e) => setDepartureTime(e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="flex items-center justify-center gap-1 rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"
            >
              <Plus className="h-4 w-4" />
              Add Bus
            </button>
          </form>

          <div className="space-y-3">
            {trips.map((trip) => (
              <div
                key={trip.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-bold text-slate-900">{trip.operator}</p>
                    <span className="rounded bg-slate-100 px-2 py-0.5 text-xs">{trip.busType}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                        trip.active
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {trip.active ? "ACTIVE" : "INACTIVE"}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600">
                    {trip.from} → {trip.to} • {trip.departureTime} • ₹{trip.fare}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleTripActive(trip.id)}
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold hover:bg-slate-100"
                  >
                    {trip.active ? "Deactivate" : "Activate"}
                  </button>
                  <button
                    onClick={() => deleteTrip(trip.id)}
                    className="flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. ROUTES */}
      {tab === "routes" && (
        <div className="space-y-6">
          <form
            onSubmit={handleAddRoute}
            className="grid gap-3 rounded-xl border border-slate-200 bg-white p-5 sm:grid-cols-5"
          >
            <h2 className="font-bold text-slate-900 sm:col-span-5">Add Route</h2>
            <input
              type="text"
              required
              placeholder="From City"
              value={routeFrom}
              onChange={(e) => setRouteFrom(e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              required
              placeholder="To City"
              value={routeTo}
              onChange={(e) => setRouteTo(e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="number"
              required
              placeholder="Distance (km)"
              value={distanceKm}
              onChange={(e) => setDistanceKm(e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              required
              placeholder="Duration (e.g. 5h 00m)"
              value={routeDuration}
              onChange={(e) => setRouteDuration(e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="flex items-center justify-center gap-1 rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"
            >
              <Plus className="h-4 w-4" />
              Add Route
            </button>
          </form>

          <div className="space-y-3">
            {routes.map((r) => (
              <div
                key={r.id}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4"
              >
                <div>
                  <p className="font-bold text-slate-900">
                    {r.from} → {r.to}
                  </p>
                  <p className="text-xs text-slate-500">
                    {r.distanceKm} km • Est. {r.duration} • {r.status}
                  </p>
                </div>
                <button
                  onClick={() => deleteRoute(r.id)}
                  className="flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. SEAT LAYOUT INSPECTOR */}
      {tab === "seats" && inspectedTrip && (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-bold text-slate-900">Inspect Seat Layout</h2>
            <select
              value={inspectedTrip.id}
              onChange={(e) => setSelectedTripId(Number(e.target.value))}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              {trips.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.operator} ({t.from} → {t.to}, {t.departureTime})
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-4 text-xs font-semibold text-slate-600">
            <span>Total: {inspectedSeats.length}</span>
            <span className="text-emerald-700">
              Available: {inspectedSeats.filter((s) => !s.isBooked).length}
            </span>
            <span className="text-rose-700">
              Booked: {inspectedSeats.filter((s) => s.isBooked).length}
            </span>
          </div>

          <div className="grid max-w-md grid-cols-4 gap-2">
            {inspectedSeats.map((seat) => (
              <div
                key={seat.id}
                className={`rounded-lg border py-2 text-center text-xs font-semibold ${
                  seat.isBooked
                    ? "border-slate-200 bg-slate-200 text-slate-500"
                    : "border-emerald-300 bg-emerald-50 text-emerald-800"
                }`}
              >
                {seat.number}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. ALL BOOKINGS */}
      {tab === "bookings" && (
        <div className="space-y-4">
          <div className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-2">
            <input
              type="text"
              placeholder="Search by Booking ID, Customer, or City..."
              value={bookingSearch}
              onChange={(e) => setBookingSearch(e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <select
              value={bookingStatus}
              onChange={(e) => setBookingStatus(e.target.value as typeof bookingStatus)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="ALL">All Statuses</option>
              <option value="CONFIRMED">Confirmed</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>

          {filteredBookings.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
              No matching bookings found.
            </div>
          ) : (
            <div className="space-y-3">
              {filteredBookings.map((b) => (
                <div
                  key={b.id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900">{b.id}</span>
                      <span className="text-xs text-slate-500">by {b.userName}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                          b.status === "CONFIRMED"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-rose-100 text-rose-700"
                        }`}
                      >
                        {b.status}
                      </span>
                    </div>
                    <p className="text-sm text-slate-700">
                      {b.trip.operator} ({b.trip.from} → {b.trip.to}) • Seats: {b.seats.join(", ")}
                    </p>
                    <p className="text-xs text-slate-500">
                      Date: {b.journeyDate} • Total: ₹{b.totalFare} ({b.paymentMethod})
                    </p>
                  </div>

                  {b.status === "CONFIRMED" && (
                    <button
                      onClick={() => cancelBooking(b.id)}
                      className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                    >
                      Cancel Booking
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 6. USERS */}
      {tab === "users" && (
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <input
              type="text"
              placeholder="Search users by name, email, or mobile..."
              value={userSearch}
              onChange={(e) => setUserSearch(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="space-y-3">
            {filteredUsers.map((u) => (
              <div
                key={u.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900">{u.name}</span>
                    <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-semibold">
                      {u.role}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                        u.status === "ACTIVE"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-rose-100 text-rose-700"
                      }`}
                    >
                      {u.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    {u.email} • {u.mobile}
                  </p>
                </div>

                {u.role !== "ADMIN" && (
                  <button
                    onClick={() => toggleUserStatus(u.id)}
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold hover:bg-slate-100"
                  >
                    {u.status === "ACTIVE" ? "Deactivate" : "Activate"}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
