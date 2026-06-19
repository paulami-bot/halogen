export default function HowItWorks() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            HOW IT WORKS
          </span>

          <h2 className="mt-6 text-4xl font-extrabold text-slate-900 md:text-5xl">
            Travel Safely In 4 Simple Steps
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
            ROAM_mate connects travelers with verified hosts for safe,
            community-driven group travel experiences.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-4">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-800 text-2xl font-bold text-white">
              1
            </div>

            <h3 className="mt-6 text-xl font-bold text-slate-900">
              Discover Trips
            </h3>

            <p className="mt-4 text-slate-600">
              Browse curated trips created by verified hosts.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-800 text-2xl font-bold text-white">
              2
            </div>

            <h3 className="mt-6 text-xl font-bold text-slate-900">
              Check Host
            </h3>

            <p className="mt-4 text-slate-600">
              Review host experience and verification status.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-800 text-2xl font-bold text-white">
              3
            </div>

            <h3 className="mt-6 text-xl font-bold text-slate-900">
              Join Group
            </h3>

            <p className="mt-4 text-slate-600">
              Reserve your seat and connect with fellow travelers.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-800 text-2xl font-bold text-white">
              4
            </div>

            <h3 className="mt-6 text-xl font-bold text-slate-900">
              Travel Together
            </h3>

            <p className="mt-4 text-slate-600">
              Enjoy safe and memorable experiences with your group.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}