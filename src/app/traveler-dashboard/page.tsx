"use client";

import { useEffect, useState } from "react";

export default function TravelerDashboardPage() {
  const [stats, setStats] = useState({
    pending: 0,
    approved: 0,
    rejected: 0,
    total: 0,
  });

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
        const pending = data.filter(
          (b: any) => b.status === "PENDING"
        ).length;

        const approved = data.filter(
          (b: any) => b.status === "APPROVED"
        ).length;

        const rejected = data.filter(
          (b: any) => b.status === "REJECTED"
        ).length;

        setStats({
          pending,
          approved,
          rejected,
          total: data.length,
        });
      });
  }, []);

  return (
    <>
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
              Traveler Dashboard
            </span>
          </div>

          <h1 className="text-4xl font-extrabold md:text-5xl">
            Welcome Traveler 👋
          </h1>

          <p className="mt-4 max-w-2xl text-lg text-slate-300">
            Track your bookings, monitor approvals and
            manage your upcoming adventures.
          </p>
        </div>
      </div>

      <div className="p-8">
        <div className="grid gap-6 md:grid-cols-4">
          <div className="rounded-3xl bg-white p-6 shadow-xl">
            <p className="text-slate-500">
              Total Requests
            </p>

            <h2 className="mt-3 text-4xl font-bold text-slate-900">
              {stats.total}
            </h2>
          </div>

          <div className="rounded-3xl bg-yellow-50 p-6 shadow-xl">
            <p className="text-yellow-700">
              Pending Requests
            </p>

            <h2 className="mt-3 text-4xl font-bold text-yellow-700">
              {stats.pending}
            </h2>
          </div>

          <div className="rounded-3xl bg-green-50 p-6 shadow-xl">
            <p className="text-green-700">
              Approved Trips
            </p>

            <h2 className="mt-3 text-4xl font-bold text-green-700">
              {stats.approved}
            </h2>
          </div>

          <div className="rounded-3xl bg-red-50 p-6 shadow-xl">
            <p className="text-red-700">
              Rejected Requests
            </p>

            <h2 className="mt-3 text-4xl font-bold text-red-700">
              {stats.rejected}
            </h2>
          </div>
        </div>

        <div className="mt-10 rounded-3xl bg-white p-8 shadow-xl">
          <h2 className="text-2xl font-bold text-slate-900">
            Traveler Status
          </h2>

          <div className="mt-5 inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Active ROAM_mate Traveler
          </div>

          <p className="mt-4 text-slate-600">
            Explore trusted group travel experiences,
            connect with verified hosts and travel
            safely with like-minded people.
          </p>
        </div>

        <div className="mt-10 rounded-3xl bg-white p-8 shadow-xl">
          <h2 className="text-2xl font-bold text-slate-900">
            Quick Actions
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 p-6">
              <div className="mb-4 text-3xl">
                📋
              </div>

              <h3 className="font-bold">
                View Bookings
              </h3>

              <p className="mt-2 text-sm text-slate-600">
                Track all your booking requests.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-6">
              <div className="mb-4 text-3xl">
                ✈️
              </div>

              <h3 className="font-bold">
                Upcoming Trips
              </h3>

              <p className="mt-2 text-sm text-slate-600">
                View approved travel experiences.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-6">
              <div className="mb-4 text-3xl">
                🌍
              </div>

              <h3 className="font-bold">
                Explore Packages
              </h3>

              <p className="mt-2 text-sm text-slate-600">
                Discover new adventures hosted by
                verified travelers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}