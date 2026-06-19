"use client";

import DashboardSidebar from "../../components/dashboard/DashboardSidebar";
import DashboardStats from "../../components/dashboard/DashboardStats";

export default function HostDashboardPage() {
  return (
    <main className="flex min-h-screen bg-gradient-to-b from-slate-100 via-white to-white">

      <DashboardSidebar />

      <section className="flex-1">

        {/* Hero Section */}
        <div
          className="px-8 py-12 text-white"
          style={{
            background:
              "linear-gradient(90deg, #020617 0%, #0F172A 25%, #1E3A5F 70%, #334155 100%)",
          }}
        >
          <div className="max-w-5xl">

            <div className="mb-4 inline-flex rounded-full border border-white/10 bg-white/10 px-4 py-2 backdrop-blur-sm">
              <span className="text-sm font-medium text-slate-200">
                Verified Host Dashboard
              </span>
            </div>

            <h1 className="text-4xl font-extrabold md:text-5xl">
              Welcome Host 👋
            </h1>

            <p className="mt-4 max-w-2xl text-lg text-slate-300">
              Manage your trips, monitor bookings, review traveler
              feedback and grow your trusted travel community.
            </p>

          </div>
        </div>

        <div className="p-8">

          {/* Stats */}
          <DashboardStats />

          {/* Quick Actions */}
          <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">

            <h2 className="text-2xl font-bold text-slate-900">
              Quick Actions
            </h2>

            <p className="mt-2 text-slate-600">
              Manage your hosting journey with ROAM_mate.
            </p>

            <div className="mt-8 grid gap-6 md:grid-cols-3">

              <div className="rounded-2xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-4 text-3xl">✈️</div>

                <h3 className="text-lg font-bold text-slate-900">
                  Create Trip
                </h3>

                <p className="mt-2 text-sm text-slate-600">
                  Publish a new travel experience for your community.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-4 text-3xl">📦</div>

                <h3 className="text-lg font-bold text-slate-900">
                  Manage Trips
                </h3>

                <p className="mt-2 text-sm text-slate-600">
                  View and update all your hosted travel packages.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-4 text-3xl">⭐</div>

                <h3 className="text-lg font-bold text-slate-900">
                  Reviews
                </h3>

                <p className="mt-2 text-sm text-slate-600">
                  Monitor feedback and build trust with travelers.
                </p>
              </div>

            </div>

          </div>

          {/* Host Status Card */}
          <div className="mt-10 rounded-3xl border border-blue-100 bg-blue-50 p-8 shadow-lg">

            <h2 className="text-2xl font-bold text-slate-900">
              Host Status
            </h2>

            <div className="mt-4 inline-flex rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
              ✓ Verified ROAM_mate Host
            </div>

            <p className="mt-4 text-slate-700">
              Your profile is verified and visible to travelers across
              the ROAM_mate community.
            </p>

          </div>

        </div>

      </section>

    </main>
  );
}