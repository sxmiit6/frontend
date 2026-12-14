import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import type { Passenger } from "../types";

export function PassengersPage() {
  const navigate = useNavigate();
  const { draft, savePassengers } = useApp();

  const [passengers, setPassengers] = useState<Passenger[]>(() =>
    draft.selectedSeats.map((seat, idx) => {
      const existing = draft.passengers[idx];
      return (
        existing ?? {
          seatNumber: seat.number,
          name: "",
          age: "",
          gender: "Male",
        }
      );
    }),
  );

  if (!draft.trip || draft.selectedSeats.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-center">
        <p className="text-lg font-semibold">No seats selected yet.</p>
        <button
          onClick={() => navigate("/search")}
          className="mt-4 rounded-lg bg-teal-600 px-4 py-2 text-sm text-white"
        >
          Search Buses
        </button>
      </div>
    );
  }

  function updateField(index: number, field: keyof Passenger, value: string) {
    setPassengers((prev) =>
      prev.map((p, i) => (i === index ? { ...p, [field]: value } : p)),
    );
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    savePassengers(passengers);
    navigate("/payment");
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-900">Passenger Details</h1>
      <p className="mb-6 text-sm text-slate-500">
        {draft.trip.operator} • {draft.trip.from} → {draft.trip.to}
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {passengers.map((p, index) => (
          <div key={p.seatNumber} className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="mb-3 text-sm font-bold text-teal-700">Seat {p.seatNumber}</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-500">Full Name</label>
                <input
                  type="text"
                  required
                  value={p.name}
                  onChange={(e) => updateField(index, "name", e.target.value)}
                  placeholder="Enter passenger name"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-500">Age</label>
                <input
                  type="number"
                  required
                  min={1}
                  max={100}
                  value={p.age}
                  onChange={(e) => updateField(index, "age", e.target.value)}
                  placeholder="Age"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-500">Gender</label>
                <select
                  value={p.gender}
                  onChange={(e) => updateField(index, "gender", e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
          </div>
        ))}

        <div className="flex justify-between pt-2">
          <button
            type="button"
            onClick={() => navigate(`/seats/${draft.trip?.id}`)}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium"
          >
            Back to Seats
          </button>
          <button
            type="submit"
            className="rounded-lg bg-teal-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"
          >
            Proceed to Payment
          </button>
        </div>
      </form>
    </div>
  );
}
