"use client";

import Navbar from "../../components/home/Navbar";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function HostOnboardingPage() {
  const [nextLink, setNextLink] = useState("/login");
  const [buttonText, setButtonText] = useState("Login To Continue");

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      setNextLink("/login");
      setButtonText("Login To Continue");
      return;
    }

    const user = JSON.parse(storedUser);

    if (user.isVerifiedHost) {
      setNextLink("/host-dashboard");
      setButtonText("Go To Dashboard");
    } else {
      setNextLink("/verify-profile");
      setButtonText("Verify Profile");
    }
  }, []);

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
            sharing authentic travel experiences.
          </p>
        </div>

        <div className="mt-16 text-center">
          <Link
            href={nextLink}
            className="inline-block rounded-xl bg-black px-8 py-4 text-lg font-medium text-white"
          >
            {buttonText}
          </Link>
        </div>
      </section>
    </main>
  );
}