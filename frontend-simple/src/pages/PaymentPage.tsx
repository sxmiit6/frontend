import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import type { Booking } from "../types";

export function PaymentPage() {
  const navigate = useNavigate();
  const { draft, confirmBooking } = useApp();
  const [method, setMethod] = useState<Booking["paymentMethod"]>("UPI");

  if (!draft.trip || draft.selectedSeats.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-center">
        <p className="text-lg font-semibold">No active booking to pay for.</p>
        <button
          onClick={() => navigate("/search")}
          className="mt-4 rounded-lg bg-teal-600 px-4 py-2 text-sm text-white"
        >
          Search Buses
        </button>
      </div>
    );
  }

  const baseFare = draft.selectedSeats.reduce((sum, s) => sum + s.price, 0);
  const taxes = Math.round(baseFare * 0.05);
  const total = baseFare + taxes;

  function handlePay(e: FormEvent) {
    e.preventDefault();
    const booking = confirmBooking(method);
    navigate(`/ticket/${booking.id}`);
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold text-slate-900">Payment</h1>

      <div className="grid gap-6 sm:grid-cols-2">
        <form onSubmit={handlePay} className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="font-bold text-slate-900">Choose Payment Method</h2>

          {(["UPI", "Card", "NetBanking"] as const).map((item) => (
            <label
              key={item}
              className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 text-sm font-medium ${
                method === item ? "border-teal-600 bg-teal-50 text-teal-800" : "border-slate-200"
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                checked={method === item}
                onChange={() => setMethod(item)}
              />
              {item}
            </label>
          ))}

          <button
            type="submit"
            className="w-full rounded-lg bg-teal-600 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"
          >
            Pay ₹{total} & Confirm Booking
          </button>
        </form>

        <div className="space-y-2 rounded-xl border border-slate-200 bg-white p-6 text-sm">
          <h2 className="text-base font-bold text-slate-900">Booking Summary</h2>
          <p className="font-semibold text-slate-800">{draft.trip.operator}</p>
          <p className="text-slate-600">
            {draft.trip.from} → {draft.trip.to} ({draft.journeyDate})
          </p>
          <p className="text-slate-600">
            Boarding: {draft.boardingPoint} | Dropping: {draft.droppingPoint}
          </p>
          <p className="text-slate-600">
            Seats: {draft.selectedSeats.map((s) => s.number).join(", ")}
          </p>
          <div className="border-t border-slate-200 pt-3">
            <div className="flex justify-between">
              <span>Base Fare</span>
              <span>₹{baseFare}</span>
            </div>
            <div className="flex justify-between">
              <span>Taxes (5%)</span>
              <span>₹{taxes}</span>
            </div>
            <div className="mt-2 flex justify-between border-t border-slate-200 pt-2 text-base font-bold">
              <span>Total</span>
              <span className="text-teal-700">₹{total}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
