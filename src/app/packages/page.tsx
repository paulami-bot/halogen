"use client";

import Navbar from "../../components/home/Navbar";
import PopularPackages from "../../components/home/PopularPackages";

export default function PackagesPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-100 via-white to-white">
      <Navbar />

      <div className="mx-auto max-w-7xl px-6 pt-28 pb-8">
        <section
          className="overflow-hidden rounded-3xl p-12 text-white shadow-2xl"
          style={{
            background:
              "linear-gradient(90deg, #020617 0%, #0F172A 25%, #1E3A5F 70%, #334155 100%)",
          }}
        >
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex rounded-full border border-white/10 bg-white/10 px-4 py-2 backdrop-blur-sm">
              <span className="text-sm font-medium text-slate-200">
                Verified Hosts • Trusted Stranger Travel
              </span>
            </div>

            <h1 className="text-4xl font-extrabold md:text-5xl lg:text-6xl">
              Explore Travel Packages
            </h1>

            <p className="mt-5 text-lg leading-8 text-slate-300">
              Discover trusted group travel experiences hosted by verified
              travelers. Connect with like-minded explorers, join curated
              adventures, and travel confidently with the ROAM_mate community.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/10 px-5 py-3 backdrop-blur-sm">
                <p className="text-sm text-slate-400">
                  Verified Hosts
                </p>
                <p className="font-bold text-white">
                  Trusted Network
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 px-5 py-3 backdrop-blur-sm">
                <p className="text-sm text-slate-400">
                  Community Trips
                </p>
                <p className="font-bold text-white">
                  Curated Groups
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 px-5 py-3 backdrop-blur-sm">
                <p className="text-sm text-slate-400">
                  Travel Style
                </p>
                <p className="font-bold text-white">
                  Safety First
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <PopularPackages />
    </main>
  );
}