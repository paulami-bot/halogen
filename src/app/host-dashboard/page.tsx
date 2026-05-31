"use client";

import DashboardSidebar from "../../components/dashboard/DashboardSidebar";
import DashboardStats from "../../components/dashboard/DashboardStats";

export default function HostDashboardPage() {
  return (
    <main className="flex bg-gray-100">

      <DashboardSidebar />

      <section className="flex-1 p-8">

        <h1 className="mb-8 text-4xl font-bold">
          Welcome Host 👋
        </h1>

        <DashboardStats />

        <div className="mt-10 rounded-xl bg-white p-6 shadow">

          <h2 className="text-2xl font-semibold">
            Quick Actions
          </h2>

          <p className="mt-2 text-gray-600">
            Start by creating your first travel package.
          </p>

        </div>

      </section>

    </main>
  );
}