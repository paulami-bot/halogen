"use client";

import Link from "next/link";

export default function DashboardSidebar() {
  return (
    <aside className="w-64 min-h-screen border-r bg-white p-6">

      <h2 className="mb-8 text-2xl font-bold">
        Host Dashboard
      </h2>

      <nav className="flex flex-col gap-4">

        <Link
          href="/host-dashboard"
          className="hover:text-blue-600"
        >
          Dashboard
        </Link>

        <Link
          href="/host-dashboard/create-trip"
          className="hover:text-blue-600"
        >
          Create Trip
        </Link>

        <Link
          href="/host-dashboard/my-trips"
          className="hover:text-blue-600"
        >
          My Trips
        </Link>

        <Link
          href="#"
          className="hover:text-blue-600"
        >
          Bookings
        </Link>

        <Link
          href="#"
          className="hover:text-blue-600"
        >
          Reviews
        </Link>

        <Link
          href="/host-dashboard/profile"
          className="hover:text-blue-600"
        >
          Profile
        </Link>

      </nav>

    </aside>
  );
}