"use client";

import Navbar from "../../components/home/Navbar";
import Link from "next/link";

export default function VerifyProfilePage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="mx-auto max-w-2xl px-6 py-20">

        <div className="rounded-2xl bg-white p-8 shadow">

          <h1 className="text-3xl font-bold">
            Verify Your Profile
          </h1>

          <p className="mt-2 text-gray-600">
            Complete verification to unlock host access.
          </p>

          <div className="mt-8 space-y-4">

            <input
              type="text"
              placeholder="Government ID Number"
              className="w-full rounded-lg border p-3"
            />

            <textarea
              placeholder="Tell travelers about yourself"
              className="w-full rounded-lg border p-3"
              rows={4}
            />

            <input
              type="text"
              placeholder="Hosting Experience"
              className="w-full rounded-lg border p-3"
            />

            <input
              type="file"
              className="w-full rounded-lg border p-3"
            />

          </div>

          <Link
            href="/host-dashboard"
            className="mt-6 inline-block rounded-lg bg-black px-6 py-3 text-white"
          >
            Continue To Dashboard
          </Link>

        </div>

      </section>
    </main>
  );
}