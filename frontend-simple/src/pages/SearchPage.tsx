import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowRight, Clock, Star } from "lucide-react";
import { getTodayDate } from "../data/mockData";
import { useApp } from "../context/AppContext";

export function SearchPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { trips, startBooking } = useApp();

  const from = params.get("from") || "";
  const to = params.get("to") || "";
  const date = params.get("date") || getTodayDate();

  const matchingTrips = trips.filter((trip) => {
    if (!trip.active) return false;
    const matchFrom = !from || trip.from.toLowerCase() === from.toLowerCase();
    const matchTo = !to || trip.to.toLowerCase() === to.toLowerCase();
    return matchFrom && matchTo;
  });

  function handleSelectBus(tripId: number) {
    const trip = trips.find((t) => t.id === tripId);
    if (!trip) return;
    startBooking(trip, date);
    navigate(`/seats/${trip.id}`);
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {from && to ? `${from} to ${to}` : "All Available Buses"}
          </h1>
          <p className="text-sm text-slate-500">
            Journey Date: {date} • {matchingTrips.length} bus(es) found
          </p>
        </div>
        <button
          onClick={() => navigate("/")}
          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium hover:bg-slate-100"
        >
          Modify Search
        </button>
      </div>

      {matchingTrips.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-lg font-semibold text-slate-800">No buses found for this route</p>
          <p className="mt-1 text-sm text-slate-500">
            Try searching Pune → Mumbai, Pune → Bangalore, or Mumbai → Goa.
          </p>
          <button
            onClick={() => navigate("/search")}
            className="mt-4 rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"
          >
            Show All Buses
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {matchingTrips.map((trip) => (
            <div
              key={trip.id}
              className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold text-slate-900">{trip.operator}</h2>
                  <span className="rounded bg-teal-50 px-2 py-0.5 text-xs font-medium text-teal-700">
                    {trip.busType}
                  </span>
                </div>
                <p className="text-xs text-slate-500">{trip.busName}</p>

                <div className="flex items-center gap-3 pt-2 text-sm font-semibold text-slate-800">
                  <span>{trip.departureTime}</span>
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                  <span>{trip.arrivalTime}</span>
                  <span className="flex items-center gap-1 text-xs font-normal text-slate-500">
                    <Clock className="h-3.5 w-3.5" />
                    {trip.duration}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {trip.amenities.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-600"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-3 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
                <div className="text-right">
                  <div className="flex items-center justify-end gap-1 text-xs font-medium text-amber-600">
                    <Star className="h-3.5 w-3.5 fill-amber-500" />
                    {trip.rating}
                  </div>
                  <p className="text-xl font-bold text-slate-900">₹{trip.fare}</p>
                </div>

                <button
                  onClick={() => handleSelectBus(trip.id)}
                  className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"
                >
                  Select Seats
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
