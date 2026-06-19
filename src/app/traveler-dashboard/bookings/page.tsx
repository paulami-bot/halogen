"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function TravelerBookingsPage() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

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
        setBookings(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  const getStatusColor = (status: string) => {
    if (status === "APPROVED") {
      return "bg-green-100 text-green-700";
    }

    if (status === "REJECTED") {
      return "bg-red-100 text-red-700";
    }

    return "bg-yellow-100 text-yellow-700";
  };

  return (
    <>
      <div
        className="px-8 py-12 text-white"
        style={{
          background:
            "linear-gradient(90deg, #020617 0%, #0F172A 25%, #1E3A5F 70%, #334155 100%)",
        }}
      >
        <Link
  href="/traveler-dashboard"
  className="mb-6 inline-block text-blue-300 hover:text-blue-200"
>
  ← Back to Dashboard
</Link>
        <h1 className="text-4xl font-bold">
          My Bookings
        </h1>

        <p className="mt-3 text-slate-300">
          Track every travel request and approval.
        </p>
      </div>

      <div className="p-8">
        {loading ? (
          <div className="rounded-3xl bg-white p-8 shadow-xl">
            Loading bookings...
          </div>
        ) : bookings.length === 0 ? (
          <div className="rounded-3xl bg-white p-8 shadow-xl">
            No bookings found.
          </div>
        ) : (
          <div className="space-y-6">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="rounded-3xl bg-white p-6 shadow-xl"
              >
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">
                      {booking.trip.title}
                    </h2>

                    <p className="mt-2 text-slate-600">
                      📍 {booking.trip.destination}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-6">
                      <div>
                        <p className="text-xs text-slate-500">
                          Month
                        </p>

                        <p className="font-medium">
                          {booking.trip.month}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-slate-500">
                          Duration
                        </p>

                        <p className="font-medium">
                          {booking.trip.duration}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-slate-500">
                          Price
                        </p>

                        <p className="font-medium">
                          ₹{booking.trip.price}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <span
                      className={`rounded-full px-4 py-2 text-sm font-semibold ${getStatusColor(
                        booking.status
                      )}`}
                    >
                      {booking.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}