"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import DashboardSidebar from "../../../components/dashboard/DashboardSidebar";

export default function BookingsPage() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadBookings = async () => {
    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      window.location.href = "/login";
      return;
    }

    const user = JSON.parse(storedUser);

    const res = await fetch(
      `/api/host-bookings?hostId=${user.id}`
    );

    const data = await res.json();

    setBookings(data);
    setLoading(false);
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const updateStatus = async (
    bookingId: string,
    status: string
  ) => {
    try {
      const res = await fetch(
        `/api/bookings/${bookingId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status,
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data.error);
        return;
      }

      await loadBookings();

      alert(`Booking ${status.toLowerCase()}`);
    } catch (error) {
      console.error(error);

      alert("Failed to update booking");
    }
  };

  return (
    <main className="flex min-h-screen bg-slate-100">
      <DashboardSidebar />

      <section className="flex-1">
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-700 px-8 py-12 text-white">
  <Link
    href="/host-dashboard"
    className="mb-6 inline-block text-blue-300 hover:text-blue-200"
  >
    ← Back to Dashboard
  </Link>

  <h1 className="text-4xl font-bold">
    Booking Requests
  </h1>

  <p className="mt-3 text-slate-300">
    Review and manage traveler requests.
  </p>
</div>

        <div className="p-8">
          {loading ? (
            <div className="rounded-2xl bg-white p-8 shadow">
              Loading...
            </div>
          ) : bookings.length === 0 ? (
            <div className="rounded-2xl bg-white p-8 shadow">
              No booking requests yet.
            </div>
          ) : (
            <div className="space-y-6">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="rounded-2xl bg-white p-6 shadow"
                >
                  <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <h2 className="text-xl font-bold">
                        {booking.trip.title}
                      </h2>

                      <p className="mt-2 text-slate-600">
                        Traveler:{" "}
                        {booking.traveler.name}
                      </p>

                      <p className="text-slate-600">
                        Email:{" "}
                        {booking.traveler.email}
                      </p>

                      <p className="mt-2">
                        Status:{" "}
                        <span className="font-semibold">
                          {booking.status}
                        </span>
                      </p>
                    </div>

                    {booking.status === "PENDING" && (
                      <div className="flex gap-3">
                        <button
                          onClick={() =>
                            updateStatus(
                              booking.id,
                              "APPROVED"
                            )
                          }
                          className="rounded-xl bg-green-600 px-5 py-3 font-semibold text-white"
                        >
                          Approve
                        </button>

                        <button
                          onClick={() =>
                            updateStatus(
                              booking.id,
                              "REJECTED"
                            )
                          }
                          className="rounded-xl bg-red-600 px-5 py-3 font-semibold text-white"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}