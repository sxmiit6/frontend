import { Link, useParams } from "react-router-dom";
import { CheckCircle2, Printer } from "lucide-react";
import { useApp } from "../context/AppContext";

export function TicketPage() {
  const { bookingId } = useParams();
  const { bookings } = useApp();

  const booking = bookings.find((b) => b.id === bookingId);

  if (!booking) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 text-center">
        <p className="text-lg font-semibold">Ticket not found.</p>
        <Link
          to="/my-bookings"
          className="mt-4 inline-block rounded-lg bg-teal-600 px-4 py-2 text-sm text-white"
        >
          Go to My Bookings
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <div className="flex items-center gap-2 text-teal-700">
            <CheckCircle2 className="h-6 w-6" />
            <div>
              <h1 className="text-xl font-bold text-slate-900">E-Ticket</h1>
              <p className="text-xs text-slate-500">Booking ID: {booking.id}</p>
            </div>
          </div>
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${
              booking.status === "CONFIRMED"
                ? "bg-emerald-100 text-emerald-700"
                : "bg-rose-100 text-rose-700"
            }`}
          >
            {booking.status}
          </span>
        </div>

        <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <p className="text-xs text-slate-500">Operator</p>
            <p className="font-semibold">{booking.trip.operator}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Route</p>
            <p className="font-semibold">
              {booking.trip.from} → {booking.trip.to}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Journey Date & Time</p>
            <p className="font-semibold">
              {booking.journeyDate} • {booking.trip.departureTime}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Seats</p>
            <p className="font-semibold">{booking.seats.join(", ")}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Boarding Point</p>
            <p className="font-semibold">{booking.boardingPoint}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Dropping Point</p>
            <p className="font-semibold">{booking.droppingPoint}</p>
          </div>
        </div>

        <div className="mt-5 border-t border-slate-200 pt-4">
          <h2 className="mb-2 text-sm font-bold text-slate-800">Passengers</h2>
          <div className="space-y-1 text-sm">
            {booking.passengers.map((p) => (
              <div key={p.seatNumber} className="flex justify-between text-slate-700">
                <span>
                  {p.name} ({p.age} yrs, {p.gender})
                </span>
                <span className="font-semibold">Seat {p.seatNumber}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4 text-sm font-bold">
          <span>Total Paid ({booking.paymentMethod})</span>
          <span className="text-lg text-teal-700">₹{booking.totalFare}</span>
        </div>
      </div>

      <div className="no-print mt-6 flex justify-between">
        <Link
          to="/my-bookings"
          className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium"
        >
          View All Bookings
        </Link>
        <button
          onClick={() => window.print()}
          className="flex items-center gap-2 rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"
        >
          <Printer className="h-4 w-4" />
          Print Ticket
        </button>
      </div>
    </div>
  );
}
