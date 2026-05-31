"use client";

import Navbar from "../../components/home/Navbar";
import Link from "next/link";

export default function HostOnboardingPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="text-center">
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
            Host Journey
          </span>

          <h1 className="mt-6 text-5xl font-bold text-gray-900">
            Become a Verified Host on ROAM_mate
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-600">
            Build travel communities, host curated group trips, and earn by
            sharing authentic travel experiences. Every host goes through a
            verification process to maintain trust and safety across the
            platform.
          </p>
        </div>

        {/* Steps */}
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <div className="mb-4 text-4xl">1️⃣</div>

            <h3 className="mb-3 text-xl font-semibold">
              Create Your Account
            </h3>

            <p className="text-gray-600">
              Register as a future host and create your ROAM_mate profile.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <div className="mb-4 text-4xl">2️⃣</div>

            <h3 className="mb-3 text-xl font-semibold">
              Verify Your Profile
            </h3>

            <p className="text-gray-600">
              Complete identity and profile verification to gain host access.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <div className="mb-4 text-4xl">3️⃣</div>

            <h3 className="mb-3 text-xl font-semibold">
              Start Hosting Trips
            </h3>

            <p className="text-gray-600">
              Access your dashboard, create trips, and receive bookings.
            </p>
          </div>
        </div>

        

        {/* CTA */}
        <div className="mt-16 text-center">
          <Link
            href="/signup"
            className="inline-block rounded-xl bg-black px-8 py-4 text-lg font-medium text-white transition hover:opacity-90"
          >
            Start Your Host Journey
          </Link>

          <p className="mt-4 text-sm text-gray-500">
            Account Creation → Verification → Dashboard Access
          </p>
        </div>
      </section>
    </main>
  );
}