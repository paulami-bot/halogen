import Link from "next/link";

export default function BecomeHostPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-100 via-white to-white">

      {/* Hero Section */}
      <section
        className="relative flex min-h-[65vh] items-center overflow-hidden"
        style={{
          backgroundImage: "url('/images/meghalaya.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Navy Gradient Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(2,6,23,0.95) 0%, rgba(15,23,42,0.92) 30%, rgba(30,58,95,0.80) 70%, rgba(51,65,85,0.65) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <div className="max-w-4xl">

            <div className="mb-6 inline-flex rounded-full border border-white/10 bg-white/10 px-5 py-2 backdrop-blur-sm">
              <span className="text-sm font-medium text-slate-200">
                Verified Hosts • Trusted Community • Safe Group Travel
              </span>
            </div>

            <h1 className="text-5xl font-extrabold text-white md:text-7xl">
              Become a
              <span className="block text-slate-300">
                ROAM_mate Host
              </span>
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
              Create unforgettable travel experiences, build a trusted travel
              community, and guide like-minded travelers across India.
            </p>

            <div className="mt-10">
              <Link href="/host-onboarding">
                <button className="rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white shadow-lg transition hover:bg-blue-700">
                  Start Hosting
                </button>
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-14 text-center">
            <h2 className="text-4xl font-bold text-slate-900">
              Why Host With ROAM_mate?
            </h2>

            <p className="mt-4 text-lg text-slate-600">
              Build trust, lead experiences, and grow your travel network.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">

            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg transition hover:-translate-y-1 hover:shadow-xl">
              <div className="mb-4 text-4xl">💰</div>

              <h3 className="mb-3 text-2xl font-bold text-slate-900">
                Earn From Your Expertise
              </h3>

              <p className="text-slate-600">
                Create and manage trips while earning from your travel
                knowledge and destination expertise.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg transition hover:-translate-y-1 hover:shadow-xl">
              <div className="mb-4 text-4xl">🌍</div>

              <h3 className="mb-3 text-2xl font-bold text-slate-900">
                Build a Community
              </h3>

              <p className="text-slate-600">
                Connect travelers and create memorable group experiences
                across India.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg transition hover:-translate-y-1 hover:shadow-xl">
              <div className="mb-4 text-4xl">🛡️</div>

              <h3 className="mb-3 text-2xl font-bold text-slate-900">
                Trusted Platform
              </h3>

              <p className="text-slate-600">
                Verification systems and community reviews help establish
                trust among travelers and hosts.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg transition hover:-translate-y-1 hover:shadow-xl">
              <div className="mb-4 text-4xl">📋</div>

              <h3 className="mb-3 text-2xl font-bold text-slate-900">
                Manage Everything
              </h3>

              <p className="text-slate-600">
                Handle trips, bookings, reviews and schedules from a single
                host dashboard.
              </p>
            </div>

          </div>

        </div>
      </section>

    </main>
  );
}