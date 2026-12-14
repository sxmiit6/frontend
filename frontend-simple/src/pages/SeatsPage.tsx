import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { BUS_TRIPS, getSeatsForTrip, getTodayDate } from "../data/mockData";
import { useApp } from "../context/AppContext";

export function SeatsPage() {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const { draft, startBooking, setStopPoints, toggleSeat } = useApp();

  const trip = BUS_TRIPS.find((t) => t.id === Number(tripId));

  useEffect(() => {
    if (trip && (!draft.trip || draft.trip.id !== trip.id)) {
      startBooking(trip, getTodayDate());
    }
  }, [trip, draft.trip, startBooking]);

  if (!trip) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-center">
        <p className="text-lg font-semibold">Bus not found.</p>
        <button
          onClick={() => navigate("/search")}
          className="mt-4 rounded-lg bg-teal-600 px-4 py-2 text-sm text-white"
        >
          Back to Search
        </button>
      </div>
    );
  }

  const seats = getSeatsForTrip(trip);
  const baseFare = draft.selectedSeats.reduce((sum, s) => sum + s.price, 0);
  const taxes = Math.round(baseFare * 0.05);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">
          Select Seats — {trip.operator}
        </h1>
        <p className="text-sm text-slate-500">
          {trip.from} → {trip.to} • {trip.departureTime} • {draft.journeyDate}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Seat Map */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-2">
          <div className="mb-4 flex flex-wrap gap-4 text-xs text-slate-600">
            <span className="flex items-center gap-1.5">
              <span className="h-4 w-4 rounded border border-slate-300 bg-white" /> Available
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-4 w-4 rounded bg-teal-600" /> Selected
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-4 w-4 rounded bg-slate-200" /> Booked
            </span>
          </div>

          <div className="grid grid-cols-4 gap-3">
            {seats.map((seat) => {
              const isSelected = draft.selectedSeats.some((s) => s.id === seat.id);
              return (
                <button
                  key={seat.id}
                  disabled={seat.isBooked}
                  onClick={() => toggleSeat(seat)}
                  className={`rounded-lg border py-3 text-sm font-semibold transition ${
                    seat.isBooked
                      ? "cursor-not-allowed border-slate-200 bg-slate-200 text-slate-400"
                      : isSelected
                        ? "border-teal-600 bg-teal-600 text-white"
                        : "border-slate-300 bg-white text-slate-700 hover:border-teal-500"
                  }`}
                >
                  {seat.number}
                </button>
              );
            })}
          </div>
        </div>

        {/* Summary & Points */}
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">Trip Summary</h2>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500">
              Boarding Point
            </label>
            <select
              value={draft.boardingPoint}
              onChange={(e) => setStopPoints(e.target.value, draft.droppingPoint)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              {trip.boardingPoints.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500">
              Dropping Point
            </label>
            <select
              value={draft.droppingPoint}
              onChange={(e) => setStopPoints(draft.boardingPoint, e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              {trip.droppingPoints.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1 border-t border-slate-200 pt-3 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-600">Selected Seats</span>
              <span className="font-semibold">
                {draft.selectedSeats.length > 0
                  ? draft.selectedSeats.map((s) => s.number).join(", ")
                  : "None"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Base Fare</span>
              <span>₹{baseFare}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">GST (5%)</span>
              <span>₹{taxes}</span>
            </div>
            <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-bold">
              <span>Total</span>
              <span className="text-teal-700">₹{baseFare + taxes}</span>
            </div>
          </div>

          <button
            disabled={draft.selectedSeats.length === 0}
            onClick={() => navigate("/passengers")}
            className="w-full rounded-lg bg-teal-600 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            Continue to Passengers
          </button>
        </div>
      </div>
    </div>
  );
}
