"use client";

import Navbar from "../../components/home/Navbar";
import Link from "next/link";

export default function SignupPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="mx-auto max-w-md px-6 py-20">
        <div className="rounded-2xl bg-white p-8 shadow-md">

          <h1 className="mb-2 text-3xl font-bold">
            Create Account
          </h1>

          <p className="mb-6 text-gray-600">
            Join ROAM_mate and start your host journey.
          </p>

          <form className="space-y-4">

            <input
              type="text"
              placeholder="Full Name"
              className="w-full rounded-lg border p-3"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full rounded-lg border p-3"
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full rounded-lg border p-3"
            />

          </form>

          <Link
            href="/verify-profile"
            className="mt-6 block w-full rounded-lg bg-black py-3 text-center text-white"
          >
            Create Account
          </Link>

        </div>
      </section>
    </main>
  );
}