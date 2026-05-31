"use client";

import DashboardSidebar from "../../../components/dashboard/DashboardSidebar";

export default function HostProfilePage() {
  return (
    <main className="flex bg-gray-100 min-h-screen">
      <DashboardSidebar />

      <section className="flex-1 p-8">
        <h1 className="text-4xl font-bold mb-8">
          Host Profile
        </h1>

        <div className="rounded-xl bg-white p-8 shadow">
          <p>Name: Demo Host</p>
          <p className="mt-3">Email: host@roammate.com</p>
          <p className="mt-3">Verification Status: Verified</p>
        </div>
      </section>
    </main>
  );
}