# SmartBus (`frontend-simple`) — Chat & Project Summary

This document summarizes our conversation, the architecture decisions, and how the simplified React + React Router version (`frontend-simple`) works for interviews and local development.

---

## 1. Original Project vs. Simplified Version

### Original Project (`frontend_main`)
- **Tech Stack**: TanStack Start (SSR), TanStack Router (file-based routing with `_site`, `$busId`, `routeTree.gen.ts`), TanStack Query, Zustand, Axios, Tailwind CSS v4, shadcn/ui (Radix).
- **Flow**:
  1. **Customer**: Home (`/`) → Search (`/search`) → Seat Selection (`/booking/seat-selection`) with 5-minute seat lock → Passenger Details (`/booking/passenger-details`) → Review (`/booking/review`) → Payment (`/payment`) → Confirmation (`/booking/confirmation`) & Ticket (`/ticket/:bookingId`).
  2. **Auth**: Login/Register/Profile persisted in `localStorage` via Zustand (`useAppStore.ts`).
  3. **Admin (`/admin/*`)**: Dashboard, Buses, Routes, Schedules, Seats, Bookings, Users.

### Simplified Project (`frontend-simple`)
Built to be **beginner-friendly and easy to explain in interviews** without SSR or TanStack complexity:
- **Tech Stack**: React 19 + TypeScript + Vite
- **Routing**: React Router DOM v7 (`BrowserRouter`, `Routes`, `Route`, `Link`, `useNavigate`, `useParams`, `useSearchParams`, `Navigate`)
- **State & Persistence**: React Context API (`AppContext.tsx`) + `useState` + `localStorage`
- **Styling & Icons**: Tailwind CSS v4 + `lucide-react`

---

## 2. Folder Structure (`frontend-simple/src/`)

- `main.tsx` — Wraps `<App />` with `<BrowserRouter>` and `<AppProvider>`.
- `App.tsx` — Defines all public, protected customer, and admin routes in one place.
- `types.ts` — Clean TypeScript interfaces (`User`, `BusRoute`, `BusTrip`, `Seat`, `Passenger`, `Booking`).
- `data/mockData.ts` — Cities, popular routes, sample bus trips, 24-seat generator, initial users, routes, and sample bookings.
- `context/AppContext.tsx` — Central state for auth (`login`, `register`, `logout`), booking draft (`startBooking`, `setStopPoints`, `toggleSeat`, `savePassengers`, `confirmBooking`), and admin actions (`addTrip`, `toggleTripActive`, `deleteTrip`, `addRoute`, `deleteRoute`, `toggleUserStatus`, `cancelBooking`).
- `components/`
  - `Navbar.tsx` — Top navigation bar (shows `Admin` link only for `ADMIN` role).
  - `Footer.tsx` — Simple footer.
  - `ProtectedRoute.tsx` — Redirects unauthenticated users to `/login`; supports `adminOnly` for `/admin`.
- `pages/`
  - `HomePage.tsx` — Search form (`From`, `To`, `Date`) and popular routes.
  - `SearchPage.tsx` — Filters active bus trips by route and lets users select seats.
  - `SeatsPage.tsx` — Interactive 24-seat grid, boarding/dropping point selectors, and fare summary (Base + 5% GST).
  - `PassengersPage.tsx` — Passenger form for each selected seat (protected).
  - `PaymentPage.tsx` — Simulated UPI / Card / NetBanking checkout that confirms booking (protected).
  - `TicketPage.tsx` — Printable e-ticket with booking details and status (protected).
  - `MyBookingsPage.tsx` — Shows **only the logged-in user's bookings** (`userId === user.id`) with view/cancel actions (protected).
  - `LoginPage.tsx` & `RegisterPage.tsx` — Authentication with 1-click demo credential buttons.
  - `AdminPage.tsx` — Full Admin panel (`adminOnly`) with 6 tabs:
    1. **Dashboard**: Users, Buses, Total Bookings, Confirmed Revenue, Recent Bookings.
    2. **Buses & Schedules**: Add bus trips, toggle Active/Inactive, delete buses.
    3. **Routes**: View, add, and delete routes (`from`, `to`, `distanceKm`, `duration`).
    4. **Seat Layout**: Inspect Available vs. Booked seats for any bus trip.
    5. **All Bookings**: Search & filter bookings across all travellers and cancel bookings.
    6. **Users**: Search registered users and toggle `ACTIVE` / `INACTIVE` status.

---

## 3. Demo Credentials

- **Traveller (User)**: `traveller@smartbus.in` / `user123`
- **Admin**: `admin@smartbus.in` / `admin123`

---

## 4. Key Fixes Made During Development

1. **TypeScript Build (`tsconfig.json`)**: Added `"types": ["vite/client"]` so `tsc -b` does not look for `@types/node` in parent directories.
2. **`.gitignore`**: Added standard ignores (`node_modules`, `dist`, logs, `.env*`, editor files).
3. **Demo Admin Login**: Updated `AppContext.tsx` initialization so `DEMO_USER` and `DEMO_ADMIN` are always merged into `usersDb` even if `localStorage` already has older saved users.
4. **User vs. Admin Ticket Isolation**: Added `userId`, `userName`, and `userEmail` to `Booking` so `MyBookingsPage.tsx` only displays the current user's tickets, while `AdminPage.tsx` displays all travellers' bookings.

---

## 5. How to Run Locally

```powershell
cd frontend-simple
npm install
npm run dev
```

To create a production build:

```powershell
npm run build
```
