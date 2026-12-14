import { Bus, LogOut, Shield, Ticket, User } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

export function Navbar() {
  const { user, logout } = useApp();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <header className="no-print border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 text-lg font-bold text-teal-700">
          <Bus className="h-6 w-6" />
          <span>SmartBus</span>
        </Link>

        <nav className="flex items-center gap-4 text-sm font-medium">
          <Link to="/search" className="text-slate-600 hover:text-teal-700">
            Search Buses
          </Link>

          {user ? (
            <>
              {user.role === "ADMIN" && (
                <Link
                  to="/admin"
                  className="flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1 text-amber-800 hover:bg-amber-100"
                >
                  <Shield className="h-4 w-4" />
                  Admin
                </Link>
              )}
              <Link
                to="/my-bookings"
                className="flex items-center gap-1 text-slate-600 hover:text-teal-700"
              >
                <Ticket className="h-4 w-4" />
                My Bookings
              </Link>
              <span className="hidden items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-slate-700 sm:flex">
                <User className="h-3.5 w-3.5" />
                {user.name.split(" ")[0]}
              </span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-slate-700 hover:bg-slate-100"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-slate-600 hover:text-teal-700">
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-lg bg-teal-600 px-3 py-1.5 text-white hover:bg-teal-700"
              >
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
