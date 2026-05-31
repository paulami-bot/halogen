"use client";

import { useEffect, useState } from "react";
import DashboardSidebar from "../../../components/dashboard/DashboardSidebar";

export default function MyTripsPage() {
  const [trips, setTrips] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/trips")
      .then((res) => res.json())
      .then((data) => setTrips(data));
  }, []);

  return (
    <main className="flex min-h-screen bg-gray-100">
      <DashboardSidebar />

      <section className="flex-1 p-8">
        <h1 className="mb-8 text-4xl font-bold">
          My Trips
        </h1>

        <div className="grid gap-6">

          {trips.length === 0 && (
            <div className="rounded-xl bg-white p-6 shadow">
              No trips created yet.
            </div>
          )}

          {trips.map((trip) => (
            <div
              key={trip.id}
              className="rounded-xl bg-white p-6 shadow"
            >
              <h2 className="text-xl font-semibold">
                {trip.title}
              </h2>

              <p>{trip.destination}</p>

              <p>₹{trip.price}</p>
            </div>
          ))}

        </div>
      </section>
    </main>
  );
}