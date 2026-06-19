"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import DashboardSidebar from "../../../components/dashboard/DashboardSidebar";

export default function MyTripsPage() {
  const [trips, setTrips] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      window.location.href = "/login";
      return;
    }

    const user = JSON.parse(storedUser);

    const fetchTrips = async () => {
      try {
        const res = await fetch("/api/trips");
        const data = await res.json();

        if (!Array.isArray(data)) {
          console.error("Expected array but received:", data);
          setTrips([]);
          setLoading(false);
          return;
        }

        const myTrips = data.filter(
          (trip: any) => trip.hostId === user.id
        );

        setTrips(myTrips);
      } catch (error) {
        console.error("Failed to fetch trips:", error);
        setTrips([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTrips();
  }, []);

  const handleDeleteTrip = async (tripId: string) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this trip?"
  );

  if (!confirmed) return;

  try {
    const res = await fetch(`/api/trips/${tripId}`, {
      method: "DELETE",
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error || "Failed to delete trip");
      return;
    }

    setTrips((prev) =>
      prev.filter((trip) => trip.id !== tripId)
    );

    alert("Trip deleted successfully");
  } catch (error) {
    console.error(error);
    alert("Failed to delete trip");
  }
};
const totalTrips = trips.length;

  return (
    <main className="flex min-h-screen bg-slate-100">
      <DashboardSidebar />

      <section className="flex-1">
        {/* HERO */}
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-700 px-6 py-12 text-white md:px-10">
          <div className="max-w-6xl">
  <Link
    href="/host-dashboard"
    className="mb-6 inline-block text-blue-300 hover:text-blue-200"
  >
    ← Back to Dashboard
  </Link>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-300">
              ROAM_mate Host Portal
            </p>

            <h1 className="mb-4 text-4xl font-bold md:text-5xl">
              My Trips
            </h1>

            <p className="max-w-2xl text-slate-300">
              Manage your travel experiences, monitor upcoming departures,
              and build your trusted host reputation.
            </p>
          </div>
        </div>

        <div className="p-6 md:p-10">
          {/* STATS */}
          <div className="mb-8 grid gap-6 md:grid-cols-4">
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="text-sm text-slate-500">
                Total Trips
              </p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                {totalTrips}
              </h2>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="text-sm text-slate-500">
                Active Trips
              </p>
              <h2 className="mt-2 text-3xl font-bold text-green-600">
                {totalTrips}
              </h2>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="text-sm text-slate-500">
                Verified Host
              </p>
              <h2 className="mt-2 text-3xl font-bold text-blue-600">
                ✓
              </h2>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="text-sm text-slate-500">
                Community Score
              </p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                --
              </h2>
            </div>
          </div>

          {/* CONTENT */}
          {loading ? (
            <div className="rounded-2xl bg-white p-8 shadow-sm">
              Loading trips...
            </div>
          ) : trips.length === 0 ? (
            <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
              <h2 className="mb-3 text-2xl font-bold text-slate-900">
                No Trips Yet
              </h2>

              <p className="text-slate-500">
                Create your first travel experience and start building
                your trusted travel community.
              </p>
            </div>
          ) : (
            <div className="grid gap-6">
              {trips.map((trip) => (
                <div
                  key={trip.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
                >
                  <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex-1">
                      <div className="mb-3 flex flex-wrap items-center gap-3">
                        <h2 className="text-2xl font-bold text-slate-900">
                          {trip.title}
                        </h2>

                        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                          ACTIVE
                        </span>
                      </div>

                      <p className="mb-4 text-slate-600">
                        {trip.destination}
                      </p>

                      <div className="grid gap-4 text-sm text-slate-600 md:grid-cols-4">
                        <div>
                          <p className="font-medium text-slate-900">
                            Month
                          </p>
                          <p>{trip.month}</p>
                        </div>

                        <div>
                          <p className="font-medium text-slate-900">
                            Duration
                          </p>
                          <p>{trip.duration}</p>
                        </div>

                        <div>
                          <p className="font-medium text-slate-900">
                            Price
                          </p>
                          <p>₹{trip.price}</p>
                        </div>

                        <div>
                          <p className="font-medium text-slate-900">
                            Seats
                          </p>
                          <p>
                            {trip.maxGroupSize ||
                              trip.seats ||
                              "N/A"}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <button className="rounded-xl border border-slate-300 px-5 py-2 font-medium text-slate-700 transition hover:bg-slate-100">
                        View Details
                      </button>

                      <button
  onClick={() =>
    (window.location.href = `/host-dashboard/edit-trip/${trip.id}`)
  }
  className="rounded-xl bg-blue-600 px-5 py-2 font-medium text-white transition hover:bg-blue-700"
>
  Edit
</button>

                      <button
  onClick={() => handleDeleteTrip(trip.id)}
  className="rounded-xl bg-red-600 px-5 py-2 font-medium text-white transition hover:bg-red-700"
>
  Delete
</button>
                    </div>
                  </div>

                  {trip.description && (
                    <div className="mt-6 border-t pt-4">
                      <p className="line-clamp-2 text-slate-600">
                        {trip.description}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}