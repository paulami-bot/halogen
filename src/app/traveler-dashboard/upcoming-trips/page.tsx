"use client";

import { useEffect, useState } from "react";

export default function UpcomingTripsPage() {
  const [trips, setTrips] = useState<any[]>([]);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      window.location.href = "/login";
      return;
    }

    const user = JSON.parse(storedUser);

    fetch(`/api/my-bookings?travelerId=${user.id}`)
      .then((res) => res.json())
      .then((data) => {
        const approvedTrips = data.filter(
          (booking: any) =>
            booking.status === "APPROVED"
        );

        setTrips(approvedTrips);
      });
  }, []);

  return (
    <>
      <div
        className="px-8 py-12 text-white"
        style={{
          background:
            "linear-gradient(90deg, #020617 0%, #0F172A 25%, #1E3A5F 70%, #334155 100%)",
        }}
      >
        <h1 className="text-4xl font-bold">
          Upcoming Trips
        </h1>

        <p className="mt-3 text-slate-300">
          Your approved travel experiences.
        </p>
      </div>

      <div className="p-8">
        {trips.length === 0 ? (
          <div className="rounded-3xl bg-white p-8 shadow-xl">
            No approved trips yet.
          </div>
        ) : (
          <div className="grid gap-6">
            {trips.map((booking) => (
              <div
                key={booking.id}
                className="rounded-3xl bg-white p-6 shadow-xl"
              >
                <h2 className="text-2xl font-bold">
                  {booking.trip.title}
                </h2>

                <p className="mt-2 text-slate-600">
                  📍 {booking.trip.destination}
                </p>

                <p className="mt-4">
                  {booking.trip.month}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}