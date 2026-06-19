"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
export default function EditTripPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [title, setTitle] = useState("");
  const [destination, setDestination] = useState("");
  const [duration, setDuration] = useState("");
  const [month, setMonth] = useState("");
  const [price, setPrice] = useState("");
  const [seats, setSeats] = useState("");
  const [groupType, setGroupType] = useState("FRIENDS");
  const [description, setDescription] = useState("");
  const [hotelName, setHotelName] = useState("");
  const [area, setArea] = useState("");
  const [meetingPoint, setMeetingPoint] = useState("");
  const [inclusions, setInclusions] = useState("");
  const [exclusions, setExclusions] = useState("");
  const [itinerary, setItinerary] = useState("");
  useEffect(() => {
  async function loadTrip() {
    const { id } = await params;

    const res = await fetch(`/api/trips/${id}`);
    const trip = await res.json();

    setTitle(trip.title || "");
    setDestination(trip.destination || "");
    setDuration(trip.duration || "");
    setMonth(trip.month || "");
    setPrice(String(trip.price || ""));
    setSeats(String(trip.maxGroupSize || ""));
    setGroupType(trip.groupType || "FRIENDS");
    setDescription(trip.description || "");
    setHotelName(trip.hotelName || "");
    setArea(trip.area || "");
    setMeetingPoint(trip.meetingPoint || "");
    setInclusions(trip.inclusions || "");
    setExclusions(trip.exclusions || "");
    setItinerary(trip.itinerary || "");
  }

  loadTrip();
}, [params]);
const handleUpdate = async () => {
  try {
    const { id } = await params;

    const res = await fetch(`/api/trips/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        destination,
        duration,
        month,
        price,
        seats,
        groupType,
        description,
        hotelName,
        area,
        meetingPoint,
        inclusions,
        exclusions,
        itinerary,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error || "Failed to update trip");
      return;
    }

    alert("Trip updated successfully");

    window.location.href =
      "/host-dashboard/my-trips";
  } catch (error) {
    console.error(error);
    alert("Failed to update trip");
  }
};

  const sectionCard =
    "rounded-2xl border border-slate-200 bg-white p-6 shadow-sm";

  const inputStyle =
    "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

  return (
    <main className="flex min-h-screen bg-slate-100">
      <DashboardSidebar />

      <section className="flex-1">
        {/* HERO */}
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-700 px-6 py-12 text-white md:px-10">
          <div className="max-w-5xl">
  <Link
    href="/host-dashboard/my-trips"
    className="mb-6 inline-block text-blue-300 hover:text-blue-200"
  >
    ← Back to My Trips
  </Link>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-300">
              ROAM_mate Host Portal
            </p>

            <h1 className="mb-4 text-4xl font-bold md:text-5xl">
              Edit Your Trip
            </h1>

            <p className="max-w-2xl text-slate-300">
              Design memorable travel experiences, build trusted communities,
              and help travelers explore the world safely with verified hosts.
            </p>
          </div>
        </div>

        {/* CONTENT */}
        <div className="p-6 md:p-10">
          <div className="mx-auto max-w-6xl space-y-8">
            {/* TRIP BASICS */}
            <div className={sectionCard}>
              <h2 className="mb-1 text-2xl font-bold text-slate-900">
                Trip Basics
              </h2>

              <p className="mb-6 text-slate-500">
                Core information travelers will see first.
              </p>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block font-medium text-slate-700">
                    Trip Title
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className={inputStyle}
                    placeholder="Darjeeling Monsoon Escape"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-medium text-slate-700">
                    Destination
                  </label>
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className={inputStyle}
                    placeholder="Darjeeling"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-medium text-slate-700">
                    Duration
                  </label>
                  <input
                    type="text"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className={inputStyle}
                    placeholder="4 Days 3 Nights"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-medium text-slate-700">
                    Travel Month
                  </label>
                  <input
                    type="text"
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    className={inputStyle}
                    placeholder="July 2026"
                  />
                </div>
              </div>
            </div>

            {/* PRICING */}
            <div className={sectionCard}>
              <h2 className="mb-1 text-2xl font-bold text-slate-900">
                Pricing & Capacity
              </h2>

              <p className="mb-6 text-slate-500">
                Define group size and trip pricing.
              </p>

              <div className="grid gap-5 md:grid-cols-3">
                <div>
                  <label className="mb-2 block font-medium text-slate-700">
                    Price (₹)
                  </label>
                  <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className={inputStyle}
                    placeholder="8999"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-medium text-slate-700">
                    Total Seats
                  </label>
                  <input
                    type="number"
                    value={seats}
                    onChange={(e) => setSeats(e.target.value)}
                    className={inputStyle}
                    placeholder="15"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-medium text-slate-700">
                    Group Type
                  </label>
                  <select
                    value={groupType}
                    onChange={(e) => setGroupType(e.target.value)}
                    className={inputStyle}
                  >
                    <option value="SOLO">Solo</option>
                    <option value="COUPLE">Couple</option>
                    <option value="FRIENDS">Friends</option>
                    <option value="MIXED">Mixed</option>
                  </select>
                </div>
              </div>
            </div>

            {/* DESCRIPTION */}
            <div className={sectionCard}>
              <h2 className="mb-1 text-2xl font-bold text-slate-900">
                Trip Description
              </h2>

              <p className="mb-6 text-slate-500">
                Tell travelers why this experience is special.
              </p>

              <textarea
                rows={6}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className={inputStyle}
                placeholder="Describe the experience, highlights, and atmosphere..."
              />
            </div>

            {/* ACCOMMODATION */}
            <div className={sectionCard}>
              <h2 className="mb-1 text-2xl font-bold text-slate-900">
                Accommodation & Meeting
              </h2>

              <p className="mb-6 text-slate-500">
                Stay details and gathering point.
              </p>

              <div className="grid gap-5 md:grid-cols-3">
                <div>
                  <label className="mb-2 block font-medium text-slate-700">
                    Hotel Name
                  </label>
                  <input
                    type="text"
                    value={hotelName}
                    onChange={(e) => setHotelName(e.target.value)}
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className="mb-2 block font-medium text-slate-700">
                    Area / Region
                  </label>
                  <input
                    type="text"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className="mb-2 block font-medium text-slate-700">
                    Meeting Point
                  </label>
                  <input
                    type="text"
                    value={meetingPoint}
                    onChange={(e) => setMeetingPoint(e.target.value)}
                    className={inputStyle}
                  />
                </div>
              </div>
            </div>

            {/* INCLUSIONS */}
            <div className={sectionCard}>
              <h2 className="mb-6 text-2xl font-bold text-slate-900">
                Inclusions & Exclusions
              </h2>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-2 block font-medium text-slate-700">
                    What's Included
                  </label>

                  <textarea
                    rows={6}
                    value={inclusions}
                    onChange={(e) => setInclusions(e.target.value)}
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className="mb-2 block font-medium text-slate-700">
                    What's Excluded
                  </label>

                  <textarea
                    rows={6}
                    value={exclusions}
                    onChange={(e) => setExclusions(e.target.value)}
                    className={inputStyle}
                  />
                </div>
              </div>
            </div>

            {/* ITINERARY */}
            <div className={sectionCard}>
              <h2 className="mb-1 text-2xl font-bold text-slate-900">
                Day-wise Itinerary
              </h2>

              <p className="mb-6 text-slate-500">
                Outline the journey for travelers.
              </p>

              <textarea
                rows={10}
                value={itinerary}
                onChange={(e) => setItinerary(e.target.value)}
                className={inputStyle}
                placeholder="Day 1: Arrival..."
              />
            </div>

            {/* IMAGE PLACEHOLDER */}
            <div className={sectionCard}>
              <h2 className="mb-4 text-2xl font-bold text-slate-900">
                Trip Cover Image
              </h2>

              <input
                type="file"
                className="w-full rounded-xl border border-dashed border-slate-300 p-4"
              />

              <p className="mt-2 text-sm text-slate-500">
                Cloudinary integration will be added later.
              </p>
            </div>

            {/* SUBMIT */}
            <div className="rounded-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-slate-700 p-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-white">
                    Ready to save changes?
                  </h3>

                  <p className="text-slate-300">
                    Your trip will become visible in Packages and My Trips.
                  </p>
                </div>

                <button
  onClick={handleUpdate}
  className="rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white transition hover:bg-blue-700"
>
  Save Changes
</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}