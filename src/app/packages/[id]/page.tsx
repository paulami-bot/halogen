"use client";

import { useEffect, useState } from "react";

export default function TripDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [trip, setTrip] = useState<any>(null);
  const [joining, setJoining] = useState(false);

  useEffect(() => {
    async function loadTrip() {
      const { id } = await params;

      const res = await fetch(`/api/trips/${id}`);
      const data = await res.json();

      setTrip(data);
    }

    loadTrip();
  }, [params]);

  const handleJoinRequest = async () => {
    try {
      const storedUser = localStorage.getItem("user");

      if (!storedUser) {
        alert("Please login first");
        return;
      }

      const user = JSON.parse(storedUser);

      setJoining(true);

      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          travelerId: user.id,
          tripId: trip.id,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Failed to submit booking request");
        return;
      }

      alert(
        "Booking request submitted successfully. Waiting for host approval."
      );
    } catch (error) {
      console.error(error);
      alert("Failed to submit booking request");
    } finally {
      setJoining(false);
    }
  };

  if (!trip) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="rounded-xl bg-white p-8 shadow">
          Loading trip details...
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-100 via-white to-white">
      <section
        className="text-white"
        style={{
          background:
            "linear-gradient(90deg, #020617 0%, #0F172A 25%, #1E3A5F 70%, #334155 100%)",
        }}
      >
        <div className="mx-auto max-w-7xl px-6 py-16">
          <p className="text-sm uppercase tracking-widest text-gray-300">
            ROAM_mate Verified Experience
          </p>

          <h1 className="mt-4 text-5xl font-bold">
            {trip.title}
          </h1>

          <p className="mt-3 text-xl text-gray-200">
            📍 {trip.destination}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full bg-white/20 px-4 py-2">
              {trip.groupType}
            </span>

            <span
  className={`rounded-full px-4 py-2 ${
    trip.availableSeats > 0
      ? "bg-green-600"
      : "bg-red-600"
  }`}
>
  {trip.availableSeats > 0
    ? `${trip.availableSeats} Seats Left`
    : "Trip Full"}
</span>

            <span className="rounded-full bg-green-600 px-4 py-2">
              ✓ Verified Host
            </span>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="text-gray-300">
                Starting From
              </p>

              <h2 className="text-5xl font-bold">
                ₹{trip.price}
              </h2>
            </div>

            <button
  onClick={handleJoinRequest}
  disabled={
    joining ||
    trip.availableSeats <= 0
  }
  className="rounded-xl bg-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-500"
>
  {joining
    ? "Submitting..."
    : trip.availableSeats <= 0
    ? "Trip Full"
    : "Request To Join"}
</button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-8 px-6 py-12">
        <div className="rounded-2xl bg-white p-8 shadow">
          <h2 className="mb-4 text-2xl font-bold">
            About This Experience
          </h2>

          <p className="leading-relaxed text-gray-700">
            {trip.description}
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div>
              <p className="text-sm text-gray-500">
                Duration
              </p>

              <p className="font-semibold">
                {trip.duration}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Travel Month
              </p>

              <p className="font-semibold">
                {trip.month}
              </p>
            </div>

            <div>
  <p className="text-sm text-gray-500">
    Available Seats
  </p>

  <p
    className={`font-semibold ${
      trip.availableSeats > 0
        ? "text-green-600"
        : "text-red-600"
    }`}
  >
    {trip.availableSeats}
  </p>
</div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl bg-white p-8 shadow">
            <h2 className="mb-6 text-2xl font-bold">
              Accommodation & Logistics
            </h2>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500">
                  Hotel
                </p>

                <p className="font-medium">
                  {trip.hotelName || "Not Provided"}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Area
                </p>

                <p className="font-medium">
                  {trip.area || "Not Provided"}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Meeting Point
                </p>

                <p className="font-medium">
                  {trip.meetingPoint ||
                    "Not Provided"}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-8 shadow">
            <h2 className="mb-6 text-2xl font-bold">
              Meet Your Host
            </h2>

            <div className="flex items-center gap-4">
              <div
                className="flex h-16 w-16 items-center justify-center rounded-full text-xl font-bold text-white"
                style={{
                  background:
                    "linear-gradient(90deg, #020617 0%, #0F172A 25%, #1E3A5F 70%, #334155 100%)",
                }}
              >
                {trip.host?.name?.charAt(0)}
              </div>

              <div>
                <h3 className="text-xl font-bold">
                  {trip.host?.name}
                </h3>

                <p className="font-medium text-green-600">
                  ✓ Verified Host
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-sm text-gray-500">
                  Experience
                </p>

                <p className="font-semibold">
                  {
                    trip.host?.hostProfile
                      ?.experience
                  }
                </p>
              </div>

              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-sm text-gray-500">
                  Trips Completed
                </p>

                <p className="font-semibold">
                  {
                    trip.host?.hostProfile
                      ?.tripsCompleted
                  }
                </p>
              </div>
            </div>

            <div className="mt-6">
              <p className="mb-2 text-sm text-gray-500">
                Host Bio
              </p>

              <p className="leading-relaxed text-gray-700">
                {trip.host?.hostProfile?.bio}
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl bg-green-50 p-8 shadow">
            <h2 className="mb-4 text-2xl font-bold text-green-700">
              What's Included
            </h2>

            <p className="whitespace-pre-wrap text-gray-700">
              {trip.inclusions}
            </p>
          </div>

          <div className="rounded-2xl bg-red-50 p-8 shadow">
            <h2 className="mb-4 text-2xl font-bold text-red-700">
              What's Not Included
            </h2>

            <p className="whitespace-pre-wrap text-gray-700">
              {trip.exclusions}
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-8 shadow">
          <h2 className="mb-6 text-2xl font-bold">
            Trip Itinerary
          </h2>

          <div className="rounded-xl border-l-4 border-slate-800 bg-gray-50 p-6">
            <p className="whitespace-pre-wrap leading-relaxed text-gray-700">
              {trip.itinerary}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}