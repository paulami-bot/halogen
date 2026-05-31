"use client";

import { useState } from "react";
import DashboardSidebar from "../../../components/dashboard/DashboardSidebar";

export default function CreateTripPage() {
  const [title, setTitle] = useState("");
  const [destination, setDestination] = useState("");
  const [duration, setDuration] = useState("");
  const [month, setMonth] = useState("");
  const [price, setPrice] = useState("");
  const [seats, setSeats] = useState("");
  const [groupType, setGroupType] = useState("FRIENDS");
  const [description, setDescription] = useState("");

  const handlePublish = async () => {
    try {
      const res = await fetch("/api/trips", {
        method: "POST",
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
        }),
      });

      const data = await res.json();

      console.log(data);

      alert("Trip Published Successfully!");

      setTitle("");
      setDestination("");
      setDuration("");
      setMonth("");
      setPrice("");
      setSeats("");
      setDescription("");
    } catch (error) {
      console.error(error);
      alert("Failed to publish trip");
    }
  };

  return (
    <main className="flex bg-gray-100">
      <DashboardSidebar />

      <section className="flex-1 p-8">
        <h1 className="mb-8 text-4xl font-bold">
          Create New Trip
        </h1>

        <div className="rounded-xl bg-white p-8 shadow">
          <div className="grid gap-4">

            <input
              type="text"
              placeholder="Trip Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="rounded-lg border p-3"
            />

            <input
              type="text"
              placeholder="Destination"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="rounded-lg border p-3"
            />

            <input
              type="text"
              placeholder="Duration"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="rounded-lg border p-3"
            />

            <input
              type="text"
              placeholder="Month"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="rounded-lg border p-3"
            />

            <input
              type="number"
              placeholder="Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="rounded-lg border p-3"
            />

            <input
              type="number"
              placeholder="Seats"
              value={seats}
              onChange={(e) => setSeats(e.target.value)}
              className="rounded-lg border p-3"
            />

            <select
              value={groupType}
              onChange={(e) => setGroupType(e.target.value)}
              className="rounded-lg border p-3"
            >
              <option value="SOLO">Solo</option>
              <option value="COUPLE">Couple</option>
              <option value="FRIENDS">Friends</option>
              <option value="MIXED">Mixed</option>
            </select>

            <textarea
              placeholder="Trip Description"
              rows={5}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="rounded-lg border p-3"
            />

            <input
              type="file"
              className="rounded-lg border p-3"
            />

            <button
              onClick={handlePublish}
              className="rounded-lg bg-black py-3 text-white transition hover:bg-gray-800"
            >
              Publish Trip
            </button>

          </div>
        </div>
      </section>
    </main>
  );
}