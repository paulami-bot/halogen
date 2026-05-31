"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Hero() {
  const [destination, setDestination] = useState("");
  const router = useRouter();

  const handleSearch = () => {
    if (!destination.trim()) return;

    router.push(
      `/search?destination=${encodeURIComponent(destination)}`
    );
  };

  return (
    <section
      className="relative flex min-h-[90vh] items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: "url('/images/himachal.jpg')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 text-center text-white">

        {/* Badge */}
        <div className="mb-6 rounded-full border border-white/40 px-4 py-2 backdrop-blur-sm">
          <p className="text-sm">
            Trusted Stranger Group Travel Platform
          </p>
        </div>

        {/* Heading */}
        <h1 className="max-w-4xl text-5xl font-extrabold leading-tight md:text-7xl">
          Explore India At Your Fullest
        </h1>

        {/* Subtitle */}
        <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-200">
          Discover curated group trips, connect with fellow travelers,
          and experience trusted adventure journeys across India.
        </p>

        {/* Search Bar */}
        <div className="mt-10 flex w-full max-w-2xl flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Search destination (Goa, Meghalaya, Himachal...)"
            className="flex-1 rounded-xl bg-white px-5 py-4 font-bold text-black outline-none"
          />

          <button
            onClick={handleSearch}
            className="rounded-xl bg-black px-6 py-4 font-semibold text-white hover:bg-gray-800"
          >
            Search
          </button>
        </div>

        {/* CTA Button */}
        <div className="mt-8">
          <Link href="/packages">
            <button className="rounded-xl bg-white px-8 py-4 font-semibold text-black hover:bg-gray-200">
              Explore Packages
            </button>
          </Link>
        </div>

      </div>
    </section>
  );
}