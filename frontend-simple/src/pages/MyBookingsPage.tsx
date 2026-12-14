import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

export function MyBookingsPage() {
  const { user, bookings, cancelBooking } = useApp();

  // Only show bookings belonging to the currently logged-in user
  const myBookings = bookings.filter((b) => b.userId === user?.id);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold text-slate-900">My Bookings</h1>

      {myBookings.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-lg font-semibold text-slate-800">No bookings yet</p>
          <p className="mt-1 text-sm text-slate-500">
            Search for a bus and book your first trip!
          </p>
          <Link
            to="/search"
            className="mt-4 inline-block rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"
          >
            Search Buses
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {myBookings.map((booking) => (
            <div
              key={booking.id}
              className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-900">{booking.id}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      booking.status === "CONFIRMED"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-rose-100 text-rose-700"
                    }`}
                  >
                    {booking.status}
                  </span>
                </div>
                <p className="font-semibold text-slate-800">
                  {booking.trip.operator} — {booking.trip.from} → {booking.trip.to}
                </p>
                <p className="text-xs text-slate-500">
                  Date: {booking.journeyDate} • Seats: {booking.seats.join(", ")} • Total: ₹
                  {booking.totalFare}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  to={`/ticket/${booking.id}`}
                  className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium hover:bg-slate-100"
                >
                  View Ticket
                </Link>
                {booking.status === "CONFIRMED" && (
                  <button
                    onClick={() => cancelBooking(booking.id)}
                    className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-sm font-medium text-rose-700 hover:bg-rose-100"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
