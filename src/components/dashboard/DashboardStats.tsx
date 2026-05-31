"use client";

import { packages } from "../../constants/packages";

export default function DashboardStats() {
  const totalTrips = packages.length;

  const totalBookings = 0;
  const totalReviews = 0;
  const totalRevenue = 0;

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

      <div className="rounded-xl bg-white p-6 shadow">
        <h3 className="text-gray-500">
          Total Trips
        </h3>

        <p className="mt-2 text-3xl font-bold">
          {totalTrips}
        </p>
      </div>

      <div className="rounded-xl bg-white p-6 shadow">
        <h3 className="text-gray-500">
          Active Bookings
        </h3>

        <p className="mt-2 text-3xl font-bold">
          {totalBookings}
        </p>
      </div>

      <div className="rounded-xl bg-white p-6 shadow">
        <h3 className="text-gray-500">
          Reviews
        </h3>

        <p className="mt-2 text-3xl font-bold">
          {totalReviews}
        </p>
      </div>

      <div className="rounded-xl bg-white p-6 shadow">
        <h3 className="text-gray-500">
          Revenue
        </h3>

        <p className="mt-2 text-3xl font-bold">
          ₹{totalRevenue}
        </p>
      </div>

    </div>
  );
}