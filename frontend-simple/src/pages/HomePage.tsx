import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, MapPin, Search, ShieldCheck, Ticket } from "lucide-react";
import { CITIES, POPULAR_ROUTES, getTodayDate } from "../data/mockData";

export function HomePage() {
  const navigate = useNavigate();
  const [from, setFrom] = useState("Pune");
  const [to, setTo] = useState("Mumbai");
  const [date, setDate] = useState(getTodayDate());

  function handleSearch(e: FormEvent) {
    e.preventDefault();
    navigate(`/search?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${date}`);
  }

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-10">
      {/* Hero + Search Box */}
      <section className="rounded-2xl bg-gradient-to-br from-teal-700 to-slate-900 p-8 text-white shadow-lg">
        <h1 className="text-3xl font-bold sm:text-4xl">Book Bus Tickets Easily</h1>
        <p className="mt-2 max-w-xl text-sm text-teal-100">
          Search routes, pick your seats, and get your instant e-ticket with SmartBus.
        </p>

        <form
          onSubmit={handleSearch}
          className="mt-6 grid gap-3 rounded-xl bg-white p-4 text-slate-900 sm:grid-cols-4"
        >
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500">From</label>
            <select
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              {CITIES.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500">To</label>
            <select
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              {CITIES.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500">Journey Date</label>
            <input
              type="date"
              value={date}
              min={getTodayDate()}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              required
            />
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"
            >
              <Search className="h-4 w-4" />
              Search Buses
            </button>
          </div>
        </form>
      </section>

      {/* Popular Routes */}
      <section>
        <h2 className="mb-4 text-xl font-bold text-slate-800">Popular Routes</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {POPULAR_ROUTES.map((route) => (
            <button
              key={`${route.from}-${route.to}`}
              onClick={() =>
                navigate(
                  `/search?from=${encodeURIComponent(route.from)}&to=${encodeURIComponent(route.to)}&date=${date}`,
                )
              }
              className="rounded-xl border border-slate-200 bg-white p-4 text-left transition hover:border-teal-500 hover:shadow-sm"
            >
              <div className="flex items-center gap-1.5 font-semibold text-slate-800">
                <span>{route.from}</span>
                <ArrowRight className="h-4 w-4 text-teal-600" />
                <span>{route.to}</span>
              </div>
              <p className="mt-1 text-xs text-slate-500">Duration: {route.duration}</p>
              <p className="mt-2 text-sm font-bold text-teal-700">From ₹{route.price}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Simple Features */}
      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <MapPin className="h-6 w-6 text-teal-600" />
          <h3 className="mt-2 font-semibold">Live Seat Selection</h3>
          <p className="mt-1 text-xs text-slate-500">
            Choose your preferred seat and boarding/dropping points.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <ShieldCheck className="h-6 w-6 text-teal-600" />
          <h3 className="mt-2 font-semibold">Quick Checkout</h3>
          <p className="mt-1 text-xs text-slate-500">
            Pay with UPI, Card, or Net Banking in seconds.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <Ticket className="h-6 w-6 text-teal-600" />
          <h3 className="mt-2 font-semibold">Instant E-Ticket</h3>
          <p className="mt-1 text-xs text-slate-500">
            Download, print, or cancel your ticket anytime from My Bookings.
          </p>
        </div>
      </section>
    </div>
  );
}
