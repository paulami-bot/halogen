"use client";

import Link from "next/link";

export default function DashboardSidebar() {
  return (
    <aside
      className="min-h-screen w-72 text-white"
      style={{
        background:
          "linear-gradient(180deg, #020617 0%, #0F172A 30%, #1E3A5F 70%, #334155 100%)",
      }}
    >
      <div className="p-6">

        <div className="mb-10">
          <h2 className="text-2xl font-extrabold">
            ROAM_mate
          </h2>

          <p className="mt-2 text-sm text-slate-300">
            Host Dashboard
          </p>
        </div>

        <div className="mb-8 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
          <p className="text-sm text-slate-300">
            Status
          </p>

          <p className="mt-2 font-semibold text-green-400">
            ✓ Verified Host
          </p>
        </div>

        <nav className="flex flex-col gap-3">

          <Link
            href="/host-dashboard"
            className="rounded-xl px-4 py-3 text-slate-200 transition hover:bg-white/10 hover:text-white"
          >
            🏠 Dashboard
          </Link>

          <Link
            href="/host-dashboard/create-trip"
            className="rounded-xl px-4 py-3 text-slate-200 transition hover:bg-white/10 hover:text-white"
          >
            ✈️ Create Trip
          </Link>

          <Link
            href="/host-dashboard/my-trips"
            className="rounded-xl px-4 py-3 text-slate-200 transition hover:bg-white/10 hover:text-white"
          >
            📦 My Trips
          </Link>

          <Link
  href="/host-dashboard/bookings"
  className="rounded-xl px-4 py-3 text-slate-200 transition hover:bg-white/10 hover:text-white"
>
  📋 Bookings
</Link>

          <Link
            href="#"
            className="rounded-xl px-4 py-3 text-slate-200 transition hover:bg-white/10 hover:text-white"
          >
            ⭐ Reviews
          </Link>

          <Link
            href="/host-dashboard/profile"
            className="rounded-xl px-4 py-3 text-slate-200 transition hover:bg-white/10 hover:text-white"
          >
            👤 Profile
          </Link>

        </nav>

      </div>
    </aside>
  );
}