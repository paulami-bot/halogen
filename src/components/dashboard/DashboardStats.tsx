"use client";

import { packages } from "../../constants/packages";

export default function DashboardStats() {
  const totalTrips = packages.length;

  const totalBookings = 0;
  const totalReviews = 0;
  const totalRevenue = 0;

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl transition hover:-translate-y-1 hover:shadow-2xl">
        <div className="mb-4 text-3xl">✈️</div>

        <h3 className="text-sm font-medium text-slate-500">
          Total Trips
        </h3>

        <p className="mt-2 text-4xl font-extrabold text-slate-900">
          {totalTrips}
        </p>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl transition hover:-translate-y-1 hover:shadow-2xl">
        <div className="mb-4 text-3xl">📋</div>

        <h3 className="text-sm font-medium text-slate-500">
          Active Bookings
        </h3>

        <p className="mt-2 text-4xl font-extrabold text-slate-900">
          {totalBookings}
        </p>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl transition hover:-translate-y-1 hover:shadow-2xl">
        <div className="mb-4 text-3xl">⭐</div>

        <h3 className="text-sm font-medium text-slate-500">
          Reviews
        </h3>

        <p className="mt-2 text-4xl font-extrabold text-slate-900">
          {totalReviews}
        </p>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl transition hover:-translate-y-1 hover:shadow-2xl">
        <div className="mb-4 text-3xl">💰</div>

        <h3 className="text-sm font-medium text-slate-500">
          Revenue
        </h3>

        <p className="mt-2 text-4xl font-extrabold text-green-600">
          ₹{totalRevenue}
        </p>
      </div>

    </div>
  );
}